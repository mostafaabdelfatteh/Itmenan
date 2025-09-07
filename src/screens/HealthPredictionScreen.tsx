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
import { AIService, HealthPrediction } from '../services/aiService';
import { LabTest, User } from '../types';

interface HealthPredictionScreenProps {
  user: User;
  userTests: LabTest[];
  onGoBack: () => void;
}

export const HealthPredictionScreen: React.FC<HealthPredictionScreenProps> = ({
  user,
  userTests,
  onGoBack,
}) => {
  const [prediction, setPrediction] = useState<HealthPrediction | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyzeRisks();
  }, []);

  const analyzeRisks = async () => {
    try {
      setLoading(true);
      const result = await AIService.predictHealthRisks(userTests);
      setPrediction(result);
    } catch (error) {
      Alert.alert('خطأ', 'حدث خطأ أثناء تحليل المخاطر');
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (risk: number) => {
    if (risk > 30) return '#e74c3c';
    if (risk > 15) return '#f39c12';
    return '#27ae60';
  };

  const getRiskText = (risk: number) => {
    if (risk > 30) return 'عالي';
    if (risk > 15) return 'متوسط';
    return 'منخفض';
  };

  const getRiskIcon = (risk: number) => {
    if (risk > 30) return '🔴';
    if (risk > 15) return '🟡';
    return '🟢';
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#27ae60" />
        <Text style={styles.loadingText}>جاري تحليل المخاطر الصحية...</Text>
        <Text style={styles.loadingSubtext}>الذكاء الاصطناعي يحلل تاريخك الطبي</Text>
      </View>
    );
  }

  if (!prediction) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>حدث خطأ في التحليل</Text>
        <TouchableOpacity style={styles.retryButton} onPress={analyzeRisks}>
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
        <Text style={styles.title}>توقع المخاطر الصحية</Text>
      </View>

      {/* مستوى المخاطر العام */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>مستوى المخاطر العام</Text>
        <View style={[styles.riskLevelCard, { borderColor: getRiskColor(Math.max(prediction.diabetesRisk, prediction.heartDiseaseRisk, prediction.kidneyDiseaseRisk, prediction.liverDiseaseRisk)) }]}>
          <View style={styles.riskLevelHeader}>
            <Text style={styles.riskLevelIcon}>
              {getRiskIcon(Math.max(prediction.diabetesRisk, prediction.heartDiseaseRisk, prediction.kidneyDiseaseRisk, prediction.liverDiseaseRisk))}
            </Text>
            <Text style={[styles.riskLevelText, { color: getRiskColor(Math.max(prediction.diabetesRisk, prediction.heartDiseaseRisk, prediction.kidneyDiseaseRisk, prediction.liverDiseaseRisk)) }]}>
              {prediction.riskLevel === 'high' ? 'عالي' : prediction.riskLevel === 'medium' ? 'متوسط' : 'منخفض'}
            </Text>
          </View>
          <Text style={styles.riskLevelDescription}>
            بناءً على تحليل {userTests.length} فحص طبي، مستوى المخاطر الصحية العامة {prediction.riskLevel === 'high' ? 'عالي' : prediction.riskLevel === 'medium' ? 'متوسط' : 'منخفض'}
          </Text>
        </View>
      </View>

      {/* تفاصيل المخاطر */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>تفاصيل المخاطر</Text>
        
        {/* مخاطر السكري */}
        <View style={styles.riskCard}>
          <View style={styles.riskHeader}>
            <Text style={styles.riskIcon}>🍯</Text>
            <Text style={styles.riskName}>مخاطر السكري</Text>
            <Text style={[styles.riskPercentage, { color: getRiskColor(prediction.diabetesRisk) }]}>
              {Math.round(prediction.diabetesRisk)}%
            </Text>
          </View>
          <View style={styles.riskBar}>
            <View 
              style={[
                styles.riskBarFill, 
                { 
                  width: `${Math.min(prediction.diabetesRisk, 100)}%`,
                  backgroundColor: getRiskColor(prediction.diabetesRisk)
                }
              ]} 
            />
          </View>
          <Text style={styles.riskDescription}>
            {prediction.diabetesRisk > 30 ? 'مخاطر عالية - يُنصح بمراجعة طبية فورية' :
             prediction.diabetesRisk > 15 ? 'مخاطر متوسطة - يُنصح بمراقبة السكر' :
             'مخاطر منخفضة - حافظ على نمط الحياة الصحي'}
          </Text>
        </View>

        {/* مخاطر القلب */}
        <View style={styles.riskCard}>
          <View style={styles.riskHeader}>
            <Text style={styles.riskIcon}>❤️</Text>
            <Text style={styles.riskName}>مخاطر القلب</Text>
            <Text style={[styles.riskPercentage, { color: getRiskColor(prediction.heartDiseaseRisk) }]}>
              {Math.round(prediction.heartDiseaseRisk)}%
            </Text>
          </View>
          <View style={styles.riskBar}>
            <View 
              style={[
                styles.riskBarFill, 
                { 
                  width: `${Math.min(prediction.heartDiseaseRisk, 100)}%`,
                  backgroundColor: getRiskColor(prediction.heartDiseaseRisk)
                }
              ]} 
            />
          </View>
          <Text style={styles.riskDescription}>
            {prediction.heartDiseaseRisk > 30 ? 'مخاطر عالية - يُنصح بفحص القلب' :
             prediction.heartDiseaseRisk > 15 ? 'مخاطر متوسطة - راقب الكوليسترول' :
             'مخاطر منخفضة - حافظ على نظام غذائي صحي'}
          </Text>
        </View>

        {/* مخاطر الكلى */}
        <View style={styles.riskCard}>
          <View style={styles.riskHeader}>
            <Text style={styles.riskIcon}>🫘</Text>
            <Text style={styles.riskName}>مخاطر الكلى</Text>
            <Text style={[styles.riskPercentage, { color: getRiskColor(prediction.kidneyDiseaseRisk) }]}>
              {Math.round(prediction.kidneyDiseaseRisk)}%
            </Text>
          </View>
          <View style={styles.riskBar}>
            <View 
              style={[
                styles.riskBarFill, 
                { 
                  width: `${Math.min(prediction.kidneyDiseaseRisk, 100)}%`,
                  backgroundColor: getRiskColor(prediction.kidneyDiseaseRisk)
                }
              ]} 
            />
          </View>
          <Text style={styles.riskDescription}>
            {prediction.kidneyDiseaseRisk > 30 ? 'مخاطر عالية - يُنصح بفحص وظائف الكلى' :
             prediction.kidneyDiseaseRisk > 15 ? 'مخاطر متوسطة - راقب الكرياتينين' :
             'مخاطر منخفضة - اشرب الماء بكميات كافية'}
          </Text>
        </View>

        {/* مخاطر الكبد */}
        <View style={styles.riskCard}>
          <View style={styles.riskHeader}>
            <Text style={styles.riskIcon}>🫀</Text>
            <Text style={styles.riskName}>مخاطر الكبد</Text>
            <Text style={[styles.riskPercentage, { color: getRiskColor(prediction.liverDiseaseRisk) }]}>
              {Math.round(prediction.liverDiseaseRisk)}%
            </Text>
          </View>
          <View style={styles.riskBar}>
            <View 
              style={[
                styles.riskBarFill, 
                { 
                  width: `${Math.min(prediction.liverDiseaseRisk, 100)}%`,
                  backgroundColor: getRiskColor(prediction.liverDiseaseRisk)
                }
              ]} 
            />
          </View>
          <Text style={styles.riskDescription}>
            {prediction.liverDiseaseRisk > 30 ? 'مخاطر عالية - يُنصح بفحص وظائف الكبد' :
             prediction.liverDiseaseRisk > 15 ? 'مخاطر متوسطة - راقب إنزيمات الكبد' :
             'مخاطر منخفضة - تجنب الكحول والدهون'}
          </Text>
        </View>
      </View>

      {/* التوصيات */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>التوصيات</Text>
        {prediction.recommendations.map((recommendation, index) => (
          <View key={index} style={styles.recommendationCard}>
            <Text style={styles.recommendationIcon}>💡</Text>
            <Text style={styles.recommendationText}>{recommendation}</Text>
          </View>
        ))}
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
          <Text style={styles.infoText}>
            • يُنصح بإجراء فحوصات دورية للمتابعة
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
  riskLevelCard: {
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
  riskLevelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  riskLevelIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  riskLevelText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  riskLevelDescription: {
    fontSize: 16,
    color: '#2c3e50',
    textAlign: 'right',
  },
  riskCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  riskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  riskIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  riskName: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'right',
  },
  riskPercentage: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  riskBar: {
    height: 8,
    backgroundColor: '#ecf0f1',
    borderRadius: 4,
    marginBottom: 10,
  },
  riskBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  riskDescription: {
    fontSize: 14,
    color: '#7f8c8d',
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

