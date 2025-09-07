# دليل إعداد تطبيق التحاليل الطبية

## خطوات الإعداد السريع

### 1. تثبيت المتطلبات الأساسية

```bash
# تأكد من تثبيت Node.js (الإصدار 16 أو أحدث)
node --version

# تثبيت React Native CLI
npm install -g @react-native-community/cli

# تثبيت Android Studio (للتطوير على Android)
# تثبيت Xcode (للتطوير على iOS - macOS فقط)
```

### 2. إعداد Firebase

#### أ. إنشاء مشروع Firebase
1. اذهب إلى [Firebase Console](https://console.firebase.google.com/)
2. انقر على "إنشاء مشروع جديد"
3. أدخل اسم المشروع: `medical-lab-app`
4. فعّل Google Analytics (اختياري)
5. انقر "إنشاء مشروع"

#### ب. إضافة تطبيق Android
1. في لوحة Firebase، انقر على أيقونة Android
2. أدخل Package name: `com.medicallabapp`
3. أدخل App nickname: `Medical Lab App`
4. انقر "تسجيل التطبيق"
5. حمل ملف `google-services.json`
6. ضع الملف في: `android/app/google-services.json`

#### ج. إضافة تطبيق iOS (للمطورين على macOS)
1. في لوحة Firebase، انقر على أيقونة iOS
2. أدخل Bundle ID: `com.medicallabapp`
3. أدخل App nickname: `Medical Lab App`
4. انقر "تسجيل التطبيق"
5. حمل ملف `GoogleService-Info.plist`
6. ضع الملف في: `ios/MedicalLabApp/GoogleService-Info.plist`

#### د. تفعيل Authentication
1. في Firebase Console، اذهب إلى "Authentication"
2. انقر على "Get started"
3. في تبويب "Sign-in method"
4. فعّل "Email/Password"
5. انقر "Save"

#### ه. إعداد Firestore Database
1. في Firebase Console، اذهب إلى "Firestore Database"
2. انقر "Create database"
3. اختر "Start in test mode" (للتطوير)
4. اختر موقع قاعدة البيانات الأقرب لك
5. انقر "Done"

### 3. تحديث إعدادات Firebase

قم بتحديث ملف `firebase.config.js` بإعدادات مشروعك:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key-here",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

### 4. تثبيت المتطلبات

```bash
# في مجلد المشروع
cd MedicalLabApp

# تثبيت المكتبات
npm install

# تثبيت مكتبات iOS (للمطورين على macOS)
cd ios && pod install && cd ..
```

### 5. تشغيل التطبيق

#### على Android:
```bash
# تأكد من تشغيل Android Emulator أو توصيل جهاز
npx react-native run-android
```

#### على iOS (macOS فقط):
```bash
# تأكد من تشغيل iOS Simulator
npx react-native run-ios
```

## استكشاف الأخطاء

### مشاكل شائعة:

#### 1. خطأ "SDK location not found"
```bash
# أضف هذه السطر إلى android/local.properties
sdk.dir=/path/to/your/android/sdk
```

#### 2. خطأ "Metro bundler"
```bash
# امسح cache وأعد التشغيل
npx react-native start --reset-cache
```

#### 3. خطأ Firebase
- تأكد من وضع ملفات الإعداد في الأماكن الصحيحة
- تأكد من تحديث إعدادات Firebase
- تأكد من تفعيل Authentication و Firestore

#### 4. خطأ "Unable to resolve module"
```bash
# امسح node_modules وأعد التثبيت
rm -rf node_modules
npm install
```

## اختبار التطبيق

### 1. إنشاء حساب جديد
- افتح التطبيق
- انقر "إنشاء حساب جديد"
- أدخل البيانات المطلوبة
- انقر "إنشاء حساب"

### 2. إضافة تحليل جديد
- من الشاشة الرئيسية، انقر "إضافة تحليل جديد"
- أدخل اسم التحليل وتاريخه
- أضف النتائج (معامل، قيمة، وحدة، نطاق طبيعي)
- انقر "حفظ التحليل"

### 3. مقارنة التحاليل
- اذهب إلى شاشة "التحاليل"
- اختر تحليلين للمقارنة
- انقر "مقارنة"
- راجع النتائج

## النشر

### Android:
```bash
# إنشاء APK للتطوير
cd android
./gradlew assembleDebug

# إنشاء APK للإنتاج
./gradlew assembleRelease
```

### iOS:
1. افتح `ios/MedicalLabApp.xcworkspace` في Xcode
2. اختر "Generic iOS Device" كهدف
3. Product → Archive
4. اتبع خطوات النشر

## الدعم

إذا واجهت أي مشاكل:
1. راجع ملف README.md
2. تحقق من إعدادات Firebase
3. تأكد من تثبيت جميع المتطلبات
4. امسح cache وأعد المحاولة

---

**ملاحظة**: هذا التطبيق مخصص للتطوير والتعلم. تأكد من تحديث إعدادات الأمان قبل النشر في الإنتاج.

