import 'lab_result.dart';

class LabTest {
  final String id;
  final String userId;
  final String testName;
  final DateTime testDate;
  final List<LabResult> results;
  final String? notes;
  final String? labName;
  final String? doctorName;
  final String? imageUri;
  final DateTime createdAt;
  final DateTime? updatedAt;

  LabTest({
    required this.id,
    required this.userId,
    required this.testName,
    required this.testDate,
    required this.results,
    this.notes,
    this.labName,
    this.doctorName,
    this.imageUri,
    required this.createdAt,
    this.updatedAt,
  });

  factory LabTest.fromJson(Map<String, dynamic> json) {
    return LabTest(
      id: json['id'] as String,
      userId: json['userId'] as String,
      testName: json['testName'] as String,
      testDate: DateTime.parse(json['testDate'] as String),
      results: (json['results'] as List<dynamic>)
          .map((result) => LabResult.fromJson(result as Map<String, dynamic>))
          .toList(),
      notes: json['notes'] as String?,
      labName: json['labName'] as String?,
      doctorName: json['doctorName'] as String?,
      imageUri: json['imageUri'] as String?,
      createdAt: DateTime.parse(json['createdAt'] as String),
      updatedAt: json['updatedAt'] != null 
          ? DateTime.parse(json['updatedAt'] as String) 
          : null,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'userId': userId,
      'testName': testName,
      'testDate': testDate.toIso8601String(),
      'results': results.map((result) => result.toJson()).toList(),
      'notes': notes,
      'labName': labName,
      'doctorName': doctorName,
      'imageUri': imageUri,
      'createdAt': createdAt.toIso8601String(),
      'updatedAt': updatedAt?.toIso8601String(),
    };
  }

  LabTest copyWith({
    String? id,
    String? userId,
    String? testName,
    DateTime? testDate,
    List<LabResult>? results,
    String? notes,
    String? labName,
    String? doctorName,
    String? imageUri,
    DateTime? createdAt,
    DateTime? updatedAt,
  }) {
    return LabTest(
      id: id ?? this.id,
      userId: userId ?? this.userId,
      testName: testName ?? this.testName,
      testDate: testDate ?? this.testDate,
      results: results ?? this.results,
      notes: notes ?? this.notes,
      labName: labName ?? this.labName,
      doctorName: doctorName ?? this.doctorName,
      imageUri: imageUri ?? this.imageUri,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
    );
  }
}
