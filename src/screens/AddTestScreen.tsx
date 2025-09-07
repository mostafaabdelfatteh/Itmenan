import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MockLabTestService as LabTestService } from '../services/mockLabTestService';
import { LabTest, LabResult, User } from '../types';
import { ImagePicker } from '../components/ImagePicker';
import { TestTypeSelector } from '../components/TestTypeSelector';
import { LabTestType } from '../data/labTests';

interface AddTestScreenProps {
  user: User;
  onTestAdded: () => void;
  onGoBack: () => void;
}

export const AddTestScreen: React.FC<AddTestScreenProps> = ({
  user,
  onTestAdded,
  onGoBack,
}) => {
  const [testName, setTestName] = useState('');
  const [testDate, setTestDate] = useState(new Date().toISOString().split('T')[0]);
  const [labName, setLabName] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [notes, setNotes] = useState('');
  const [imageUri, setImageUri] = useState('');
  const [selectedTestType, setSelectedTestType] = useState<LabTestType | undefined>();
  const [results, setResults] = useState<LabResult[]>([{
    parameter: '',
    value: '',
    unit: '',
    normalRange: '',
    status: 'normal',
  }]);
  const [loading, setLoading] = useState(false);

  const handleTestTypeSelect = (testType: LabTestType) => {
    setSelectedTestType(testType);
    setTestName(testType.arabicName);
  };

  const addResult = () => {
    console.log('Adding new result...');
    setResults([...results, {
      parameter: '',
      value: '',
      unit: '',
      normalRange: '',
      status: 'normal',
    }]);
  };

  const updateResult = (index: number, field: keyof LabResult, value: string) => {
    const newResults = [...results];
    newResults[index] = { ...newResults[index], [field]: value };
    
    // تحديث الحالة تلقائياً بناءً على القيمة
    if (field === 'value' && newResults[index].normalRange) {
      newResults[index].status = determineStatus(value, newResults[index].normalRange);
    }
    
    setResults(newResults);
  };

  const determineStatus = (value: string, normalRange: string): 'normal' | 'high' | 'low' | 'critical' => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return 'normal';

    // تحليل النطاق الطبيعي (مثال: "3.5-5.5" أو "> 4.0")
    const range = normalRange.replace(/[^\d.-]/g, ' ').trim();
    const parts = range.split(/\s+/);
    
    if (parts.length >= 2) {
      const min = parseFloat(parts[0]);
      const max = parseFloat(parts[1]);
      
      if (!isNaN(min) && !isNaN(max)) {
        if (numValue < min) return 'low';
        if (numValue > max) return 'high';
        return 'normal';
      }
    }
    
    return 'normal';
  };

  const removeResult = (index: number) => {
    setResults(results.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!testName.trim()) {
      Alert.alert('خطأ', 'يرجى إدخال اسم التحليل');
      return;
    }

    if (results.length === 0) {
      Alert.alert('خطأ', 'يرجى إضافة نتائج التحليل');
      return;
    }

    const validResults = results.filter(r => 
      r.parameter.trim() && r.value.toString().trim() && r.unit.trim()
    );

    if (validResults.length === 0) {
      Alert.alert('خطأ', 'يرجى ملء جميع حقول النتائج المطلوبة');
      return;
    }

    setLoading(true);
    try {
      const newTest: Omit<LabTest, 'id'> = {
        userId: user.id,
        testName: testName.trim(),
        testDate: new Date(testDate),
        results: validResults,
        labName: labName.trim() || undefined,
        doctorName: doctorName.trim() || undefined,
        notes: notes.trim() || undefined,
        imageUri: imageUri || undefined,
      };

      await LabTestService.addLabTest(newTest);
      Alert.alert('نجح', 'تم إضافة التحليل بنجاح', [
        { text: 'موافق', onPress: onTestAdded }
      ]);
    } catch (error: any) {
      Alert.alert('خطأ', error.message || 'حدث خطأ أثناء إضافة التحليل');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onGoBack}>
            <Text style={styles.backButtonText}>← رجوع</Text>
          </TouchableOpacity>
          <Text style={styles.title}>إضافة تحليل جديد</Text>
        </View>

        <View style={styles.form}>
          {/* معلومات التحليل الأساسية */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>معلومات التحليل</Text>
            
            <TestTypeSelector
              onTestSelected={handleTestTypeSelect}
              selectedTest={selectedTestType}
              label="نوع التحليل"
            />
            
            <View style={styles.inputContainer}>
              <Text style={styles.label}>اسم التحليل *</Text>
              <TextInput
                style={styles.input}
                value={testName}
                onChangeText={setTestName}
                placeholder="مثال: تحليل الدم الشامل"
                textAlign="right"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>تاريخ التحليل *</Text>
              <TextInput
                style={styles.input}
                value={testDate}
                onChangeText={setTestDate}
                placeholder="YYYY-MM-DD"
                textAlign="right"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>اسم المختبر</Text>
              <TextInput
                style={styles.input}
                value={labName}
                onChangeText={setLabName}
                placeholder="اسم المختبر"
                textAlign="right"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>اسم الطبيب</Text>
              <TextInput
                style={styles.input}
                value={doctorName}
                onChangeText={setDoctorName}
                placeholder="اسم الطبيب"
                textAlign="right"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>ملاحظات</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={notes}
                onChangeText={setNotes}
                placeholder="أي ملاحظات إضافية"
                multiline
                numberOfLines={3}
                textAlign="right"
              />
            </View>

            <ImagePicker
              onImageSelected={setImageUri}
              currentImage={imageUri}
              label="صورة التحليل"
            />
          </View>

          {/* نتائج التحليل */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>نتائج التحليل</Text>
              <TouchableOpacity style={styles.addButton} onPress={addResult}>
                <Text style={styles.addButtonText}>+ إضافة نتيجة</Text>
              </TouchableOpacity>
            </View>

            {results.map((result, index) => (
              <View key={index} style={styles.resultCard}>
                <View style={styles.resultHeader}>
                  <Text style={styles.resultTitle}>نتيجة {index + 1}</Text>
                  <TouchableOpacity 
                    style={styles.removeButton}
                    onPress={() => removeResult(index)}
                  >
                    <Text style={styles.removeButtonText}>حذف</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.resultInputs}>
                  <View style={styles.inputRow}>
                    <View style={styles.inputHalf}>
                      <Text style={styles.label}>المعامل *</Text>
                      <TextInput
                        style={styles.input}
                        value={result.parameter}
                        onChangeText={(value) => updateResult(index, 'parameter', value)}
                        placeholder="مثال: الهيموجلوبين"
                        textAlign="right"
                      />
                    </View>
                    <View style={styles.inputHalf}>
                      <Text style={styles.label}>القيمة *</Text>
                      <TextInput
                        style={styles.input}
                        value={result.value.toString()}
                        onChangeText={(value) => updateResult(index, 'value', value)}
                        placeholder="مثال: 14.5"
                        keyboardType="numeric"
                        textAlign="right"
                      />
                    </View>
                  </View>

                  <View style={styles.inputRow}>
                    <View style={styles.inputHalf}>
                      <Text style={styles.label}>الوحدة *</Text>
                      <TextInput
                        style={styles.input}
                        value={result.unit}
                        onChangeText={(value) => updateResult(index, 'unit', value)}
                        placeholder="مثال: g/dL"
                        textAlign="right"
                      />
                    </View>
                    <View style={styles.inputHalf}>
                      <Text style={styles.label}>النطاق الطبيعي</Text>
                      <TextInput
                        style={styles.input}
                        value={result.normalRange}
                        onChangeText={(value) => updateResult(index, 'normalRange', value)}
                        placeholder="مثال: 12-16"
                        textAlign="right"
                      />
                    </View>
                  </View>
                </View>
              </View>
            ))}

            {results.length === 0 && (
              <View style={styles.emptyResults}>
                <Text style={styles.emptyResultsText}>
                  لم يتم إضافة أي نتائج بعد
                </Text>
                <Text style={styles.emptyResultsSubtext}>
                  اضغط على "إضافة نتيجة" لبدء إدخال النتائج
                </Text>
              </View>
            )}
          </View>

          <TouchableOpacity
            style={[styles.submitButton, loading && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={styles.submitButtonText}>
              {loading ? 'جاري الحفظ...' : 'حفظ التحليل'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8f0',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 20,
  },
  backButton: {
    marginRight: 15,
  },
  backButtonText: {
    fontSize: 16,
    color: '#3498db',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
    textAlign: 'center',
  },
  form: {
    paddingHorizontal: 20,
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
    textAlign: 'right',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 5,
    textAlign: 'right',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    textAlign: 'right',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  addButton: {
    backgroundColor: '#27ae60',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  addButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  resultCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    borderRightWidth: 3,
    borderRightColor: '#3498db',
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  removeButton: {
    backgroundColor: '#e74c3c',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  removeButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  resultInputs: {
    gap: 10,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  inputHalf: {
    flex: 1,
  },
  emptyResults: {
    alignItems: 'center',
    padding: 30,
  },
  emptyResultsText: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 5,
  },
  emptyResultsSubtext: {
    fontSize: 14,
    color: '#95a5a6',
    textAlign: 'center',
  },
  submitButton: {
    backgroundColor: '#27ae60',
    borderRadius: 15,
    padding: 18,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#27ae60',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  submitButtonDisabled: {
    backgroundColor: '#bdc3c7',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
