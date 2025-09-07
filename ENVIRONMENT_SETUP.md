# دليل إعداد بيئة التطوير - Windows

## المشاكل المكتشفة:
- ❌ Android SDK غير مثبت
- ❌ متغيرات البيئة غير محددة
- ❌ لا يوجد محاكي Android

## الحلول:

### 1. إعداد Android Studio و SDK

#### أ. افتح Android Studio:
```bash
# تم تشغيل Android Studio بالفعل
# أو شغل: setup-env.bat
```

#### ب. في Android Studio:
1. **Welcome Screen** → **More Actions** → **SDK Manager**
2. في تبويب **SDK Platforms**:
   - ✅ Android 14.0 (API 34)
   - ✅ Android 13.0 (API 33)
   - ✅ Android 12.0 (API 32)
3. في تبويب **SDK Tools**:
   - ✅ Android SDK Build-Tools
   - ✅ Android SDK Platform-Tools
   - ✅ Android SDK Tools
   - ✅ Android Emulator
   - ✅ Intel x86 Emulator Accelerator (HAXM installer)
4. انقر **Apply** وانتظر التثبيت

### 2. إنشاء محاكي Android (AVD)

#### أ. في Android Studio:
1. **Welcome Screen** → **More Actions** → **AVD Manager**
2. انقر **Create Virtual Device**
3. اختر **Phone** → **Pixel 4** → **Next**
4. اختر **API 34** → **Next**
5. اختر **Advanced Settings**:
   - RAM: 4 GB
   - Internal Storage: 8 GB
6. انقر **Finish**

#### ب. تشغيل المحاكي:
1. في AVD Manager، انقر ▶️ بجانب المحاكي
2. انتظر حتى يفتح المحاكي

### 3. إعداد متغيرات البيئة

#### أ. إعداد دائم (مستحسن):
1. اضغط **Win + R** → اكتب `sysdm.cpl` → Enter
2. **Advanced** → **Environment Variables**
3. في **System Variables**:
   - انقر **New**:
     - Variable name: `ANDROID_HOME`
     - Variable value: `C:\Users\%USERNAME%\AppData\Local\Android\Sdk`
   - انقر **New**:
     - Variable name: `ANDROID_SDK_ROOT`
     - Variable value: `C:\Users\%USERNAME%\AppData\Local\Android\Sdk`
4. عدّل **Path**:
   - انقر **Edit** → **New** → أضف:
     - `%ANDROID_HOME%\platform-tools`
     - `%ANDROID_HOME%\tools`
     - `%ANDROID_HOME%\tools\bin`
     - `%ANDROID_HOME%\emulator`

#### ب. إعداد مؤقت (للهذه الجلسة):
```bash
# شغل هذا الملف
setup-env.bat
```

### 4. التحقق من الإعداد

#### أ. أعد تشغيل Command Prompt/PowerShell

#### ب. تحقق من الإعداد:
```bash
# تحقق من ADB
adb version

# تحقق من المحاكي
emulator -list-avds

# تحقق من React Native
npx react-native doctor
```

### 5. تشغيل التطبيق

```bash
# تأكد من تشغيل المحاكي أولاً
# ثم شغل:
npx react-native run-android
```

## استكشاف الأخطاء:

### خطأ "adb not found":
- تأكد من إضافة `%ANDROID_HOME%\platform-tools` إلى PATH
- أعد تشغيل Terminal

### خطأ "No emulators found":
- أنشئ AVD في Android Studio
- شغل المحاكي قبل تشغيل التطبيق

### خطأ "Could not reserve enough space":
- قلل ذاكرة Gradle في `android/gradle.properties`:
  ```
  org.gradle.jvmargs=-Xmx2048m -XX:MaxMetaspaceSize=512m
  ```

### خطأ "SDK location not found":
- أضف إلى `android/local.properties`:
  ```
  sdk.dir=C:\\Users\\%USERNAME%\\AppData\\Local\\Android\\Sdk
  ```

## نصائح:

1. **استخدم SSD** لتحسين الأداء
2. **فعل Virtualization** في BIOS
3. **أغلق برامج أخرى** أثناء البناء
4. **استخدم محاكي x86** بدلاً من ARM

---

**ملاحظة**: قد تستغرق العملية 30-60 دقيقة حسب سرعة الإنترنت والجهاز.

