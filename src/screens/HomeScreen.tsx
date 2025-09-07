import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { MockLabTestService as LabTestService } from '../services/mockLabTestService';
import { LabTest, User } from '../types';
import { Logo } from '../components/Logo';

interface HomeScreenProps {
  user: User;
  onNavigateToAddTest: () => void;
  onNavigateToTests: () => void;
  onNavigateToProfile: () => void;
  onNavigateToAIAnalysis?: (test: LabTest) => void;
  onNavigateToAIAssistant?: () => void;
  onNavigateToHealthPrediction?: () => void;
  onNavigateToImageAnalysis?: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  user,
  onNavigateToAddTest,
  onNavigateToTests,
  onNavigateToProfile,
  onNavigateToAIAnalysis,
  onNavigateToAIAssistant,
  onNavigateToHealthPrediction,
  onNavigateToImageAnalysis,
}) => {
  const [recentTests, setRecentTests] = useState<LabTest[]>([]);
  const [statistics, setStatistics] = useState({
    totalTests: 0,
    thisMonthTests: 0,
    abnormalResults: 0,
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const tests = await LabTestService.getUserLabTests(user.id);
      setRecentTests(tests.slice(0, 3)); // آخر 3 تحاليل
      setStatistics(LabTestService.getTestStatistics(tests));
    } catch (error) {
      console.error('خطأ في تحميل البيانات:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('ar-SA');
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Logo size="small" showText={false} />
        <Text style={styles.welcomeText}>مرحباً، {user.name}</Text>
        <Text style={styles.subtitle}>نظرة عامة على تحاليلك الطبية</Text>
      </View>

      {/* الإحصائيات */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{statistics.totalTests}</Text>
          <Text style={styles.statLabel}>إجمالي التحاليل</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{statistics.thisMonthTests}</Text>
          <Text style={styles.statLabel}>هذا الشهر</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{statistics.abnormalResults}</Text>
          <Text style={styles.statLabel}>نتائج غير طبيعية</Text>
        </View>
      </View>

      {/* الإجراءات السريعة */}
      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>الإجراءات السريعة</Text>
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton} onPress={onNavigateToAddTest}>
            <Text style={styles.actionButtonText}>إضافة تحليل جديد</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={() => {
            console.log('Navigate to tests clicked');
            onNavigateToTests();
          }}>
            <Text style={styles.actionButtonText}>عرض جميع التحاليل</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* الذكاء الاصطناعي */}
      <View style={styles.aiSection}>
        <Text style={styles.sectionTitle}>الذكاء الاصطناعي</Text>
        <View style={styles.aiButtons}>
          <TouchableOpacity 
            style={styles.aiButton} 
            onPress={onNavigateToAIAssistant}
          >
            <Text style={styles.aiButtonIcon}>🤖</Text>
            <Text style={styles.aiButtonText}>المساعد الذكي</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.aiButton} 
            onPress={onNavigateToHealthPrediction}
          >
            <Text style={styles.aiButtonIcon}>🔮</Text>
            <Text style={styles.aiButtonText}>توقع المخاطر</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.aiButton} 
            onPress={onNavigateToImageAnalysis}
          >
            <Text style={styles.aiButtonIcon}>📸</Text>
            <Text style={styles.aiButtonText}>تحليل الصور</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* آخر التحاليل */}
      <View style={styles.recentTests}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>آخر التحاليل</Text>
          <TouchableOpacity onPress={onNavigateToTests}>
            <Text style={styles.seeAllText}>عرض الكل</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <Text style={styles.loadingText}>جاري التحميل...</Text>
        ) : recentTests.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>لا توجد تحاليل بعد</Text>
            <TouchableOpacity style={styles.addFirstTestButton} onPress={onNavigateToAddTest}>
              <Text style={styles.addFirstTestText}>إضافة أول تحليل</Text>
            </TouchableOpacity>
          </View>
        ) : (
          recentTests.map((test) => (
            <View key={test.id} style={styles.testCard}>
              <View style={styles.testHeader}>
                <Text style={styles.testName}>{test.testName}</Text>
                <Text style={styles.testDate}>{formatDate(test.testDate)}</Text>
              </View>
              {test.labName && (
                <Text style={styles.labName}>{test.labName}</Text>
              )}
              <View style={styles.testStats}>
                <Text style={styles.testStatsText}>
                  {test.results.length} معامل
                </Text>
                <Text style={styles.testStatsText}>
                  {test.results.filter(r => r.status !== 'normal').length} غير طبيعي
                </Text>
              </View>
              {onNavigateToAIAnalysis && (
                <TouchableOpacity 
                  style={styles.aiAnalysisButton}
                  onPress={() => onNavigateToAIAnalysis(test)}
                >
                  <Text style={styles.aiAnalysisButtonText}>🧠 تحليل ذكي</Text>
                </TouchableOpacity>
              )}
            </View>
          ))
        )}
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
    padding: 20,
    backgroundColor: 'white',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'right',
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'right',
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
    marginTop: 5,
  },
  quickActions: {
    backgroundColor: 'white',
    marginHorizontal: 20,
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
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    backgroundColor: '#27ae60',
    borderRadius: 12,
    padding: 15,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
    shadowColor: '#27ae60',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  recentTests: {
    backgroundColor: 'white',
    marginHorizontal: 20,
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  seeAllText: {
    color: '#3498db',
    fontSize: 14,
  },
  loadingText: {
    textAlign: 'center',
    color: '#7f8c8d',
    fontSize: 16,
    padding: 20,
  },
  emptyState: {
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 15,
  },
  addFirstTestButton: {
    backgroundColor: '#3498db',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  addFirstTestText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  testCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderRightWidth: 4,
    borderRightColor: '#3498db',
  },
  testHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  testName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
    textAlign: 'right',
  },
  testDate: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  labName: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 5,
    textAlign: 'right',
  },
  testStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  testStatsText: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  aiSection: {
    backgroundColor: 'white',
    marginHorizontal: 20,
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
  aiButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  aiButton: {
    backgroundColor: '#e8f5e8',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#27ae60',
  },
  aiButtonIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  aiButtonText: {
    fontSize: 12,
    color: '#27ae60',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  aiAnalysisButton: {
    backgroundColor: '#27ae60',
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  aiAnalysisButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
