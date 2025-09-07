# 🏥 Itmenan Backend - .NET Core API

## 📱 نظرة عامة

Itmenan Backend هو API متكامل لتطبيق "اطمئنان" - تطبيق إدارة التحاليل الطبية مع الذكاء الاصطناعي. يوفر backend قوي وآمن باستخدام .NET 8.0.

## 🎯 المميزات الرئيسية

### ✅ **إدارة المستخدمين**
- تسجيل الدخول وإنشاء الحسابات
- نظام مصادقة JWT آمن
- إدارة الملفات الشخصية
- تشفير كلمات المرور

### ✅ **إدارة التحاليل الطبية**
- إضافة وتحديث وحذف التحاليل
- مقارنة النتائج بين التحاليل
- 90+ نوع تحليل طبي
- 50+ هرمون مختلف
- رفع صور التحاليل

### ✅ **الذكاء الاصطناعي**
- تحليل ذكي للنتائج الطبية
- توقع المخاطر الصحية
- تحليل الصور الطبية (OCR)
- مساعد ذكي للدردشة
- توصيات طبية مخصصة

### ✅ **الأمان والموثوقية**
- تشفير كلمات المرور
- مصادقة JWT مع انتهاء صلاحية
- معالجة الأخطاء الشاملة
- تسجيل العمليات مع Serilog
- CORS للـ React Native

## 🚀 التقنيات المستخدمة

- **.NET 8.0** - إطار العمل الأساسي
- **Entity Framework Core** - ORM لقاعدة البيانات
- **SQL Server** - قاعدة البيانات الرئيسية
- **JWT Authentication** - نظام المصادقة
- **AutoMapper** - تحويل البيانات
- **Serilog** - تسجيل العمليات
- **Swagger/OpenAPI** - وثائق API
- **FluentValidation** - التحقق من البيانات

## 📋 متطلبات التشغيل

### **المتطلبات الأساسية:**
- **.NET 8.0 SDK** - [تحميل](https://dotnet.microsoft.com/download/dotnet/8.0)
- **SQL Server** أو **SQL Server LocalDB**
- **Visual Studio 2022** أو **VS Code**

### **المتطلبات الاختيارية:**
- **SQL Server Management Studio** - لإدارة قاعدة البيانات
- **Postman** أو **Insomnia** - لاختبار API
- **Docker** - للتشغيل في الحاويات

## 🔧 الإعداد والتشغيل

### **1. تثبيت .NET 8.0 SDK**
```bash
# تحميل وتثبيت .NET 8.0 SDK من الموقع الرسمي
# https://dotnet.microsoft.com/download/dotnet/8.0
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

# أو إعادة إنشاء قاعدة البيانات
dotnet ef database drop
dotnet ef database update
```

### **5. تشغيل التطبيق**
```bash
dotnet run
```

### **6. الوصول للـ API**
- **Swagger UI:** https://localhost:5001/swagger
- **API Base URL:** https://localhost:5001/api
- **Health Check:** https://localhost:5001/health

## 📊 هيكل المشروع

```
Itmenan.API/
├── 📁 Controllers/           # API Controllers
│   ├── AuthController.cs     # المصادقة
│   ├── LabTestsController.cs # التحاليل الطبية
│   ├── AIController.cs       # الذكاء الاصطناعي
│   └── UsersController.cs    # المستخدمين
├── 📁 Services/              # Business Logic
│   ├── IAuthService.cs       # خدمة المصادقة
│   ├── AuthService.cs        # تطبيق المصادقة
│   ├── ILabTestService.cs    # خدمة التحاليل
│   ├── LabTestService.cs     # تطبيق التحاليل
│   ├── IAIService.cs         # خدمة الذكاء الاصطناعي
│   ├── AIService.cs          # تطبيق الذكاء الاصطناعي
│   ├── IUserService.cs       # خدمة المستخدمين
│   └── UserService.cs        # تطبيق المستخدمين
├── 📁 Models/                # Data Models
│   ├── User.cs               # نموذج المستخدم
│   ├── LabTest.cs            # نموذج التحليل
│   ├── LabResult.cs          # نموذج النتيجة
│   ├── LabTestType.cs        # نموذج نوع التحليل
│   └── AIAnalysis.cs         # نموذج التحليل الذكي
├── 📁 DTOs/                  # Data Transfer Objects
│   ├── UserDto.cs            # DTOs المستخدم
│   ├── LabTestDto.cs         # DTOs التحليل
│   └── AIDto.cs              # DTOs الذكاء الاصطناعي
├── 📁 Data/                  # Database Context
│   └── ItmenanDbContext.cs   # سياق قاعدة البيانات
├── 📁 Middleware/            # Custom Middleware
│   ├── ExceptionHandlingMiddleware.cs # معالجة الأخطاء
│   └── RequestLoggingMiddleware.cs    # تسجيل الطلبات
├── 📁 Properties/            # Configuration
│   └── launchSettings.json   # إعدادات التشغيل
├── Program.cs                # نقطة البداية
├── appsettings.json          # إعدادات التطبيق
└── README.md                 # هذا الملف
```

## 🔗 API Endpoints

### **🔐 Authentication**
```
POST /api/auth/register       - تسجيل مستخدم جديد
POST /api/auth/login          - تسجيل الدخول
POST /api/auth/validate-token - التحقق من صحة الرمز
GET  /api/auth/user           - بيانات المستخدم الحالي
```

### **🧪 Lab Tests**
```
POST   /api/labtests                      - إضافة تحليل جديد
GET    /api/labtests                      - تحاليل المستخدم
GET    /api/labtests/{id}                 - تحليل محدد
PUT    /api/labtests/{id}                 - تحديث تحليل
DELETE /api/labtests/{id}                 - حذف تحليل
GET    /api/labtests/compare/{id1}/{id2}  - مقارنة تحليلين
GET    /api/labtests/types                - أنواع التحاليل
GET    /api/labtests/types/category/{cat} - تحاليل حسب الفئة
```

### **🤖 AI Services**
```
POST /api/ai/analyze/{labTestId}    - تحليل ذكي للنتائج
GET  /api/ai/predict-health         - توقع المخاطر الصحية
POST /api/ai/analyze-image          - تحليل صورة التحليل
POST /api/ai/chat                   - دردشة ذكية
GET  /api/ai/chat/history           - تاريخ الدردشة
```

### **👤 Users**
```
GET  /api/users/{id}        - مستخدم محدد
PUT  /api/users/{id}        - تحديث مستخدم
DELETE /api/users/{id}      - حذف مستخدم
GET  /api/users             - جميع المستخدمين
GET  /api/users/profile     - الملف الشخصي الحالي
PUT  /api/users/profile     - تحديث الملف الشخصي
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

### **CORS Configuration**
```csharp
// مسموح لـ React Native
policy.AllowAnyOrigin()
      .AllowAnyMethod()
      .AllowAnyHeader();
```

## 📊 قاعدة البيانات

### **الجداول الرئيسية**
- **Users** - بيانات المستخدمين
- **LabTests** - التحاليل الطبية
- **LabResults** - نتائج التحاليل
- **LabTestTypes** - أنواع التحاليل (90+ نوع)
- **AIAnalyses** - تحليلات الذكاء الاصطناعي

### **العلاقات**
- User → LabTests (One-to-Many)
- LabTest → LabResults (One-to-Many)
- LabTest → AIAnalysis (One-to-One)

### **Seed Data**
- 90+ نوع تحليل طبي
- 50+ هرمون مختلف
- فئات التحاليل (8 فئات)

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

### **اختبار Health Check**
```bash
curl https://localhost:5001/health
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
Authorization: Bearer {token}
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
Authorization: Bearer {token}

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
    private readonly INewService _newService;
    
    public NewController(INewService newService)
    {
        _newService = newService;
    }
    
    [HttpGet]
    public async Task<ActionResult<List<NewDto>>> GetNews()
    {
        var result = await _newService.GetAllAsync();
        return Ok(result);
    }
}
```

### **إضافة Service جديد**
```csharp
public interface INewService
{
    Task<List<NewDto>> GetAllAsync();
    Task<NewDto> GetByIdAsync(string id);
}

public class NewService : INewService
{
    private readonly ItmenanDbContext _context;
    
    public NewService(ItmenanDbContext context)
    {
        _context = context;
    }
    
    public async Task<List<NewDto>> GetAllAsync()
    {
        // Implementation
    }
}
```

### **إضافة Model جديد**
```csharp
public class NewModel
{
    [Key]
    public string Id { get; set; } = Guid.NewGuid().ToString();
    
    [Required]
    [MaxLength(255)]
    public string Name { get; set; } = string.Empty;
    
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
```

## 📊 إحصائيات المشروع

- **Controllers:** 4 controllers
- **Services:** 4 services + 4 interfaces
- **Models:** 5 models
- **DTOs:** 15+ DTOs
- **Endpoints:** 20+ endpoints
- **Database Tables:** 5 tables
- **Lab Test Types:** 90+ types
- **Hormones:** 50+ hormones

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

### **Docker Compose**
```yaml
version: '3.8'
services:
  api:
    build: .
    ports:
      - "5000:80"
    environment:
      - ConnectionStrings__DefaultConnection=Server=db;Database=ItmenanDB;User Id=sa;Password=YourPassword123!;TrustServerCertificate=true
    depends_on:
      - db
  
  db:
    image: mcr.microsoft.com/mssql/server:2022-latest
    environment:
      - ACCEPT_EULA=Y
      - SA_PASSWORD=YourPassword123!
    ports:
      - "1433:1433"
```

## 📞 الدعم والمساعدة

- **المستودع:** https://github.com/mostafaabdelfatteh/Itmenan
- **الوثائق:** Swagger UI في `/swagger`
- **البريد الإلكتروني:** support@itmenan.com
- **الموقع:** www.itmenan.com

## 🎉 الخلاصة

Itmenan Backend يوفر:

- **🏥 إدارة شاملة** للتحاليل الطبية
- **🤖 ذكاء اصطناعي** متقدم
- **🔒 أمان عالي** مع JWT
- **📊 قاعدة بيانات** منظمة
- **📚 وثائق شاملة** مع Swagger
- **🧪 اختبارات** متكاملة
- **🚀 قابلية النشر** على أي منصة

**Backend جاهز للاستخدام مع تطبيق React Native!** 🎉💚

---

**تم تطوير Backend بواسطة فريق اطمئنان** 💚🏥

