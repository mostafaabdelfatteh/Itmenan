/**
 * تطبيق اطمئنان
 * تطبيق لإدارة ومقارنة نتائج التحاليل الطبية
 */

import React from 'react';
import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
        backgroundColor="#3498db"
      />
      <AppNavigator />
    </SafeAreaProvider>
  );
}

export default App;
