import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  RefreshControl,
  Modal,
} from 'react-native';
import { MockLabTestService as LabTestService } from '../services/mockLabTestService';
import { LabTest, User, ComparisonData } from '../types';

interface TestsScreenProps {
  user: User;
  onGoBack: () => void;
}

export const TestsScreen: React.FC<TestsScreenProps> = ({ user, onGoBack }) => {
  const [tests, setTests] = useState<LabTest[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTests, setSelectedTests] = useState<Set<string>>(new Set());
  const [comparisonModalVisible, setComparisonModalVisible] = useState(false);
  const [comparisonData, setComparisonData] = useState<ComparisonData | null>(null);

  const loadTests = async () => {
    try {
      const userTests = await LabTestService.getUserLabTests(user.id);
      setTests(userTests);
    } catch (error) {
      console.error('خطأ في تحميل التحاليل:', error);
      Alert.alert('خطأ', 'فشل في تحميل التحاليل');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadTests();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadTests();
  };

  const toggleTestSelection = (testId: string) => {
    const newSelection = new Set(selectedTests);
    if (newSelection.has(testId)) {
      newSelection.delete(testId);
    } else {
      newSelection.add(testId);
    }
    setSelectedTests(newSelection);
  };

  const compareSelectedTests = () => {
    if (selectedTests.size !== 2) {
      Alert.alert('خطأ', 'يرجى اختيار تحليلين للمقارنة');
      return;
    }

    const selectedTestsArray = Array.from(selectedTests);
    const test1 = tests.find(t => t.id === selectedTestsArray[0]);
    const test2 = tests.find(t => t.id === selectedTestsArray[1]);

    if (test1 && test2) {
      const comparison = LabTestService.compareLabTests(test1, test2);
      setComparisonData(comparison);
      setComparisonModalVisible(true);
    }
  };

  const clearSelection = () => {
    setSelectedTests(new Set());
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('ar-SA');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return '#27ae60';
      case 'high': return '#e74c3c';
      case 'low': return '#f39c12';
      case 'critical': return '#8e44ad';
      default: return '#7f8c8d';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'normal': return 'طبيعي';
      case 'high': return 'مرتفع';
      case 'low': return 'منخفض';
      case 'critical': return 'حرج';
      default: return 'غير محدد';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onGoBack}>
          <Text style={styles.backButtonText}>← رجوع</Text>
        </TouchableOpacity>
        <Text style={styles.title}>التحاليل الطبية</Text>
        {selectedTests.size > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={clearSelection}>
            <Text style={styles.clearButtonText}>إلغاء</Text>
          </TouchableOpacity>
        )}
      </View>

      {selectedTests.size > 0 && (
        <View style={styles.selectionBar}>
          <Text style={styles.selectionText}>
            تم اختيار {selectedTests.size} تحليل
          </Text>
          {selectedTests.size === 2 && (
            <TouchableOpacity style={styles.compareButton} onPress={compareSelectedTests}>
              <Text style={styles.compareButtonText}>مقارنة</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {loading ? (
          <Text style={styles.loadingText}>جاري التحميل...</Text>
        ) : tests.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>لا توجد تحاليل بعد</Text>
          </View>
        ) : (
          tests.map((test) => (
            <TouchableOpacity
              key={test.id}
              style={[
                styles.testCard,
                selectedTests.has(test.id) && styles.selectedTestCard
              ]}
              onPress={() => toggleTestSelection(test.id)}
            >
              <View style={styles.testHeader}>
                <View style={styles.testInfo}>
                  <Text style={styles.testName}>{test.testName}</Text>
                  <Text style={styles.testDate}>{formatDate(test.testDate)}</Text>
                  {test.labName && (
                    <Text style={styles.labName}>{test.labName}</Text>
                  )}
                </View>
                {selectedTests.has(test.id) && (
                  <View style={styles.selectedIndicator}>
                    <Text style={styles.selectedIndicatorText}>✓</Text>
                  </View>
                )}
              </View>

              <View style={styles.resultsSummary}>
                <Text style={styles.resultsCount}>
                  {test.results.length} معامل
                </Text>
                <View style={styles.statusSummary}>
                  {test.results.filter(r => r.status !== 'normal').length > 0 && (
                    <Text style={styles.abnormalCount}>
                      {test.results.filter(r => r.status !== 'normal').length} غير طبيعي
                    </Text>
                  )}
                </View>
              </View>

              <View style={styles.resultsList}>
                {test.results.slice(0, 3).map((result, index) => (
                  <View key={index} style={styles.resultItem}>
                    <Text style={styles.parameterName}>{result.parameter}</Text>
                    <View style={styles.resultValue}>
                      <Text style={styles.valueText}>
                        {result.value} {result.unit}
                      </Text>
                      <View style={[
                        styles.statusBadge,
                        { backgroundColor: getStatusColor(result.status) }
                      ]}>
                        <Text style={styles.statusText}>
                          {getStatusText(result.status)}
                        </Text>
                      </View>
                    </View>
                  </View>
                ))}
                {test.results.length > 3 && (
                  <Text style={styles.moreResults}>
                    و {test.results.length - 3} معامل آخر...
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Modal المقارنة */}
      <Modal
        visible={comparisonModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>مقارنة التحاليل</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setComparisonModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>إغلاق</Text>
            </TouchableOpacity>
          </View>

          {comparisonData && (
            <ScrollView style={styles.comparisonContent}>
              <View style={styles.comparisonHeader}>
                <View style={styles.testInfo}>
                  <Text style={styles.comparisonTestName}>{comparisonData.test1.testName}</Text>
                  <Text style={styles.comparisonTestDate}>
                    {formatDate(comparisonData.test1.testDate)}
                  </Text>
                </View>
                <View style={styles.testInfo}>
                  <Text style={styles.comparisonTestName}>{comparisonData.test2.testName}</Text>
                  <Text style={styles.comparisonTestDate}>
                    {formatDate(comparisonData.test2.testDate)}
                  </Text>
                </View>
              </View>

              <View style={styles.differencesList}>
                {comparisonData.differences.map((diff, index) => (
                  <View key={index} style={styles.differenceItem}>
                    <Text style={styles.differenceParameter}>{diff.parameter}</Text>
                    <View style={styles.differenceValues}>
                      <Text style={styles.differenceValue}>
                        {diff.value1} → {diff.value2}
                      </Text>
                      {diff.percentageChange && (
                        <Text style={[
                          styles.percentageChange,
                          { color: diff.change === 'increased' ? '#e74c3c' : '#27ae60' }
                        ]}>
                          {diff.change === 'increased' ? '↗' : '↘'} {diff.percentageChange.toFixed(1)}%
                        </Text>
                      )}
                    </View>
                  </View>
                ))}
              </View>
            </ScrollView>
          )}
        </View>
      </Modal>
    </View>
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
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 10,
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
  clearButton: {
    marginLeft: 15,
  },
  clearButtonText: {
    fontSize: 16,
    color: '#e74c3c',
  },
  selectionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#27ae60',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginHorizontal: 20,
    borderRadius: 10,
    marginBottom: 10,
  },
  selectionText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  compareButton: {
    backgroundColor: 'white',
    borderRadius: 5,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  compareButtonText: {
    color: '#3498db',
    fontSize: 14,
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  loadingText: {
    textAlign: 'center',
    color: '#7f8c8d',
    fontSize: 16,
    padding: 20,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  testCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  selectedTestCard: {
    borderWidth: 2,
    borderColor: '#3498db',
  },
  testHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  testInfo: {
    flex: 1,
  },
  testName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'right',
  },
  testDate: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'right',
    marginTop: 2,
  },
  labName: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'right',
    marginTop: 2,
  },
  selectedIndicator: {
    backgroundColor: '#27ae60',
    borderRadius: 15,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedIndicatorText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultsSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  resultsCount: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  statusSummary: {
    flexDirection: 'row',
  },
  abnormalCount: {
    fontSize: 14,
    color: '#e74c3c',
    fontWeight: 'bold',
  },
  resultsList: {
    gap: 8,
  },
  resultItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  parameterName: {
    fontSize: 14,
    color: '#2c3e50',
    flex: 1,
    textAlign: 'right',
  },
  resultValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  valueText: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  statusBadge: {
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  statusText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  moreResults: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  closeButton: {
    backgroundColor: '#e74c3c',
    borderRadius: 5,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  closeButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  comparisonContent: {
    flex: 1,
    padding: 20,
  },
  comparisonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
  },
  comparisonTestName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
  },
  comparisonTestDate: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
    marginTop: 5,
  },
  differencesList: {
    gap: 10,
  },
  differenceItem: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
  },
  differenceParameter: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'right',
    marginBottom: 8,
  },
  differenceValues: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  differenceValue: {
    fontSize: 14,
    color: '#2c3e50',
  },
  percentageChange: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});
