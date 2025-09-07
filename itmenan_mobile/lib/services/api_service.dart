import 'package:dio/dio.dart';
import 'package:shared_preferences/shared_preferences.dart';

class ApiService {
  static const String baseUrl = 'https://localhost:7000/api'; // Update with your backend URL
  late final Dio _dio;
  String? _token;

  ApiService() {
    _dio = Dio(BaseOptions(
      baseUrl: baseUrl,
      connectTimeout: const Duration(seconds: 30),
      receiveTimeout: const Duration(seconds: 30),
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    ));

    _dio.interceptors.add(InterceptorsWrapper(
      onRequest: (options, handler) async {
        if (_token != null) {
          options.headers['Authorization'] = 'Bearer $_token';
        }
        handler.next(options);
      },
      onError: (error, handler) {
        if (error.response?.statusCode == 401) {
          _clearToken();
        }
        handler.next(error);
      },
    ));
  }

  Future<void> _loadToken() async {
    final prefs = await SharedPreferences.getInstance();
    _token = prefs.getString('auth_token');
  }

  Future<void> _saveToken(String token) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('auth_token', token);
    _token = token;
  }

  Future<void> _clearToken() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('auth_token');
    _token = null;
  }

  // Auth endpoints
  Future<Map<String, dynamic>> login(String email, String password) async {
    try {
      final response = await _dio.post('/auth/login', data: {
        'email': email,
        'password': password,
      });
      
      if (response.data['token'] != null) {
        await _saveToken(response.data['token']);
      }
      
      return response.data;
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<Map<String, dynamic>> register({
    required String email,
    required String password,
    required String name,
    String? phone,
  }) async {
    try {
      final response = await _dio.post('/auth/register', data: {
        'email': email,
        'password': password,
        'name': name,
        'phone': phone,
      });
      
      if (response.data['token'] != null) {
        await _saveToken(response.data['token']);
      }
      
      return response.data;
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<void> logout() async {
    try {
      await _dio.post('/auth/logout');
    } catch (e) {
      // Ignore logout errors
    } finally {
      await _clearToken();
    }
  }

  // Lab Tests endpoints
  Future<List<Map<String, dynamic>>> getLabTests() async {
    await _loadToken();
    try {
      final response = await _dio.get('/labtests');
      return List<Map<String, dynamic>>.from(response.data);
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<Map<String, dynamic>> getLabTest(String id) async {
    await _loadToken();
    try {
      final response = await _dio.get('/labtests/$id');
      return response.data;
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<Map<String, dynamic>> createLabTest(Map<String, dynamic> labTest) async {
    await _loadToken();
    try {
      final response = await _dio.post('/labtests', data: labTest);
      return response.data;
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<Map<String, dynamic>> updateLabTest(String id, Map<String, dynamic> labTest) async {
    await _loadToken();
    try {
      final response = await _dio.put('/labtests/$id', data: labTest);
      return response.data;
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<void> deleteLabTest(String id) async {
    await _loadToken();
    try {
      await _dio.delete('/labtests/$id');
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  // Lab Test Types endpoints
  Future<List<Map<String, dynamic>>> getLabTestTypes() async {
    try {
      final response = await _dio.get('/labtests/types');
      return List<Map<String, dynamic>>.from(response.data);
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  // AI endpoints
  Future<Map<String, dynamic>> analyzeLabResults(String labTestId) async {
    await _loadToken();
    try {
      final response = await _dio.post('/ai/analyze-lab-results', data: {
        'labTestId': labTestId,
      });
      return response.data;
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<Map<String, dynamic>> getHealthPrediction(String userId) async {
    await _loadToken();
    try {
      final response = await _dio.post('/ai/health-prediction', data: {
        'userId': userId,
      });
      return response.data;
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<Map<String, dynamic>> analyzeImage(String imagePath) async {
    await _loadToken();
    try {
      FormData formData = FormData.fromMap({
        'image': await MultipartFile.fromFile(imagePath),
      });
      
      final response = await _dio.post('/ai/analyze-image', data: formData);
      return response.data;
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<Map<String, dynamic>> chatWithAssistant(String message) async {
    await _loadToken();
    try {
      final response = await _dio.post('/ai/chat', data: {
        'message': message,
      });
      return response.data;
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  // User endpoints
  Future<Map<String, dynamic>> getUserProfile() async {
    await _loadToken();
    try {
      final response = await _dio.get('/users/profile');
      return response.data;
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<Map<String, dynamic>> updateUserProfile(Map<String, dynamic> userData) async {
    await _loadToken();
    try {
      final response = await _dio.put('/users/profile', data: userData);
      return response.data;
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  String _handleError(DioException error) {
    switch (error.type) {
      case DioExceptionType.connectionTimeout:
      case DioExceptionType.sendTimeout:
      case DioExceptionType.receiveTimeout:
        return 'انتهت مهلة الاتصال. يرجى المحاولة مرة أخرى.';
      case DioExceptionType.badResponse:
        final statusCode = error.response?.statusCode;
        final message = error.response?.data?['message'] ?? 'حدث خطأ غير متوقع';
        switch (statusCode) {
          case 400:
            return 'بيانات غير صحيحة: $message';
          case 401:
            return 'غير مصرح لك بالوصول. يرجى تسجيل الدخول مرة أخرى.';
          case 403:
            return 'غير مسموح لك بهذا الإجراء.';
          case 404:
            return 'المورد المطلوب غير موجود.';
          case 500:
            return 'خطأ في الخادم. يرجى المحاولة لاحقاً.';
          default:
            return 'خطأ في الشبكة: $message';
        }
      case DioExceptionType.cancel:
        return 'تم إلغاء الطلب.';
      case DioExceptionType.connectionError:
        return 'خطأ في الاتصال. تأكد من اتصالك بالإنترنت.';
      default:
        return 'حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.';
    }
  }
}
