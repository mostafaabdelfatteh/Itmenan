import '../models/lab_test.dart';
import '../models/lab_test_type.dart';
import 'api_service.dart';

class LabTestService {
  final ApiService _apiService = ApiService();

  Future<List<LabTest>> getLabTests() async {
    try {
      final response = await _apiService.getLabTests();
      return response.map((json) => LabTest.fromJson(json)).toList();
    } catch (e) {
      rethrow;
    }
  }

  Future<LabTest> getLabTest(String id) async {
    try {
      final response = await _apiService.getLabTest(id);
      return LabTest.fromJson(response);
    } catch (e) {
      rethrow;
    }
  }

  Future<LabTest> createLabTest(LabTest labTest) async {
    try {
      final response = await _apiService.createLabTest(labTest.toJson());
      return LabTest.fromJson(response);
    } catch (e) {
      rethrow;
    }
  }

  Future<LabTest> updateLabTest(LabTest labTest) async {
    try {
      final response = await _apiService.updateLabTest(labTest.id, labTest.toJson());
      return LabTest.fromJson(response);
    } catch (e) {
      rethrow;
    }
  }

  Future<void> deleteLabTest(String id) async {
    try {
      await _apiService.deleteLabTest(id);
    } catch (e) {
      rethrow;
    }
  }

  Future<List<LabTestType>> getLabTestTypes() async {
    try {
      final response = await _apiService.getLabTestTypes();
      return response.map((json) => LabTestType.fromJson(json)).toList();
    } catch (e) {
      rethrow;
    }
  }

  Future<List<LabTestType>> getLabTestTypesByCategory(String category) async {
    try {
      final allTypes = await getLabTestTypes();
      return allTypes.where((type) => type.category == category).toList();
    } catch (e) {
      rethrow;
    }
  }

  Future<List<String>> getCategories() async {
    try {
      final allTypes = await getLabTestTypes();
      return allTypes.map((type) => type.category).toSet().toList()..sort();
    } catch (e) {
      rethrow;
    }
  }

  // Mock data for development
  List<LabTestType> getMockLabTestTypes() {
    return [
      LabTestType(
        id: '1',
        name: 'Complete Blood Count',
        nameAr: 'تحليل صورة دم كاملة',
        abbreviation: 'CBC',
        category: 'Blood Tests',
        description: 'Complete blood count test',
        descriptionAr: 'تحليل صورة دم كاملة',
        isActive: true,
        createdAt: DateTime.now(),
      ),
      LabTestType(
        id: '2',
        name: 'Blood Sugar',
        nameAr: 'تحليل السكر',
        abbreviation: 'BS',
        category: 'Blood Tests',
        description: 'Blood sugar test',
        descriptionAr: 'تحليل السكر في الدم',
        isActive: true,
        createdAt: DateTime.now(),
      ),
      LabTestType(
        id: '3',
        name: 'Cholesterol',
        nameAr: 'تحليل الكوليسترول',
        abbreviation: 'CHOL',
        category: 'Blood Tests',
        description: 'Cholesterol test',
        descriptionAr: 'تحليل الكوليسترول',
        isActive: true,
        createdAt: DateTime.now(),
      ),
      LabTestType(
        id: '4',
        name: 'Thyroid Function',
        nameAr: 'تحليل وظائف الغدة الدرقية',
        abbreviation: 'TSH',
        category: 'Hormone Tests',
        description: 'Thyroid stimulating hormone test',
        descriptionAr: 'تحليل هرمون الغدة الدرقية',
        isActive: true,
        createdAt: DateTime.now(),
      ),
      LabTestType(
        id: '5',
        name: 'Testosterone',
        nameAr: 'تحليل التستوستيرون',
        abbreviation: 'TESTO',
        category: 'Hormone Tests',
        description: 'Testosterone hormone test',
        descriptionAr: 'تحليل هرمون التستوستيرون',
        isActive: true,
        createdAt: DateTime.now(),
      ),
    ];
  }
}
