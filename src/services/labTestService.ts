import firestore from '@react-native-firebase/firestore';
import { LabTest, LabResult, ComparisonData, ParameterDifference } from '../types';

export class LabTestService {
  // إضافة تحليل جديد
  static async addLabTest(labTest: Omit<LabTest, 'id'>): Promise<string> {
    try {
      const docRef = await firestore()
        .collection('labTests')
        .add({
          ...labTest,
          createdAt: new Date(),
        });
      return docRef.id;
    } catch (error) {
      throw error;
    }
  }

  // الحصول على جميع تحاليل المستخدم
  static async getUserLabTests(userId: string): Promise<LabTest[]> {
    try {
      const snapshot = await firestore()
        .collection('labTests')
        .where('userId', '==', userId)
        .orderBy('testDate', 'desc')
        .get();

      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        testDate: doc.data().testDate.toDate(),
      })) as LabTest[];
    } catch (error) {
      throw error;
    }
  }

  // الحصول على تحليل محدد
  static async getLabTest(testId: string): Promise<LabTest | null> {
    try {
      const doc = await firestore()
        .collection('labTests')
        .doc(testId)
        .get();

      if (doc.exists) {
        return {
          id: doc.id,
          ...doc.data(),
          testDate: doc.data()?.testDate.toDate(),
        } as LabTest;
      }
      return null;
    } catch (error) {
      throw error;
    }
  }

  // تحديث تحليل
  static async updateLabTest(testId: string, updates: Partial<LabTest>): Promise<void> {
    try {
      await firestore()
        .collection('labTests')
        .doc(testId)
        .update(updates);
    } catch (error) {
      throw error;
    }
  }

  // حذف تحليل
  static async deleteLabTest(testId: string): Promise<void> {
    try {
      await firestore()
        .collection('labTests')
        .doc(testId)
        .delete();
    } catch (error) {
      throw error;
    }
  }

  // مقارنة تحليلين
  static compareLabTests(test1: LabTest, test2: LabTest): ComparisonData {
    const differences: ParameterDifference[] = [];

    // إنشاء خريطة للنتائج
    const results1Map = new Map(test1.results.map(r => [r.parameter, r]));
    const results2Map = new Map(test2.results.map(r => [r.parameter, r]));

    // الحصول على جميع المعاملات
    const allParameters = new Set([
      ...test1.results.map(r => r.parameter),
      ...test2.results.map(r => r.parameter)
    ]);

    allParameters.forEach(parameter => {
      const result1 = results1Map.get(parameter);
      const result2 = results2Map.get(parameter);

      if (result1 && result2) {
        const value1 = parseFloat(result1.value.toString());
        const value2 = parseFloat(result2.value.toString());

        if (!isNaN(value1) && !isNaN(value2)) {
          const percentageChange = ((value2 - value1) / value1) * 100;
          let change: 'increased' | 'decreased' | 'same' = 'same';

          if (Math.abs(percentageChange) > 5) { // تغيير أكثر من 5%
            change = percentageChange > 0 ? 'increased' : 'decreased';
          }

          differences.push({
            parameter,
            value1: result1.value,
            value2: result2.value,
            change,
            percentageChange: Math.abs(percentageChange),
          });
        }
      }
    });

    return {
      test1,
      test2,
      differences,
    };
  }

  // الحصول على إحصائيات التحاليل
  static getTestStatistics(labTests: LabTest[]) {
    const totalTests = labTests.length;
    const thisMonth = new Date();
    thisMonth.setDate(1);
    
    const thisMonthTests = labTests.filter(test => 
      test.testDate >= thisMonth
    ).length;

    const abnormalResults = labTests.reduce((count, test) => {
      return count + test.results.filter(result => 
        result.status !== 'normal'
      ).length;
    }, 0);

    return {
      totalTests,
      thisMonthTests,
      abnormalResults,
    };
  }
}

