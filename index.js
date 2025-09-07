/**
 * تطبيق اطمئنان
 * نقطة دخول التطبيق
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

// تسجيل التطبيق
AppRegistry.registerComponent(appName, () => App);
