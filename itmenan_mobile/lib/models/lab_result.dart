class LabResult {
  final String id;
  final String parameterName;
  final String parameterNameAr;
  final String abbreviation;
  final double value;
  final String unit;
  final String? normalRange;
  final String? status; // Normal, High, Low
  final String? category;
  final DateTime createdAt;

  LabResult({
    required this.id,
    required this.parameterName,
    required this.parameterNameAr,
    required this.abbreviation,
    required this.value,
    required this.unit,
    this.normalRange,
    this.status,
    this.category,
    required this.createdAt,
  });

  factory LabResult.fromJson(Map<String, dynamic> json) {
    return LabResult(
      id: json['id'] as String,
      parameterName: json['parameterName'] as String,
      parameterNameAr: json['parameterNameAr'] as String,
      abbreviation: json['abbreviation'] as String,
      value: (json['value'] as num).toDouble(),
      unit: json['unit'] as String,
      normalRange: json['normalRange'] as String?,
      status: json['status'] as String?,
      category: json['category'] as String?,
      createdAt: DateTime.parse(json['createdAt'] as String),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'parameterName': parameterName,
      'parameterNameAr': parameterNameAr,
      'abbreviation': abbreviation,
      'value': value,
      'unit': unit,
      'normalRange': normalRange,
      'status': status,
      'category': category,
      'createdAt': createdAt.toIso8601String(),
    };
  }

  LabResult copyWith({
    String? id,
    String? parameterName,
    String? parameterNameAr,
    String? abbreviation,
    double? value,
    String? unit,
    String? normalRange,
    String? status,
    String? category,
    DateTime? createdAt,
  }) {
    return LabResult(
      id: id ?? this.id,
      parameterName: parameterName ?? this.parameterName,
      parameterNameAr: parameterNameAr ?? this.parameterNameAr,
      abbreviation: abbreviation ?? this.abbreviation,
      value: value ?? this.value,
      unit: unit ?? this.unit,
      normalRange: normalRange ?? this.normalRange,
      status: status ?? this.status,
      category: category ?? this.category,
      createdAt: createdAt ?? this.createdAt,
    );
  }
}
