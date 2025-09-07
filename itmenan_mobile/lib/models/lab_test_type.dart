class LabTestType {
  final String id;
  final String name;
  final String nameAr;
  final String abbreviation;
  final String category;
  final String? description;
  final String? descriptionAr;
  final bool isActive;
  final DateTime createdAt;

  LabTestType({
    required this.id,
    required this.name,
    required this.nameAr,
    required this.abbreviation,
    required this.category,
    this.description,
    this.descriptionAr,
    required this.isActive,
    required this.createdAt,
  });

  factory LabTestType.fromJson(Map<String, dynamic> json) {
    return LabTestType(
      id: json['id'] as String,
      name: json['name'] as String,
      nameAr: json['nameAr'] as String,
      abbreviation: json['abbreviation'] as String,
      category: json['category'] as String,
      description: json['description'] as String?,
      descriptionAr: json['descriptionAr'] as String?,
      isActive: json['isActive'] as bool,
      createdAt: DateTime.parse(json['createdAt'] as String),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'nameAr': nameAr,
      'abbreviation': abbreviation,
      'category': category,
      'description': description,
      'descriptionAr': descriptionAr,
      'isActive': isActive,
      'createdAt': createdAt.toIso8601String(),
    };
  }

  LabTestType copyWith({
    String? id,
    String? name,
    String? nameAr,
    String? abbreviation,
    String? category,
    String? description,
    String? descriptionAr,
    bool? isActive,
    DateTime? createdAt,
  }) {
    return LabTestType(
      id: id ?? this.id,
      name: name ?? this.name,
      nameAr: nameAr ?? this.nameAr,
      abbreviation: abbreviation ?? this.abbreviation,
      category: category ?? this.category,
      description: description ?? this.description,
      descriptionAr: descriptionAr ?? this.descriptionAr,
      isActive: isActive ?? this.isActive,
      createdAt: createdAt ?? this.createdAt,
    );
  }
}
