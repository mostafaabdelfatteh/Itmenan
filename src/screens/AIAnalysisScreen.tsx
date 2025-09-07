import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { AIService, AIAnalysis } from '../services/aiService';
import { LabTest, User } from '../types';

interface AIAnalysisScreenProps {
  user: User;
  test: LabTest;
  onGoBack: () => void;
}

export const AIAnalysisScreen: React.FC<AIAnalysisScreenProps> = ({
  user,
  test,
  onGoBack,
}) => {
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyzeResults();
  }, []);

  const analyzeResults = async () => {
    try {
      setLoading(true);
      const result = await AIService.analyzeLabResults(test.results);
      setAnalysis(result);
    } catch (error) {
      Alert.alert('خطأ', 'حدث خطأ أثناء تحليل النتائج');
    } finally {
      setLoading(false);
    }
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'excellent': return '#27ae60';
      case 'good': return '#2ecc71';
      case 'fair': return '#f39c12';
      case 'poor': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  const getHealthText = (health: string) => {
    switch (health) {
      case 'excellent': return 'ممتاز';
      case 'good': return 'جيد';
      case 'fair': return 'متوسط';
      case 'poor': return 'يحتاج متابعة';
      default: return 'غير محدد';
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#27ae60" />
        <Text style={styles.loadingText}>جاري تحليل النتائج...</Text>
        <Text style={styles.loadingSubtext}>الذكاء الاصطناعي يحلل نتائجك</Text>
      </View>
    );
  }

  if (!analysis) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>حدث خطأ في التحليل</Text>
        <TouchableOpacity style={styles.retryButton} onPress={analyzeResults}>
          <Text style={styles.retryButtonText}>إعادة المحاولة</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onGoBack}>
          <Text style={styles.backButtonText}>← رجوع</Text>
        </TouchableOpacity>
        <Text style={styles.title}>التحليل الذكي</Text>
      </View>

      {/* الحالة العامة */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>الحالة الصحية العامة</Text>
        <View style={[styles.healthCard, { borderColor: getHealthColor(analysis.overallHealth) }]}>
          <View style={styles.healthHeader}>
            <Text style={[styles.healthStatus, { color: getHealthColor(analysis.overallHealth) }]}>
              {getHealthText(analysis.overallHealth)}
            </Text>
            <Text style={styles.confidenceText}>
              دقة التحليل: {Math.round(analysis.confidence * 100)}%
            </Text>
          </View>
          <Text style={styles.healthDescription}>
            بناءً على تحليل {test.results.length} نتيجة، حالتك الصحية العامة {getHealthText(analysis.overallHealth).toLowerCase()}
          </Text>
        </View>
      </View>

      {/* التنبيهات العاجلة */}
      {analysis.urgentAlerts.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>تنبيهات عاجلة</Text>
          {analysis.urgentAlerts.map((alert, index) => (
            <View key={index} style={styles.alertCard}>
              <Text style={styles.alertIcon}>⚠️</Text>
              <Text style={styles.alertText}>{alert}</Text>
            </View>
          ))}
        </View>
      )}

      {/* عوامل المخاطر */}
      {analysis.riskFactors.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>عوامل المخاطر</Text>
          {analysis.riskFactors.map((risk, index) => (
            <View key={index} style={styles.riskCard}>
              <Text style={styles.riskIcon}>🔍</Text>
              <Text style={styles.riskText}>{risk}</Text>
            </View>
          ))}
        </View>
      )}

      {/* التوصيات */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>التوصيات</Text>
        {analysis.recommendations.map((recommendation, index) => (
          <View key={index} style={styles.recommendationCard}>
            <Text style={styles.recommendationIcon}>💡</Text>
            <Text style={styles.recommendationText}>{recommendation}</Text>
          </View>
        ))}
      </View>

      {/* تحليل الاتجاهات */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>تحليل الاتجاهات</Text>
        <View style={styles.trendCard}>
          <Text style={styles.trendIcon}>📈</Text>
          <Text style={styles.trendText}>{analysis.trendAnalysis}</Text>
        </View>
      </View>

      {/* معلومات إضافية */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>معلومات مهمة</Text>
        <View style={styles.infoCard}>
          <Text style={styles.infoText}>
            • هذا التحليل مقدم من الذكاء الاصطناعي لأغراض إرشادية فقط
          </Text>
          <Text style={styles.infoText}>
            • يُنصح بمراجعة الطبيب للتشخيص الدقيق
          </Text>
          <Text style={styles.infoText}>
            • النتائج قد تختلف حسب العمر والجنس والحالة الصحية
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8f0',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f8f0',
  },
  loadingText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27ae60',
    marginTop: 20,
  },
  loadingSubtext: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 10,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f8f0',
  },
  errorText: {
    fontSize: 18,
    color: '#e74c3c',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#27ae60',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e8f5e8',
  },
  backButton: {
    marginRight: 15,
  },
  backButtonText: {
    fontSize: 16,
    color: '#27ae60',
    fontWeight: '500',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  section: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
    textAlign: 'right',
  },
  healthCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  healthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  healthStatus: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  confidenceText: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  healthDescription: {
    fontSize: 16,
    color: '#2c3e50',
    textAlign: 'right',
  },
  alertCard: {
    backgroundColor: '#fdf2f2',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#e74c3c',
  },
  alertIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  alertText: {
    flex: 1,
    fontSize: 14,
    color: '#e74c3c',
    fontWeight: '500',
    textAlign: 'right',
  },
  riskCard: {
    backgroundColor: '#fff8e1',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#f39c12',
  },
  riskIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  riskText: {
    flex: 1,
    fontSize: 14,
    color: '#f39c12',
    fontWeight: '500',
    textAlign: 'right',
  },
  recommendationCard: {
    backgroundColor: '#f0f8f0',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#27ae60',
  },
  recommendationIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  recommendationText: {
    flex: 1,
    fontSize: 14,
    color: '#27ae60',
    fontWeight: '500',
    textAlign: 'right',
  },
  trendCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  trendIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  trendText: {
    flex: 1,
    fontSize: 14,
    color: '#2c3e50',
    textAlign: 'right',
  },
  infoCard: {
    backgroundColor: '#e8f4f8',
    borderRadius: 8,
    padding: 15,
  },
  infoText: {
    fontSize: 12,
    color: '#2c3e50',
    marginBottom: 5,
    textAlign: 'right',
  },
});

