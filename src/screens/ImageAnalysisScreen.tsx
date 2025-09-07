import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Image,
} from 'react-native';
import { AIService, ImageAnalysis } from '../services/aiService';
import { ImagePicker } from '../components/ImagePicker';
import { User } from '../types';

interface ImageAnalysisScreenProps {
  user: User;
  onGoBack: () => void;
}

export const ImageAnalysisScreen: React.FC<ImageAnalysisScreenProps> = ({
  user,
  onGoBack,
}) => {
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [analysis, setAnalysis] = useState<ImageAnalysis | null>(null);
  const [loading, setLoading] = useState(false);

  const analyzeImage = async () => {
    if (!selectedImage) {
      Alert.alert('خطأ', 'يرجى اختيار صورة للتحليل');
      return;
    }

    try {
      setLoading(true);
      const result = await AIService.analyzeMedicalImage(selectedImage);
      setAnalysis(result);
    } catch (error) {
      Alert.alert('خطأ', 'حدث خطأ أثناء تحليل الصورة');
    } finally {
      setLoading(false);
    }
  };

  const clearAnalysis = () => {
    setAnalysis(null);
    setSelectedImage('');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onGoBack}>
          <Text style={styles.backButtonText}>← رجوع</Text>
        </TouchableOpacity>
        <Text style={styles.title}>تحليل الصور الطبية</Text>
      </View>

      {/* اختيار الصورة */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>اختر صورة التحليل</Text>
        <ImagePicker
          onImageSelected={setSelectedImage}
          currentImage={selectedImage}
          label="صورة التحليل الطبي"
        />
        
        {selectedImage && (
          <View style={styles.imagePreview}>
            <Image source={{ uri: selectedImage }} style={styles.previewImage} />
          </View>
        )}
      </View>

      {/* زر التحليل */}
      {selectedImage && !analysis && (
        <View style={styles.section}>
          <TouchableOpacity
            style={[styles.analyzeButton, loading && styles.analyzeButtonDisabled]}
            onPress={analyzeImage}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.analyzeButtonText}>🔍 تحليل الصورة</Text>
            )}
          </TouchableOpacity>
        </View>
      )}

      {/* نتائج التحليل */}
      {analysis && (
        <View style={styles.section}>
          <View style={styles.analysisHeader}>
            <Text style={styles.sectionTitle}>نتائج التحليل</Text>
            <TouchableOpacity style={styles.clearButton} onPress={clearAnalysis}>
              <Text style={styles.clearButtonText}>مسح</Text>
            </TouchableOpacity>
          </View>

          {/* دقة التحليل */}
          <View style={styles.confidenceCard}>
            <Text style={styles.confidenceTitle}>دقة التحليل</Text>
            <Text style={styles.confidenceValue}>
              {Math.round(analysis.confidence * 100)}%
            </Text>
            <View style={styles.confidenceBar}>
              <View 
                style={[
                  styles.confidenceBarFill, 
                  { width: `${analysis.confidence * 100}%` }
                ]} 
              />
            </View>
          </View>

          {/* النص المستخرج */}
          <View style={styles.extractedTextCard}>
            <Text style={styles.cardTitle}>النص المستخرج</Text>
            <Text style={styles.extractedText}>{analysis.detectedText}</Text>
          </View>

          {/* القيم المستخرجة */}
          <View style={styles.valuesCard}>
            <Text style={styles.cardTitle}>القيم المستخرجة</Text>
            {analysis.extractedValues.map((value, index) => (
              <View key={index} style={styles.valueItem}>
                <View style={styles.valueHeader}>
                  <Text style={styles.valueParameter}>{value.parameter}</Text>
                  <Text style={styles.valueStatus}>
                    {value.status === 'normal' ? '✅' : 
                     value.status === 'high' ? '🔴' : 
                     value.status === 'low' ? '🟡' : '❓'}
                  </Text>
                </View>
                <Text style={styles.valueDetails}>
                  {value.value} {value.unit} (المعدل الطبيعي: {value.normalRange})
                </Text>
              </View>
            ))}
          </View>

          {/* الاقتراحات */}
          <View style={styles.suggestionsCard}>
            <Text style={styles.cardTitle}>الاقتراحات</Text>
            {analysis.suggestions.map((suggestion, index) => (
              <View key={index} style={styles.suggestionItem}>
                <Text style={styles.suggestionIcon}>💡</Text>
                <Text style={styles.suggestionText}>{suggestion}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* معلومات إضافية */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>معلومات مهمة</Text>
        <View style={styles.infoCard}>
          <Text style={styles.infoText}>
            • تأكد من وضوح الصورة وجودة التصوير
          </Text>
          <Text style={styles.infoText}>
            • النتائج مبنية على الذكاء الاصطناعي وقد تحتاج مراجعة
          </Text>
          <Text style={styles.infoText}>
            • يُنصح بمراجعة الطبيب للتأكد من دقة النتائج
          </Text>
          <Text style={styles.infoText}>
            • يمكن حفظ النتائج في ملفك الطبي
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
  imagePreview: {
    alignItems: 'center',
    marginTop: 15,
  },
  previewImage: {
    width: 200,
    height: 200,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e8f5e8',
  },
  analyzeButton: {
    backgroundColor: '#27ae60',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    shadowColor: '#27ae60',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  analyzeButtonDisabled: {
    backgroundColor: '#95a5a6',
    shadowOpacity: 0,
    elevation: 0,
  },
  analyzeButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  analysisHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  clearButton: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  clearButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  confidenceCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  confidenceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  confidenceValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 10,
  },
  confidenceBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#ecf0f1',
    borderRadius: 4,
  },
  confidenceBarFill: {
    height: '100%',
    backgroundColor: '#27ae60',
    borderRadius: 4,
  },
  extractedTextCard: {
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
  valuesCard: {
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
  suggestionsCard: {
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
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
    textAlign: 'right',
  },
  extractedText: {
    fontSize: 14,
    color: '#2c3e50',
    lineHeight: 20,
    textAlign: 'right',
    fontFamily: 'monospace',
  },
  valueItem: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  valueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  valueParameter: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  valueStatus: {
    fontSize: 16,
  },
  valueDetails: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'right',
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  suggestionIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  suggestionText: {
    flex: 1,
    fontSize: 14,
    color: '#27ae60',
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

