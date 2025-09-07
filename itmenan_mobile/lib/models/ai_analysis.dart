class AIAnalysis {
  final String id;
  final String labTestId;
  final String analysisType; // LabResult, HealthPrediction, ImageAnalysis
  final String summary;
  final String summaryAr;
  final List<String> riskFactors;
  final List<String> riskFactorsAr;
  final List<String> recommendations;
  final List<String> recommendationsAr;
  final double confidenceScore;
  final Map<String, dynamic>? metadata;
  final DateTime createdAt;

  AIAnalysis({
    required this.id,
    required this.labTestId,
    required this.analysisType,
    required this.summary,
    required this.summaryAr,
    required this.riskFactors,
    required this.riskFactorsAr,
    required this.recommendations,
    required this.recommendationsAr,
    required this.confidenceScore,
    this.metadata,
    required this.createdAt,
  });

  factory AIAnalysis.fromJson(Map<String, dynamic> json) {
    return AIAnalysis(
      id: json['id'] as String,
      labTestId: json['labTestId'] as String,
      analysisType: json['analysisType'] as String,
      summary: json['summary'] as String,
      summaryAr: json['summaryAr'] as String,
      riskFactors: List<String>.from(json['riskFactors'] as List),
      riskFactorsAr: List<String>.from(json['riskFactorsAr'] as List),
      recommendations: List<String>.from(json['recommendations'] as List),
      recommendationsAr: List<String>.from(json['recommendationsAr'] as List),
      confidenceScore: (json['confidenceScore'] as num).toDouble(),
      metadata: json['metadata'] as Map<String, dynamic>?,
      createdAt: DateTime.parse(json['createdAt'] as String),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'labTestId': labTestId,
      'analysisType': analysisType,
      'summary': summary,
      'summaryAr': summaryAr,
      'riskFactors': riskFactors,
      'riskFactorsAr': riskFactorsAr,
      'recommendations': recommendations,
      'recommendationsAr': recommendationsAr,
      'confidenceScore': confidenceScore,
      'metadata': metadata,
      'createdAt': createdAt.toIso8601String(),
    };
  }

  AIAnalysis copyWith({
    String? id,
    String? labTestId,
    String? analysisType,
    String? summary,
    String? summaryAr,
    List<String>? riskFactors,
    List<String>? riskFactorsAr,
    List<String>? recommendations,
    List<String>? recommendationsAr,
    double? confidenceScore,
    Map<String, dynamic>? metadata,
    DateTime? createdAt,
  }) {
    return AIAnalysis(
      id: id ?? this.id,
      labTestId: labTestId ?? this.labTestId,
      analysisType: analysisType ?? this.analysisType,
      summary: summary ?? this.summary,
      summaryAr: summaryAr ?? this.summaryAr,
      riskFactors: riskFactors ?? this.riskFactors,
      riskFactorsAr: riskFactorsAr ?? this.riskFactorsAr,
      recommendations: recommendations ?? this.recommendations,
      recommendationsAr: recommendationsAr ?? this.recommendationsAr,
      confidenceScore: confidenceScore ?? this.confidenceScore,
      metadata: metadata ?? this.metadata,
      createdAt: createdAt ?? this.createdAt,
    );
  }
}
