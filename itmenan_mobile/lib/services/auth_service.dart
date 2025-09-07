import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/user.dart';
import 'api_service.dart';

class AuthService extends ChangeNotifier {
  final ApiService _apiService = ApiService();
  User? _currentUser;

  User? get currentUser => _currentUser;

  bool get isLoggedIn => _currentUser != null;

  Future<User?> getCurrentUser() async {
    if (_currentUser != null) return _currentUser;
    
    try {
      final userData = await _apiService.getUserProfile();
      _currentUser = User.fromJson(userData);
      return _currentUser;
    } catch (e) {
      return null;
    }
  }

  Future<User> login(String email, String password) async {
    try {
      final response = await _apiService.login(email, password);
      _currentUser = User.fromJson(response['user']);
      await _saveUserToStorage(_currentUser!);
      notifyListeners();
      return _currentUser!;
    } catch (e) {
      rethrow;
    }
  }

  Future<User> register({
    required String email,
    required String password,
    required String name,
    String? phone,
  }) async {
    try {
      final response = await _apiService.register(
        email: email,
        password: password,
        name: name,
        phone: phone,
      );
      _currentUser = User.fromJson(response['user']);
      await _saveUserToStorage(_currentUser!);
      notifyListeners();
      return _currentUser!;
    } catch (e) {
      rethrow;
    }
  }

  Future<void> logout() async {
    try {
      await _apiService.logout();
    } catch (e) {
      // Ignore logout errors
    } finally {
      _currentUser = null;
      await _clearUserFromStorage();
      notifyListeners();
    }
  }

  Future<void> _saveUserToStorage(User user) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('current_user', user.toJson().toString());
  }

  Future<void> _clearUserFromStorage() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('current_user');
  }

  Future<User?> loadUserFromStorage() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final userJson = prefs.getString('current_user');
      if (userJson != null) {
        // Note: This is a simplified approach. In production, you'd want proper JSON parsing
        // For now, we'll try to get the user from the API
        return await getCurrentUser();
      }
    } catch (e) {
      // Ignore storage errors
    }
    return null;
  }

  Future<User> updateProfile({
    String? name,
    String? phone,
  }) async {
    if (_currentUser == null) {
      throw Exception('المستخدم غير مسجل الدخول');
    }

    try {
      final userData = await _apiService.updateUserProfile({
        if (name != null) 'name': name,
        if (phone != null) 'phone': phone,
      });
      
      _currentUser = User.fromJson(userData);
      await _saveUserToStorage(_currentUser!);
      return _currentUser!;
    } catch (e) {
      rethrow;
    }
  }
}
