# 🏗️ هيكل المشروع - تطبيق "اطمئنان"

## 📁 نظرة عامة على المجلدات

```
MedicalLabApp/
├── 📚 الوثائق
├── 📱 الكود المصدري
├── 🤖 Android
├── 🍎 iOS
├── ⚙️ الإعدادات
└── 📦 التبعيات
```

---

## 📚 **الوثائق (Documentation)**

| الملف | الوصف | الحجم |
|-------|--------|-------|
| `README.md` | الملف الرئيسي للمشروع | ~5 صفحات |
| `DOCUMENTATION_README.md` | دليل المطور الشامل | ~5 صفحات |
| `DOCUMENTATION_INDEX.md` | فهرس الوثائق | ~3 صفحات |
| `PROJECT_STRUCTURE.md` | هيكل المشروع (هذا الملف) | ~3 صفحات |
| `CROSS_PLATFORM_GUIDE.md` | دليل التشغيل Cross Platform | ~40 صفحة |
| `README_CROSS_PLATFORM.md` | دليل المميزات | ~25 صفحة |
| `DATA_MODELS_DOCUMENTATION.md` | وثائق نماذج البيانات | ~50 صفحة |
| `DATA_STRUCTURE_DIAGRAMS.md` | مخططات هيكل البيانات | ~30 صفحة |
| `DATA_EXAMPLES.json` | أمثلة البيانات | ~20 صفحة |

**إجمالي الوثائق:** ~185 صفحة

---

## 📱 **الكود المصدري (Source Code)**

### **🎯 الملفات الرئيسية**
```
├── App.tsx                    # الملف الرئيسي للتطبيق
├── index.js                   # نقطة دخول React Native
├── firebase.config.js         # إعدادات Firebase
├── package.json               # تبعيات المشروع
├── tsconfig.json              # إعدادات TypeScript
├── babel.config.js            # إعدادات Babel
├── metro.config.js            # إعدادات Metro
└── jest.config.js             # إعدادات الاختبارات
```

### **📂 مجلد src/**
```
src/
├── 🧩 components/             # المكونات القابلة لإعادة الاستخدام
│   ├── ImagePicker.tsx        # مكون اختيار الصور
│   ├── Logo.tsx               # مكون اللوجو
│   └── TestTypeSelector.tsx   # مكون اختيار نوع التحليل
├── 🧬 data/                   # البيانات الثابتة
│   └── labTests.ts            # قائمة أنواع التحاليل (90+ نوع)
├── 🧭 navigation/             # نظام التنقل
│   └── AppNavigator.tsx       # منظم التنقل الرئيسي
├── 📱 screens/                # شاشات التطبيق
│   ├── AuthScreen.tsx         # شاشة تسجيل الدخول
│   ├── HomeScreen.tsx         # الشاشة الرئيسية
│   ├── AddTestScreen.tsx      # إضافة تحليل جديد
│   ├── TestsScreen.tsx        # عرض التحاليل
│   ├── ProfileScreen.tsx      # الملف الشخصي
│   ├── AIAnalysisScreen.tsx   # التحليل الذكي
│   ├── AIAssistantScreen.tsx  # المساعد الذكي
│   ├── HealthPredictionScreen.tsx # توقع المخاطر
│   └── ImageAnalysisScreen.tsx    # تحليل الصور
├── 🔧 services/               # الخدمات
│   ├── authService.ts         # خدمة المصادقة
│   ├── labTestService.ts      # خدمة التحاليل
│   ├── aiService.ts           # خدمة الذكاء الاصطناعي
│   ├── mockAuthService.ts     # خدمة مصادقة وهمية
│   └── mockLabTestService.ts  # خدمة تحاليل وهمية
└── 📋 types/                  # تعريفات TypeScript
    └── index.ts               # جميع النماذج (10 نماذج)
```

---

## 🤖 **Android**

### **📂 مجلد android/**
```
android/
├── 📱 app/                    # تطبيق Android
│   ├── build.gradle           # إعدادات البناء
│   ├── google-services.json   # إعدادات Firebase
│   ├── proguard-rules.pro     # قواعد ProGuard
│   └── src/
│       ├── main/
│       │   ├── AndroidManifest.xml    # بيان التطبيق
│       │   ├── java/                  # الكود Java/Kotlin
│       │   └── res/                   # الموارد
│       │       ├── values/            # القيم الافتراضية
│       │       └── values-ar/         # القيم العربية
│       └── debug/
│           └── AndroidManifest.xml    # بيان التطبيق للتطوير
├── 🔧 build.gradle            # إعدادات المشروع
├── ⚙️ gradle.properties       # خصائص Gradle
├── 📋 settings.gradle         # إعدادات Gradle
└── 🛠️ gradlew                 # Gradle Wrapper
```

---

## 🍎 **iOS**

### **📂 مجلد ios/**
```
ios/
├── 📱 MedicalLabApp/          # تطبيق iOS
│   ├── AppDelegate.swift      # مندوب التطبيق
│   ├── GoogleService-Info.plist # إعدادات Firebase
│   ├── Info.plist             # معلومات التطبيق
│   ├── LaunchScreen.storyboard # شاشة البداية
│   ├── PrivacyInfo.xcprivacy  # معلومات الخصوصية
│   └── Images.xcassets/       # صور التطبيق
│       ├── AppIcon.appiconset/ # أيقونات التطبيق
│       └── Contents.json      # محتويات الصور
├── 🏗️ MedicalLabApp.xcodeproj/ # مشروع Xcode
│   ├── project.pbxproj        # ملف المشروع
│   └── xcshareddata/          # البيانات المشتركة
└── 📦 Podfile                 # إعدادات CocoaPods
```

---

## ⚙️ **الإعدادات والملفات المساعدة**

### **📋 ملفات الإعداد**
```
├── app.json                   # معلومات التطبيق
├── .gitignore                 # ملفات Git المهملة
├── LICENSE                    # رخصة المشروع
├── Gemfile                    # إعدادات Ruby (iOS)
├── setup-env.bat             # إعداد البيئة (Windows)
└── __tests__/                 # الاختبارات
    └── App.test.tsx          # اختبار التطبيق
```

### **📚 ملفات الدعم**
```
├── ENVIRONMENT_SETUP.md       # إعداد البيئة
├── SETUP.md                   # دليل الإعداد
├── QUICK_START.md             # البدء السريع
└── package-lock.json          # قفل التبعيات
```

---

## 📊 **إحصائيات المشروع**

### **📁 عدد الملفات**
- **الوثائق:** 9 ملفات
- **الكود المصدري:** 20+ ملف
- **Android:** 15+ ملف
- **iOS:** 10+ ملف
- **الإعدادات:** 8 ملفات
- **إجمالي:** 60+ ملف

### **📄 عدد الأسطر**
- **TypeScript/JavaScript:** ~5000 سطر
- **الوثائق:** ~2000 سطر
- **الإعدادات:** ~500 سطر
- **إجمالي:** ~7500 سطر

### **🎯 المكونات**
- **الشاشات:** 9 شاشات
- **المكونات:** 3 مكونات
- **الخدمات:** 5 خدمات
- **النماذج:** 10 نماذج
- **أنواع التحاليل:** 90+ نوع

---

## 🔧 **أدوات التطوير**

### **📦 التبعيات الرئيسية**
```json
{
  "react": "19.1.0",
  "react-native": "0.81.1",
  "@react-navigation/native": "^7.1.17",
  "@react-navigation/stack": "^7.4.8",
  "@react-navigation/bottom-tabs": "^7.4.7",
  "@react-native-firebase/app": "^23.3.0",
  "@react-native-firebase/auth": "^23.3.0",
  "@react-native-firebase/firestore": "^23.3.0",
  "react-native-image-picker": "^8.2.1",
  "typescript": "^5.8.3"
}
```

### **🛠️ أدوات البناء**
- **Metro:** حزم JavaScript
- **Gradle:** بناء Android
- **Xcode:** بناء iOS
- **CocoaPods:** إدارة تبعيات iOS

---

## 🎯 **هيكل البيانات**

### **📊 النماذج الأساسية**
```
User (المستخدم)
├── id: string
├── email: string
├── name: string
├── phone?: string
├── dateOfBirth?: string
├── gender?: 'male' | 'female'
└── createdAt: Date

LabTest (التحليل الطبي)
├── id: string
├── userId: string
├── testName: string
├── testDate: Date
├── results: LabResult[]
├── notes?: string
├── labName?: string
├── doctorName?: string
└── imageUri?: string

LabResult (نتيجة التحليل)
├── parameter: string
├── value: string | number
├── unit: string
├── normalRange: string
└── status: 'normal' | 'high' | 'low' | 'critical'
```

### **🤖 نماذج الذكاء الاصطناعي**
```
AIAnalysis (التحليل الذكي)
├── overallHealth: 'excellent' | 'good' | 'fair' | 'poor'
├── riskFactors: string[]
├── recommendations: string[]
├── urgentAlerts: string[]
├── trendAnalysis: string
└── confidence: number

HealthPrediction (توقع المخاطر)
├── diabetesRisk: number
├── heartDiseaseRisk: number
├── kidneyDiseaseRisk: number
├── liverDiseaseRisk: number
├── recommendations: string[]
└── riskLevel: 'low' | 'medium' | 'high'
```

---

## 🚀 **سكريبتات التشغيل**

### **📱 Android**
```bash
npm run android              # تشغيل على Android
npm run clean:android        # تنظيف Android
```

### **🍎 iOS**
```bash
npm run ios                  # تشغيل على iOS
npm run ios:simulator        # تشغيل على محاكي محدد
npm run ios:device           # تشغيل على جهاز حقيقي
npm run pod:install          # تثبيت CocoaPods
npm run clean:ios            # تنظيف iOS
```

### **🔧 عام**
```bash
npm install                  # تثبيت التبعيات
npm run clean                # تنظيف كامل
npm run start                # تشغيل Metro
npm run test                 # تشغيل الاختبارات
```

---

## 🎉 **الخلاصة**

هيكل المشروع منظم ومتسق:

- **📚 وثائق شاملة** - 185+ صفحة
- **📱 كود منظم** - 20+ ملف مصدري
- **🤖 دعم Android** - كامل ومختبر
- **🍎 دعم iOS** - جاهز للتشغيل
- **⚙️ إعدادات متقدمة** - لجميع البيئات
- **🔧 أدوات تطوير** - حديثة ومتطورة

**المشروع جاهز للتطوير والنشر على كلا النظامين!** 🎉💚

---

**تم تنظيم هذا الهيكل بواسطة فريق اطمئنان** 🏥💚
