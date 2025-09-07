import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import auth from '@react-native-firebase/auth';

import { AuthScreen } from '../screens/AuthScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { AddTestScreen } from '../screens/AddTestScreen';
import { TestsScreen } from '../screens/TestsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { AIAnalysisScreen } from '../screens/AIAnalysisScreen';
import { AIAssistantScreen } from '../screens/AIAssistantScreen';
import { HealthPredictionScreen } from '../screens/HealthPredictionScreen';
import { ImageAnalysisScreen } from '../screens/ImageAnalysisScreen';
import { User, LabTest } from '../types';
import { MockAuthService as AuthService } from '../services/mockAuthService';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// شاشات التطبيق الرئيسية
const MainTabs = ({ user, onLogout, onNavigateToAddTest, onNavigateToTests, onNavigateToAIAnalysis, onNavigateToAIAssistant, onNavigateToHealthPrediction, onNavigateToImageAnalysis }: { 
  user: User; 
  onLogout: () => void;
  onNavigateToAddTest: () => void;
  onNavigateToTests: () => void;
  onNavigateToAIAnalysis?: (test: LabTest) => void;
  onNavigateToAIAssistant?: () => void;
  onNavigateToHealthPrediction?: () => void;
  onNavigateToImageAnalysis?: () => void;
}) => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarActiveTintColor: '#3498db',
        tabBarInactiveTintColor: '#7f8c8d',
      }}
    >
      <Tab.Screen
        name="Home"
        options={{
          tabBarLabel: 'الرئيسية',
          tabBarIcon: ({ color }) => (
            <View style={[styles.tabIcon, { backgroundColor: color }]} />
          ),
        }}
      >
                    {() => <HomeScreen user={user} onNavigateToAddTest={onNavigateToAddTest} onNavigateToTests={onNavigateToTests} onNavigateToProfile={() => {}} onNavigateToAIAnalysis={onNavigateToAIAnalysis} onNavigateToAIAssistant={onNavigateToAIAssistant} onNavigateToHealthPrediction={onNavigateToHealthPrediction} onNavigateToImageAnalysis={onNavigateToImageAnalysis} />}
      </Tab.Screen>
      
      <Tab.Screen
        name="Tests"
        options={{
          tabBarLabel: 'التحاليل',
          tabBarIcon: ({ color }) => (
            <View style={[styles.tabIcon, { backgroundColor: color }]} />
          ),
        }}
      >
        {() => <TestsScreen user={user} onGoBack={() => {}} />}
      </Tab.Screen>
      
      <Tab.Screen
        name="Profile"
        options={{
          tabBarLabel: 'البروفايل',
          tabBarIcon: ({ color }) => (
            <View style={[styles.tabIcon, { backgroundColor: color }]} />
          ),
        }}
      >
        {() => <ProfileScreen user={user} onLogout={onLogout} onGoBack={() => {}} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

// شاشة إضافة التحليل
const AddTestStack = ({ user, onGoBack }: { user: User; onGoBack: () => void }) => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="AddTest"
        options={{
          headerShown: false,
        }}
      >
        {() => <AddTestScreen user={user} onTestAdded={onGoBack} onGoBack={onGoBack} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

export const AppNavigator: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentScreen, setCurrentScreen] = useState<'auth' | 'main' | 'addTest' | 'tests' | 'aiAnalysis' | 'aiAssistant' | 'healthPrediction' | 'imageAnalysis'>('auth');
  const [selectedTest, setSelectedTest] = useState<LabTest | null>(null);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // محاولة الحصول على بيانات المستخدم من Firestore
          const userData = await AuthService.getCurrentUser();
          if (userData) {
            setUser(userData);
            setCurrentScreen('main');
          } else {
            // إذا لم تكن البيانات موجودة، إنشاء مستخدم جديد
            const newUser: User = {
              id: firebaseUser.uid,
              email: firebaseUser.email || '',
              name: firebaseUser.displayName || 'مستخدم جديد',
              createdAt: new Date(),
            };
            setUser(newUser);
            setCurrentScreen('main');
          }
        } catch (error) {
          console.error('خطأ في تحميل بيانات المستخدم:', error);
          setCurrentScreen('auth');
        }
      } else {
        setUser(null);
        setCurrentScreen('auth');
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const handleAuthSuccess = (authenticatedUser: User) => {
    setUser(authenticatedUser);
    setCurrentScreen('main');
  };

  const handleLogout = async () => {
    try {
      await AuthService.signOut();
      setUser(null);
      setCurrentScreen('auth');
    } catch (error) {
      console.error('خطأ في تسجيل الخروج:', error);
    }
  };

  const navigateToAddTest = () => {
    setCurrentScreen('addTest');
  };

  const navigateToTests = () => {
    setCurrentScreen('tests');
  };

  const navigateToProfile = () => {
    setCurrentScreen('main');
  };

  const navigateToAIAnalysis = (test: LabTest) => {
    setSelectedTest(test);
    setCurrentScreen('aiAnalysis');
  };

  const navigateToAIAssistant = () => {
    setCurrentScreen('aiAssistant');
  };

  const navigateToHealthPrediction = () => {
    setCurrentScreen('healthPrediction');
  };

  const navigateToImageAnalysis = () => {
    setCurrentScreen('imageAnalysis');
  };

  const goBackToMain = () => {
    setCurrentScreen('main');
    setSelectedTest(null);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>جاري التحميل...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      {currentScreen === 'auth' && (
        <AuthScreen onAuthSuccess={handleAuthSuccess} />
      )}
      
      {currentScreen === 'main' && user && (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="MainTabs">
            {() => (
              <MainTabs 
                user={user} 
                onLogout={handleLogout}
                onNavigateToAddTest={navigateToAddTest}
                onNavigateToTests={navigateToTests}
                onNavigateToAIAnalysis={navigateToAIAnalysis}
                onNavigateToAIAssistant={navigateToAIAssistant}
                onNavigateToHealthPrediction={navigateToHealthPrediction}
                onNavigateToImageAnalysis={navigateToImageAnalysis}
              />
            )}
          </Stack.Screen>
        </Stack.Navigator>
      )}
      
      {currentScreen === 'addTest' && user && (
        <AddTestStack user={user} onGoBack={goBackToMain} />
      )}
      
      {currentScreen === 'tests' && user && (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="TestsScreen">
            {() => <TestsScreen user={user} onGoBack={goBackToMain} />}
          </Stack.Screen>
        </Stack.Navigator>
      )}

      {currentScreen === 'aiAnalysis' && user && selectedTest && (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="AIAnalysisScreen">
            {() => <AIAnalysisScreen user={user} test={selectedTest} onGoBack={goBackToMain} />}
          </Stack.Screen>
        </Stack.Navigator>
      )}

      {currentScreen === 'aiAssistant' && user && (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="AIAssistantScreen">
            {() => <AIAssistantScreen user={user} userTests={[]} onGoBack={goBackToMain} />}
          </Stack.Screen>
        </Stack.Navigator>
      )}

      {currentScreen === 'healthPrediction' && user && (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="HealthPredictionScreen">
            {() => <HealthPredictionScreen user={user} userTests={[]} onGoBack={goBackToMain} />}
          </Stack.Screen>
        </Stack.Navigator>
      )}

      {currentScreen === 'imageAnalysis' && user && (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="ImageAnalysisScreen">
            {() => <ImageAnalysisScreen user={user} onGoBack={goBackToMain} />}
          </Stack.Screen>
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    fontSize: 18,
    color: '#7f8c8d',
  },
  tabIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
});
