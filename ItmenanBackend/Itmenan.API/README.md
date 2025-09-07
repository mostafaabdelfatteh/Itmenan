# 🏥 Itmenan API - Backend for Medical Lab App

## 📱 نظرة عامة

Itmenan API هو backend متكامل لتطبيق "اطمئنان" - تطبيق إدارة التحاليل الطبية مع الذكاء الاصطناعي. يوفر API RESTful مع دعم كامل لجميع مميزات التطبيق.

## 🎯 المميزات الرئيسية

### ✅ **إدارة المستخدمين**
- تسجيل الدخول وإنشاء الحسابات
- إدارة الملفات الشخصية
- نظام مصادقة JWT آمن

### ✅ **إدارة التحاليل الطبية**
- إضافة وتحديث وحذف التحاليل
- مقارنة النتائج بين التحاليل
- 90+ نوع تحليل طبي
- 50+ هرمون مختلف

### ✅ **الذكاء الاصطناعي**
- تحليل ذكي للنتائج
- توقع المخاطر الصحية
- تحليل الصور الطبية
- مساعد ذكي للدردشة

### ✅ **الأمان والموثوقية**
- تشفير كلمات المرور
- مصادقة JWT
- معالجة الأخطاء الشاملة
- تسجيل العمليات

## 🚀 التقنيات المستخدمة

- **.NET 8.0** - إطار العمل الأساسي
- **Entity Framework Core** - ORM لقاعدة البيانات
- **SQL Server** - قاعدة البيانات
- **JWT Authentication** - نظام المصادقة
- **AutoMapper** - تحويل البيانات
- **Serilog** - تسجيل العمليات
- **Swagger** - وثائق API

## 📋 متطلبات التشغيل

- **.NET 8.0 SDK**
- **SQL Server** أو **SQL Server LocalDB**
- **Visual Studio 2022** أو **VS Code**

## 🔧 الإعداد والتشغيل

### **1. تثبيت المتطلبات**
```bash
# تثبيت .NET 8.0 SDK
# تحميل من: https://dotnet.microsoft.com/download/dotnet/8.0
```

### **2. استنساخ المشروع**
```bash
git clone https://github.com/mostafaabdelfatteh/Itmenan.git
cd Itmenan/ItmenanBackend/Itmenan.API
```

### **3. تثبيت التبعيات**
```bash
dotnet restore
```

### **4. إعداد قاعدة البيانات**
```bash
# إنشاء قاعدة البيانات
dotnet ef database update
```

### **5. تشغيل التطبيق**
```bash
dotnet run
```

### **6. الوصول للـ API**
- **Swagger UI:** https://localhost:5001/swagger
- **API Base URL:** https://localhost:5001/api

## 📊 نماذج البيانات

### **User (المستخدم)**
```csharp
public class User
{
    public string Id { get; set; }
    public string Email { get; set; }
    public string Name { get; set; }
    public string? Phone { get; set; }
    public string? DateOfBirth { get; set; }
    public string? Gender { get; set; }
    public DateTime CreatedAt { get; set; }
    public string PasswordHash { get; set; }
    public string? ProfileImageUrl { get; set; }
}
```

### **LabTest (التحليل الطبي)**
```csharp
public class LabTest
{
    public string Id { get; set; }
    public string UserId { get; set; }
    public string TestName { get; set; }
    public DateTime TestDate { get; set; }
    public string? Notes { get; set; }
    public string? LabName { get; set; }
    public string? DoctorName { get; set; }
    public string? ImageUrl { get; set; }
    public DateTime CreatedAt { get; set; }
    public List<LabResult> Results { get; set; }
}
```

### **LabResult (نتيجة التحليل)**
```csharp
public class LabResult
{
    public string Id { get; set; }
    public string LabTestId { get; set; }
    public string Parameter { get; set; }
    public string Value { get; set; }
    public string Unit { get; set; }
    public string NormalRange { get; set; }
    public string Status { get; set; } // normal, high, low, critical
    public DateTime CreatedAt { get; set; }
}
```

## 🔗 API Endpoints

### **🔐 Authentication**
```
POST /api/auth/register     - تسجيل مستخدم جديد
POST /api/auth/login        - تسجيل الدخول
POST /api/auth/validate-token - التحقق من صحة الرمز
GET  /api/auth/user         - الحصول على بيانات المستخدم الحالي
```

### **🧪 Lab Tests**
```
POST   /api/labtests                    - إضافة تحليل جديد
GET    /api/labtests                    - الحصول على تحاليل المستخدم
GET    /api/labtests/{id}               - الحصول على تحليل محدد
PUT    /api/labtests/{id}               - تحديث تحليل
DELETE /api/labtests/{id}               - حذف تحليل
GET    /api/labtests/compare/{id1}/{id2} - مقارنة تحليلين
GET    /api/labtests/types              - أنواع التحاليل
GET    /api/labtests/types/category/{category} - تحاليل حسب الفئة
```

### **🤖 AI Services**
```
POST /api/ai/analyze/{labTestId}        - تحليل ذكي للنتائج
GET  /api/ai/predict-health             - توقع المخاطر الصحية
POST /api/ai/analyze-image              - تحليل صورة التحليل
POST /api/ai/chat                       - دردشة ذكية
GET  /api/ai/chat/history               - تاريخ الدردشة
```

### **👤 Users**
```
GET  /api/users/{id}                    - الحصول على مستخدم
PUT  /api/users/{id}                    - تحديث مستخدم
DELETE /api/users/{id}                  - حذف مستخدم
GET  /api/users                         - جميع المستخدمين
GET  /api/users/profile                 - الملف الشخصي الحالي
PUT  /api/users/profile                 - تحديث الملف الشخصي
```

## 🔐 الأمان

### **JWT Authentication**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "name": "اسم المستخدم"
  },
  "expiresAt": "2024-03-25T10:30:00Z"
}
```

### **Headers المطلوبة**
```
Authorization: Bearer {token}
Content-Type: application/json
```

## 📊 قاعدة البيانات

### **الجداول الرئيسية**
- **Users** - بيانات المستخدمين
- **LabTests** - التحاليل الطبية
- **LabResults** - نتائج التحاليل
- **LabTestTypes** - أنواع التحاليل
- **AIAnalyses** - تحليلات الذكاء الاصطناعي

### **العلاقات**
- User → LabTests (One-to-Many)
- LabTest → LabResults (One-to-Many)
- LabTest → AIAnalysis (One-to-One)

## 🧪 الاختبار

### **اختبار API**
```bash
# استخدام Swagger UI
https://localhost:5001/swagger

# أو استخدام Postman/Insomnia
# Base URL: https://localhost:5001/api
```

### **اختبار قاعدة البيانات**
```bash
# فحص الاتصال
dotnet ef database update

# إعادة إنشاء قاعدة البيانات
dotnet ef database drop
dotnet ef database update
```

## 📝 أمثلة الاستخدام

### **تسجيل مستخدم جديد**
```json
POST /api/auth/register
{
  "email": "user@example.com",
  "password": "password123",
  "name": "أحمد محمد",
  "phone": "+201234567890",
  "dateOfBirth": "1990-01-01",
  "gender": "male"
}
```

### **إضافة تحليل جديد**
```json
POST /api/labtests
{
  "testName": "صورة دم كاملة",
  "testDate": "2024-03-25T10:00:00Z",
  "notes": "تحليل روتيني",
  "labName": "مختبر الصحة",
  "doctorName": "د. أحمد علي",
  "results": [
    {
      "parameter": "الهيموجلوبين",
      "value": "14.5",
      "unit": "g/dL",
      "normalRange": "12-16",
      "status": "normal"
    }
  ]
}
```

### **تحليل ذكي**
```json
POST /api/ai/analyze/{labTestId}
Response:
{
  "overallHealth": "good",
  "riskFactors": ["السكر التراكمي مرتفع قليلاً"],
  "recommendations": ["تجنب السكريات والكربوهيدرات البسيطة"],
  "urgentAlerts": [],
  "trendAnalysis": "تحسن في مستوى السكر",
  "confidence": 0.85
}
```

## 🔧 التطوير

### **إضافة Controller جديد**
```csharp
[ApiController]
[Route("api/[controller]")]
[Authorize]
public class NewController : ControllerBase
{
    // Implementation
}
```

### **إضافة Service جديد**
```csharp
public interface INewService
{
    Task<NewDto> GetNewAsync(string id);
}

public class NewService : INewService
{
    // Implementation
}
```

### **إضافة Model جديد**
```csharp
public class NewModel
{
    [Key]
    public string Id { get; set; }
    
    [Required]
    public string Name { get; set; }
}
```

## 📊 إحصائيات المشروع

- **Controllers:** 4 controllers
- **Services:** 4 services
- **Models:** 5 models
- **DTOs:** 15+ DTOs
- **Endpoints:** 20+ endpoints
- **Database Tables:** 5 tables

## 🚀 النشر

### **نشر على Azure**
```bash
# إنشاء App Service
az webapp create --resource-group myResourceGroup --plan myAppServicePlan --name itmenan-api --runtime "DOTNET|8.0"

# نشر الكود
dotnet publish -c Release
az webapp deployment source config-zip --resource-group myResourceGroup --name itmenan-api --src publish.zip
```

### **نشر على Docker**
```dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80
EXPOSE 443

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["Itmenan.API.csproj", "."]
RUN dotnet restore
COPY . .
RUN dotnet build -c Release -o /app/build

FROM build AS publish
RUN dotnet publish -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "Itmenan.API.dll"]
```

## 📞 الدعم والمساعدة

- **المستودع:** https://github.com/mostafaabdelfatteh/Itmenan
- **الوثائق:** Swagger UI
- **البريد الإلكتروني:** support@itmenan.com

## 🎉 الخلاصة

Itmenan API يوفر:

- **🏥 إدارة شاملة** للتحاليل الطبية
- **🤖 ذكاء اصطناعي** متقدم
- **🔒 أمان عالي** مع JWT
- **📊 قاعدة بيانات** منظمة
- **📚 وثائق شاملة** مع Swagger
- **🧪 اختبارات** متكاملة

**API جاهز للاستخدام مع تطبيق React Native!** 🎉💚

---

**تم تطوير API بواسطة فريق اطمئنان** 💚🏥

