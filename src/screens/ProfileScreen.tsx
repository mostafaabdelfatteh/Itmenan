import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import { MockAuthService as AuthService } from '../services/mockAuthService';
import { MockLabTestService as LabTestService } from '../services/mockLabTestService';
import { User } from '../types';

interface ProfileScreenProps {
  user: User;
  onLogout: () => void;
  onGoBack: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user,
  onLogout,
  onGoBack,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user.name,
    phone: user.phone || '',
    dateOfBirth: user.dateOfBirth || '',
    gender: user.gender || '',
  });
  const [loading, setLoading] = useState(false);
  const [statistics, setStatistics] = useState({
    totalTests: 0,
    thisMonthTests: 0,
    abnormalResults: 0,
  });

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      const tests = await LabTestService.getUserLabTests(user.id);
      setStatistics(LabTestService.getTestStatistics(tests));
    } catch (error) {
      console.error('خطأ في تحميل الإحصائيات:', error);
    }
  };

  const handleSaveProfile = async () => {
    if (!editForm.name.trim()) {
      Alert.alert('خطأ', 'يرجى إدخال الاسم');
      return;
    }

    setLoading(true);
    try {
      await AuthService.updateProfile(user.id, {
        name: editForm.name.trim(),
        phone: editForm.phone.trim() || undefined,
        dateOfBirth: editForm.dateOfBirth.trim() || undefined,
        gender: editForm.gender as 'male' | 'female' || undefined,
      });

      // تحديث بيانات المستخدم المحلية
      Object.assign(user, {
        name: editForm.name.trim(),
        phone: editForm.phone.trim() || undefined,
        dateOfBirth: editForm.dateOfBirth.trim() || undefined,
        gender: editForm.gender as 'male' | 'female' || undefined,
      });

      setIsEditing(false);
      Alert.alert('نجح', 'تم تحديث البروفايل بنجاح');
    } catch (error: any) {
      Alert.alert('خطأ', error.message || 'حدث خطأ أثناء تحديث البروفايل');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'تسجيل الخروج',
      'هل أنت متأكد من رغبتك في تسجيل الخروج؟',
      [
        { text: 'إلغاء', style: 'cancel' },
        { text: 'تسجيل الخروج', style: 'destructive', onPress: onLogout },
      ]
    );
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'غير محدد';
    try {
      return new Date(dateString).toLocaleDateString('ar-SA');
    } catch {
      return dateString;
    }
  };

  const getGenderText = (gender?: string) => {
    switch (gender) {
      case 'male': return 'ذكر';
      case 'female': return 'أنثى';
      default: return 'غير محدد';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onGoBack}>
          <Text style={styles.backButtonText}>← رجوع</Text>
        </TouchableOpacity>
        <Text style={styles.title}>البروفايل الشخصي</Text>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => setIsEditing(!isEditing)}
        >
          <Text style={styles.editButtonText}>
            {isEditing ? 'إلغاء' : 'تعديل'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* معلومات المستخدم */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>المعلومات الشخصية</Text>
          
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>الاسم</Text>
              {isEditing ? (
                <TextInput
                  style={styles.editInput}
                  value={editForm.name}
                  onChangeText={(value) => setEditForm({...editForm, name: value})}
                  textAlign="right"
                />
              ) : (
                <Text style={styles.infoValue}>{user.name}</Text>
              )}
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>البريد الإلكتروني</Text>
              <Text style={styles.infoValue}>{user.email}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>رقم الهاتف</Text>
              {isEditing ? (
                <TextInput
                  style={styles.editInput}
                  value={editForm.phone}
                  onChangeText={(value) => setEditForm({...editForm, phone: value})}
                  placeholder="أدخل رقم الهاتف"
                  keyboardType="phone-pad"
                  textAlign="right"
                />
              ) : (
                <Text style={styles.infoValue}>{user.phone || 'غير محدد'}</Text>
              )}
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>تاريخ الميلاد</Text>
              {isEditing ? (
                <TextInput
                  style={styles.editInput}
                  value={editForm.dateOfBirth}
                  onChangeText={(value) => setEditForm({...editForm, dateOfBirth: value})}
                  placeholder="YYYY-MM-DD"
                  textAlign="right"
                />
              ) : (
                <Text style={styles.infoValue}>{formatDate(user.dateOfBirth || '')}</Text>
              )}
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>الجنس</Text>
              {isEditing ? (
                <View style={styles.genderButtons}>
                  <TouchableOpacity
                    style={[
                      styles.genderButton,
                      editForm.gender === 'male' && styles.genderButtonSelected
                    ]}
                    onPress={() => setEditForm({...editForm, gender: 'male'})}
                  >
                    <Text style={[
                      styles.genderButtonText,
                      editForm.gender === 'male' && styles.genderButtonTextSelected
                    ]}>
                      ذكر
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.genderButton,
                      editForm.gender === 'female' && styles.genderButtonSelected
                    ]}
                    onPress={() => setEditForm({...editForm, gender: 'female'})}
                  >
                    <Text style={[
                      styles.genderButtonText,
                      editForm.gender === 'female' && styles.genderButtonTextSelected
                    ]}>
                      أنثى
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <Text style={styles.infoValue}>{getGenderText(user.gender)}</Text>
              )}
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>تاريخ الانضمام</Text>
              <Text style={styles.infoValue}>
                {user.createdAt ? new Date(user.createdAt).toLocaleDateString('ar-SA') : 'غير محدد'}
              </Text>
            </View>
          </View>

          {isEditing && (
            <TouchableOpacity
              style={[styles.saveButton, loading && styles.saveButtonDisabled]}
              onPress={handleSaveProfile}
              disabled={loading}
            >
              <Text style={styles.saveButtonText}>
                {loading ? 'جاري الحفظ...' : 'حفظ التغييرات'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* إحصائيات التحاليل */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>إحصائيات التحاليل</Text>
          
          <View style={styles.statsGrid}>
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
        </View>

        {/* إعدادات الحساب */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>إعدادات الحساب</Text>
          
          <View style={styles.settingsCard}>
            <TouchableOpacity style={styles.settingItem} onPress={handleLogout}>
              <Text style={styles.settingLabel}>تسجيل الخروج</Text>
              <Text style={styles.settingArrow}>→</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* معلومات التطبيق */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>معلومات التطبيق</Text>
          
          <View style={styles.appInfoCard}>
            <Text style={styles.appInfoText}>
              تطبيق التحاليل الطبية v1.0.0
            </Text>
            <Text style={styles.appInfoText}>
              تطبيق لإدارة ومقارنة نتائج التحاليل الطبية
            </Text>
          </View>
        </View>
      </ScrollView>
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
  editButton: {
    marginLeft: 15,
  },
  editButtonText: {
    fontSize: 16,
    color: '#3498db',
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
    textAlign: 'right',
  },
  infoCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    textAlign: 'right',
  },
  infoValue: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'right',
    flex: 1,
    marginLeft: 10,
  },
  editInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    textAlign: 'right',
    flex: 1,
    marginLeft: 10,
  },
  genderButtons: {
    flexDirection: 'row',
    gap: 10,
    flex: 1,
    marginLeft: 10,
  },
  genderButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  genderButtonSelected: {
    backgroundColor: '#27ae60',
    borderColor: '#3498db',
  },
  genderButtonText: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  genderButtonTextSelected: {
    color: 'white',
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#27ae60',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginTop: 15,
  },
  saveButtonDisabled: {
    backgroundColor: '#bdc3c7',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    flex: 1,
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
    color: '#3498db',
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
    marginTop: 5,
  },
  settingsCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingLabel: {
    fontSize: 16,
    color: '#e74c3c',
    fontWeight: '600',
  },
  settingArrow: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  appInfoCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  appInfoText: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 5,
  },
});
