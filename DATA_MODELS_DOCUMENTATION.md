# 📊 وثائق نماذج البيانات - تطبيق "اطمئنان"

## 📋 نظرة عامة

تطبيق "اطمئنان" يستخدم نماذج بيانات متطورة لإدارة التحاليل الطبية والذكاء الاصطناعي. هذه الوثائق توضح جميع النماذج المستخدمة في التطبيق.

---

## 🏗️ هيكل النماذج الأساسية

### 1. **User Interface** - نموذج المستخدم

```typescript
interface User {
  id: string;                    // معرف فريد للمستخدم
  email: string;                 // البريد الإلكتروني
  name: string;                  // الاسم الكامل
  phone?: string;                // رقم الهاتف (اختياري)
  dateOfBirth?: string;          // تاريخ الميلاد (اختياري)
  gender?: 'male' | 'female';    // الجنس (اختياري)
  createdAt: Date;               // تاريخ إنشاء الحساب
}
```

#### **الخصائص:**
- **id**: معرف فريد يتم إنشاؤه تلقائياً
- **email**: البريد الإلكتروني (مطلوب للمصادقة)
- **name**: الاسم الكامل للمستخدم
- **phone**: رقم الهاتف المحمول (مضاف حديثاً)
- **dateOfBirth**: تاريخ الميلاد لتحديد العمر
- **gender**: الجنس للمرجعية الطبية
- **createdAt**: تاريخ إنشاء الحساب

---

### 2. **LabTest Interface** - نموذج التحليل الطبي

```typescript
interface LabTest {
  id: string;                    // معرف فريد للتحليل
  userId: string;                // معرف المستخدم
  testName: string;              // اسم التحليل
  testDate: Date;                // تاريخ إجراء التحليل
  results: LabResult[];          // نتائج التحليل
  notes?: string;                // ملاحظات إضافية
  labName?: string;              // اسم المختبر
  doctorName?: string;           // اسم الطبيب
  imageUri?: string;             // رابط صورة التحليل
}
```

#### **الخصائص:**
- **id**: معرف فريد للتحليل
- **userId**: ربط التحليل بالمستخدم
- **testName**: اسم نوع التحليل
- **testDate**: تاريخ إجراء التحليل
- **results**: مصفوفة نتائج التحليل
- **notes**: ملاحظات طبية إضافية
- **labName**: اسم المختبر الذي أجرى التحليل
- **doctorName**: اسم الطبيب المشرف
- **imageUri**: رابط صورة التحليل (مضاف حديثاً)

---

### 3. **LabResult Interface** - نموذج نتيجة التحليل

```typescript
interface LabResult {
  parameter: string;             // اسم المعامل
  value: string | number;        // القيمة المقيسة
  unit: string;                  // الوحدة
  normalRange: string;           // المعدل الطبيعي
  status: 'normal' | 'high' | 'low' | 'critical'; // حالة النتيجة
}
```

#### **الخصائص:**
- **parameter**: اسم المعامل (مثل: السكر، الكوليسترول)
- **value**: القيمة المقيسة (رقم أو نص)
- **unit**: الوحدة (مثل: mg/dL, ng/mL)
- **normalRange**: المعدل الطبيعي (مثل: 70-100)
- **status**: حالة النتيجة مقارنة بالمعدل الطبيعي

#### **حالات النتائج:**
- **normal**: طبيعي
- **high**: مرتفع
- **low**: منخفض
- **critical**: حرج (يحتاج تدخل فوري)

---

### 4. **ComparisonData Interface** - نموذج مقارنة التحاليل

```typescript
interface ComparisonData {
  test1: LabTest;                // التحليل الأول
  test2: LabTest;                // التحليل الثاني
  differences: ParameterDifference[]; // الاختلافات
}
```

#### **الخصائص:**
- **test1**: التحليل الأول للمقارنة
- **test2**: التحليل الثاني للمقارنة
- **differences**: قائمة الاختلافات بين التحليلين

---

### 5. **ParameterDifference Interface** - نموذج اختلاف المعامل

```typescript
interface ParameterDifference {
  parameter: string;             // اسم المعامل
  value1: string | number;       // القيمة في التحليل الأول
  value2: string | number;       // القيمة في التحليل الثاني
  change: 'increased' | 'decreased' | 'same'; // نوع التغيير
  percentageChange?: number;     // نسبة التغيير
}
```

#### **الخصائص:**
- **parameter**: اسم المعامل
- **value1**: القيمة في التحليل الأول
- **value2**: القيمة في التحليل الثاني
- **change**: نوع التغيير
- **percentageChange**: نسبة التغيير المئوية

---

## 🧬 نماذج أنواع التحاليل

### **LabTestType Interface** - نموذج نوع التحليل

```typescript
interface LabTestType {
  id: string;                    // معرف فريد
  arabicName: string;            // الاسم العربي
  englishName: string;           // الاسم الإنجليزي
  abbreviation: string;          // الاختصار
  category: string;              // الفئة
}
```

#### **الخصائص:**
- **id**: معرف فريد لنوع التحليل
- **arabicName**: الاسم باللغة العربية
- **englishName**: الاسم باللغة الإنجليزية
- **abbreviation**: الاختصار الطبي
- **category**: فئة التحليل

---

## 📊 فئات التحاليل المتاحة

### **1. تحاليل الدم الأساسية**
- صورة دم كاملة (CBC)
- الهيموجلوبين (Hb)
- الهيماتوكريت (Hct)
- عدد كريات الدم البيضاء (WBC)
- عدد كريات الدم الحمراء (RBC)
- عدد الصفائح الدموية (PLT)

### **2. الكيمياء الحيوية**
- السكر في الدم (GLU)
- السكر التراكمي (HbA1c)
- الكوليسترول الكلي (TC)
- الكوليسترول الجيد (HDL)
- الكوليسترول الضار (LDL)
- الدهون الثلاثية (TG)

### **3. وظائف الكبد**
- إنزيم الكبد ALT
- إنزيم الكبد AST
- البيليروبين (BIL)
- الألبومين (ALB)

### **4. وظائف الكلى**
- الكرياتينين (CREA)
- اليوريا (BUN)
- حمض اليوريك (UA)

### **5. الغدة الدرقية**
- هرمون الغدة الدرقية (TSH)
- هرمون T3
- هرمون T4

### **6. الفيتامينات**
- فيتامين د (Vit D)
- فيتامين ب12 (Vit B12)
- حمض الفوليك (FOL)

### **7. الهرمونات (50+ هرمون)**

#### **الهرمونات الجنسية:**
- التستوستيرون (TESTO)
- الإستروجين (E2)
- البروجسترون (PROG)
- التستوستيرون الحر (Free T)

#### **هرمونات الغدة النخامية:**
- هرمون النمو (GH)
- البرولاكتين (PRL)
- الهرمون المنبه للجريب (FSH)
- هرمون اللوتين (LH)

#### **هرمونات الغدة الكظرية:**
- الكورتيزول (CORT)
- الألدوستيرون (ALD)
- الرينين (REN)

#### **هرمونات البنكرياس:**
- الأنسولين (INS)
- الببتيد C (C-PEP)

#### **هرمونات النمو:**
- عامل النمو الشبيه بالأنسولين (IGF-1)
- الموجه لقشر الكظر (ACTH)

#### **هرمونات أخرى:**
- الميلاتونين (MEL)
- اللبتين (LEP)
- الجريلين (GHR)
- الأوكسيتوسين (OXT)
- الفازوبريسين (AVP)

### **8. تحاليل أخرى**
- الفيريتين (FERR)
- الحديد (Fe)
- الكالسيوم (Ca)
- الفوسفور (P)
- المغنيسيوم (Mg)
- الصوديوم (Na)
- البوتاسيوم (K)
- الكلوريد (Cl)

---

## 🤖 نماذج الذكاء الاصطناعي

### **1. AIAnalysis Interface** - نموذج التحليل الذكي

```typescript
interface AIAnalysis {
  overallHealth: 'excellent' | 'good' | 'fair' | 'poor';
  riskFactors: string[];
  recommendations: string[];
  urgentAlerts: string[];
  trendAnalysis: string;
  confidence: number;
}
```

#### **الخصائص:**
- **overallHealth**: الحالة الصحية العامة
- **riskFactors**: عوامل الخطر المكتشفة
- **recommendations**: التوصيات الطبية
- **urgentAlerts**: تنبيهات عاجلة
- **trendAnalysis**: تحليل الاتجاهات
- **confidence**: مستوى الثقة في التحليل

### **2. HealthPrediction Interface** - نموذج توقع المخاطر

```typescript
interface HealthPrediction {
  diabetesRisk: number;          // خطر السكري
  heartDiseaseRisk: number;      // خطر أمراض القلب
  kidneyDiseaseRisk: number;     // خطر أمراض الكلى
  liverDiseaseRisk: number;      // خطر أمراض الكبد
  recommendations: string[];     // التوصيات
  riskLevel: 'low' | 'medium' | 'high'; // مستوى الخطر
}
```

### **3. ImageAnalysis Interface** - نموذج تحليل الصور

```typescript
interface ImageAnalysis {
  detectedText: string;          // النص المستخرج
  extractedValues: LabResult[];  // القيم المستخرجة
  confidence: number;            // مستوى الثقة
  suggestions: string[];         // الاقتراحات
}
```

### **4. ChatMessage Interface** - نموذج رسائل الدردشة

```typescript
interface ChatMessage {
  id: string;                    // معرف الرسالة
  text: string;                  // نص الرسالة
  isUser: boolean;               // هل هي من المستخدم؟
  timestamp: Date;               // وقت الرسالة
}
```

---

## 🔧 دوال مساعدة

### **getTestsByCategory()**
```typescript
export const getTestsByCategory = () => {
  const categories: { [key: string]: LabTestType[] } = {};
  LAB_TESTS.forEach(test => {
    if (!categories[test.category]) {
      categories[test.category] = [];
    }
    categories[test.category].push(test);
  });
  return categories;
};
```

### **searchTests()**
```typescript
export const searchTests = (query: string) => {
  const lowerQuery = query.toLowerCase();
  return LAB_TESTS.filter(test => 
    test.arabicName.toLowerCase().includes(lowerQuery) ||
    test.englishName.toLowerCase().includes(lowerQuery) ||
    test.abbreviation.toLowerCase().includes(lowerQuery)
  );
};
```

---

## 📈 إحصائيات النماذج

### **عدد أنواع التحاليل:**
- **إجمالي:** 90+ نوع تحليل
- **الهرمونات:** 50+ هرمون
- **تحاليل الدم:** 6 أنواع
- **الكيمياء الحيوية:** 6 أنواع
- **وظائف الكبد:** 4 أنواع
- **وظائف الكلى:** 3 أنواع
- **الغدة الدرقية:** 3 أنواع
- **الفيتامينات:** 3 أنواع
- **تحاليل أخرى:** 8 أنواع

### **نماذج البيانات:**
- **نماذج أساسية:** 5 نماذج
- **نماذج AI:** 4 نماذج
- **نماذج التحاليل:** 1 نموذج رئيسي
- **إجمالي:** 10 نماذج

---

## 🎯 استخدام النماذج في التطبيق

### **1. إدارة المستخدمين:**
```typescript
// إنشاء مستخدم جديد
const newUser: User = {
  id: generateId(),
  email: "user@example.com",
  name: "أحمد محمد",
  phone: "+201234567890",
  dateOfBirth: "1990-01-01",
  gender: "male",
  createdAt: new Date()
};
```

### **2. إضافة تحليل جديد:**
```typescript
// إضافة تحليل جديد
const newTest: LabTest = {
  id: generateId(),
  userId: user.id,
  testName: "صورة دم كاملة",
  testDate: new Date(),
  results: [
    {
      parameter: "الهيموجلوبين",
      value: 14.5,
      unit: "g/dL",
      normalRange: "12-16",
      status: "normal"
    }
  ],
  notes: "تحليل روتيني",
  labName: "مختبر الصحة",
  doctorName: "د. أحمد علي",
  imageUri: "path/to/image.jpg"
};
```

### **3. تحليل ذكي:**
```typescript
// تحليل النتائج بالذكاء الاصطناعي
const analysis = await AIService.analyzeLabResults(test.results);
console.log(analysis.overallHealth); // 'good'
console.log(analysis.recommendations); // ['تجنب السكريات']
```

---

## 🔒 أمان البيانات

### **حماية البيانات:**
- **تشفير:** جميع البيانات الحساسة مشفرة
- **مصادقة:** نظام مصادقة Firebase
- **صلاحيات:** تحكم في الوصول للبيانات
- **نسخ احتياطية:** نسخ احتياطية تلقائية

### **الخصوصية:**
- **بيانات محلية:** Mock services للتطوير
- **عدم مشاركة:** البيانات لا تُشارك مع أطراف ثالثة
- **حذف البيانات:** إمكانية حذف البيانات الشخصية

---

## 📱 التوافق

### **أنظمة التشغيل:**
- ✅ **Android** - دعم كامل
- ✅ **iOS** - دعم كامل
- ✅ **React Native** - إطار العمل الأساسي

### **قواعد البيانات:**
- **Firebase Firestore** - للإنتاج
- **Mock Services** - للتطوير المحلي

---

## 🎉 الخلاصة

تطبيق "اطمئنان" يستخدم نماذج بيانات متطورة وشاملة تدعم:

- **90+ نوع تحليل** طبي
- **50+ هرمون** مختلف
- **4 مميزات ذكاء اصطناعي**
- **نظام مقارنة متقدم**
- **إدارة صور التحاليل**
- **تحليل الاتجاهات**
- **توقع المخاطر الصحية**

جميع النماذج مصممة لتكون **مرنة** و **قابلة للتوسع** و **آمنة** لضمان أفضل تجربة للمستخدمين.

---

**تم تطوير هذه النماذج بواسطة فريق اطمئنان** 💚
