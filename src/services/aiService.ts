import { LabResult, LabTest } from '../types';

export interface AIAnalysis {
  overallHealth: 'excellent' | 'good' | 'fair' | 'poor';
  riskFactors: string[];
  recommendations: string[];
  urgentAlerts: string[];
  trendAnalysis: string;
  confidence: number;
}

export interface HealthPrediction {
  diabetesRisk: number;
  heartDiseaseRisk: number;
  kidneyDiseaseRisk: number;
  liverDiseaseRisk: number;
  recommendations: string[];
  riskLevel: 'low' | 'medium' | 'high';
}

export interface ImageAnalysis {
  detectedText: string;
  extractedValues: LabResult[];
  confidence: number;
  suggestions: string[];
}

export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export class AIService {
  // تحليل نتائج التحاليل الذكي
  static async analyzeLabResults(results: LabResult[]): Promise<AIAnalysis> {
    // محاكاة تحليل ذكي
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const abnormalResults = results.filter(r => r.status !== 'normal');
    const criticalResults = results.filter(r => r.status === 'critical');
    
    let overallHealth: 'excellent' | 'good' | 'fair' | 'poor' = 'excellent';
    const riskFactors: string[] = [];
    const recommendations: string[] = [];
    const urgentAlerts: string[] = [];
    
    // تحليل النتائج
    if (criticalResults.length > 0) {
      overallHealth = 'poor';
      urgentAlerts.push('يوجد نتائج حرجة تحتاج مراجعة طبية فورية');
    } else if (abnormalResults.length > 3) {
      overallHealth = 'fair';
      riskFactors.push('عدة نتائج خارج المعدل الطبيعي');
    } else if (abnormalResults.length > 0) {
      overallHealth = 'good';
      riskFactors.push('بعض النتائج تحتاج متابعة');
    }
    
    // تحليل محدد للنتائج
    results.forEach(result => {
      if (result.status === 'high') {
        switch (result.parameter.toLowerCase()) {
          case 'glucose':
          case 'sugar':
            riskFactors.push('مستوى السكر مرتفع');
            recommendations.push('تجنب السكريات والكربوهيدرات البسيطة');
            break;
          case 'cholesterol':
            riskFactors.push('الكوليسترول مرتفع');
            recommendations.push('اتباع نظام غذائي قليل الدهون');
            break;
          case 'pressure':
            riskFactors.push('ضغط الدم مرتفع');
            recommendations.push('تقليل الملح وممارسة الرياضة');
            break;
          case 'testosterone':
          case 'testo':
            riskFactors.push('هرمون التستوستيرون مرتفع');
            recommendations.push('مراجعة طبيب الغدد الصماء');
            break;
          case 'estradiol':
          case 'e2':
            riskFactors.push('هرمون الإستروجين مرتفع');
            recommendations.push('مراجعة طبيب النساء والغدد الصماء');
            break;
          case 'progesterone':
          case 'prog':
            riskFactors.push('هرمون البروجسترون مرتفع');
            recommendations.push('مراجعة طبيب النساء');
            break;
          case 'cortisol':
          case 'cort':
            riskFactors.push('هرمون الكورتيزول مرتفع');
            recommendations.push('تقليل التوتر وممارسة الرياضة');
            break;
          case 'insulin':
          case 'ins':
            riskFactors.push('هرمون الأنسولين مرتفع');
            recommendations.push('اتباع نظام غذائي منخفض الكربوهيدرات');
            break;
          case 'prolactin':
          case 'prl':
            riskFactors.push('هرمون البرولاكتين مرتفع');
            recommendations.push('مراجعة طبيب الغدد الصماء');
            break;
        }
      } else if (result.status === 'low') {
        switch (result.parameter.toLowerCase()) {
          case 'hemoglobin':
            riskFactors.push('الهيموجلوبين منخفض');
            recommendations.push('تناول الأطعمة الغنية بالحديد');
            break;
          case 'vitamin d':
            riskFactors.push('فيتامين د منخفض');
            recommendations.push('التعرض لأشعة الشمس وتناول مكملات فيتامين د');
            break;
          case 'testosterone':
          case 'testo':
            riskFactors.push('هرمون التستوستيرون منخفض');
            recommendations.push('مراجعة طبيب الغدد الصماء');
            break;
          case 'estradiol':
          case 'e2':
            riskFactors.push('هرمون الإستروجين منخفض');
            recommendations.push('مراجعة طبيب النساء والغدد الصماء');
            break;
          case 'progesterone':
          case 'prog':
            riskFactors.push('هرمون البروجسترون منخفض');
            recommendations.push('مراجعة طبيب النساء');
            break;
          case 'cortisol':
          case 'cort':
            riskFactors.push('هرمون الكورتيزول منخفض');
            recommendations.push('مراجعة طبيب الغدد الصماء');
            break;
          case 'insulin':
          case 'ins':
            riskFactors.push('هرمون الأنسولين منخفض');
            recommendations.push('مراجعة طبيب الغدد الصماء');
            break;
          case 'growth hormone':
          case 'gh':
            riskFactors.push('هرمون النمو منخفض');
            recommendations.push('مراجعة طبيب الغدد الصماء');
            break;
          case 'igf-1':
          case 'igf1':
            riskFactors.push('عامل النمو الشبيه بالأنسولين منخفض');
            recommendations.push('مراجعة طبيب الغدد الصماء');
            break;
        }
      }
    });
    
    // توصيات عامة
    if (overallHealth === 'excellent') {
      recommendations.push('حافظ على نمط الحياة الصحي الحالي');
      recommendations.push('استمر في الفحوصات الدورية');
    } else {
      recommendations.push('استشر طبيبك للمتابعة');
      recommendations.push('اتبع نظام غذائي صحي');
      recommendations.push('مارس الرياضة بانتظام');
    }
    
    return {
      overallHealth,
      riskFactors,
      recommendations,
      urgentAlerts,
      trendAnalysis: 'تحليل الاتجاهات يتطلب بيانات أكثر من فحص واحد',
      confidence: 0.85
    };
  }
  
  // توقع المخاطر الصحية
  static async predictHealthRisks(tests: LabTest[]): Promise<HealthPrediction> {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    let diabetesRisk = 0;
    let heartDiseaseRisk = 0;
    let kidneyDiseaseRisk = 0;
    let liverDiseaseRisk = 0;
    const recommendations: string[] = [];
    
    // تحليل آخر فحص
    const latestTest = tests[tests.length - 1];
    if (latestTest) {
      latestTest.results.forEach(result => {
        const value = parseFloat(result.value.toString());
        
        // مخاطر السكري
        if (result.parameter.toLowerCase().includes('glucose') || 
            result.parameter.toLowerCase().includes('sugar')) {
          if (value > 126) diabetesRisk += 40;
          else if (value > 100) diabetesRisk += 20;
        }
        
        // مخاطر القلب
        if (result.parameter.toLowerCase().includes('cholesterol')) {
          if (value > 240) heartDiseaseRisk += 30;
          else if (value > 200) heartDiseaseRisk += 15;
        }
        
        // مخاطر الكلى
        if (result.parameter.toLowerCase().includes('creatinine')) {
          if (value > 1.4) kidneyDiseaseRisk += 35;
          else if (value > 1.2) kidneyDiseaseRisk += 20;
        }
        
        // مخاطر الكبد
        if (result.parameter.toLowerCase().includes('alt') || 
            result.parameter.toLowerCase().includes('ast')) {
          if (value > 40) liverDiseaseRisk += 25;
        }
      });
    }
    
    // تحديد مستوى المخاطر
    const maxRisk = Math.max(diabetesRisk, heartDiseaseRisk, kidneyDiseaseRisk, liverDiseaseRisk);
    let riskLevel: 'low' | 'medium' | 'high' = 'low';
    
    if (maxRisk > 30) {
      riskLevel = 'high';
      recommendations.push('يُنصح بمراجعة طبية فورية');
    } else if (maxRisk > 15) {
      riskLevel = 'medium';
      recommendations.push('يُنصح بمراجعة طبية خلال شهر');
    } else {
      recommendations.push('مستوى المخاطر منخفض - حافظ على نمط الحياة الصحي');
    }
    
    return {
      diabetesRisk,
      heartDiseaseRisk,
      kidneyDiseaseRisk,
      liverDiseaseRisk,
      recommendations,
      riskLevel
    };
  }
  
  // تحليل الصور الطبية
  static async analyzeMedicalImage(imageUri: string): Promise<ImageAnalysis> {
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // محاكاة استخراج النص من الصورة
    const mockExtractedText = `
      Complete Blood Count
      Hemoglobin: 14.2 g/dL (Normal: 12-16)
      WBC: 7.5 x10³/μL (Normal: 4-11)
      RBC: 4.8 x10⁶/μL (Normal: 4.5-5.5)
      Platelets: 280 x10³/μL (Normal: 150-400)
    `;
    
    // محاكاة استخراج القيم
    const extractedValues: LabResult[] = [
      {
        parameter: 'Hemoglobin',
        value: '14.2',
        unit: 'g/dL',
        normalRange: '12-16',
        status: 'normal'
      },
      {
        parameter: 'WBC',
        value: '7.5',
        unit: 'x10³/μL',
        normalRange: '4-11',
        status: 'normal'
      },
      {
        parameter: 'RBC',
        value: '4.8',
        unit: 'x10⁶/μL',
        normalRange: '4.5-5.5',
        status: 'normal'
      },
      {
        parameter: 'Platelets',
        value: '280',
        unit: 'x10³/μL',
        normalRange: '150-400',
        status: 'normal'
      }
    ];
    
    return {
      detectedText: mockExtractedText,
      extractedValues,
      confidence: 0.92,
      suggestions: [
        'تم استخراج النتائج بنجاح',
        'جميع القيم في المعدل الطبيعي',
        'يُنصح بحفظ النتائج في ملفك الطبي'
      ]
    };
  }
  
  // دردشة ذكية
  static async chatWithAI(message: string, context?: LabTest[]): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const lowerMessage = message.toLowerCase();
    
    // إجابات ذكية بناءً على السياق
    if (lowerMessage.includes('سكر') || lowerMessage.includes('glucose')) {
      return 'مستوى السكر الطبيعي في الدم الصائم يتراوح بين 70-100 مجم/دل. إذا كان أعلى من 126 مجم/دل، فقد يشير إلى الإصابة بالسكري. يُنصح بمراجعة الطبيب وإجراء فحص HbA1c للتأكد.';
    }
    
    if (lowerMessage.includes('كوليسترول') || lowerMessage.includes('cholesterol')) {
      return 'الكوليسترول الكلي يجب أن يكون أقل من 200 مجم/دل. الكوليسترول الضار (LDL) يجب أن يكون أقل من 100 مجم/دل، والكوليسترول الجيد (HDL) يجب أن يكون أعلى من 40 مجم/دل للرجال و50 مجم/دل للنساء.';
    }
    
    if (lowerMessage.includes('هيموجلوبين') || lowerMessage.includes('hemoglobin')) {
      return 'الهيموجلوبين الطبيعي يتراوح بين 12-16 جم/دل للنساء و14-18 جم/دل للرجال. انخفاضه قد يشير إلى فقر الدم، بينما ارتفاعه قد يشير إلى الجفاف أو مشاكل في القلب أو الرئتين.';
    }
    
    if (lowerMessage.includes('تستوستيرون') || lowerMessage.includes('testosterone')) {
      return 'هرمون التستوستيرون الطبيعي يتراوح بين 300-1000 نانوغرام/دل للرجال. انخفاضه قد يسبب التعب وضعف العضلات، بينما ارتفاعه قد يسبب العدوانية ومشاكل في القلب.';
    }
    
    if (lowerMessage.includes('إستروجين') || lowerMessage.includes('estradiol')) {
      return 'هرمون الإستروجين الطبيعي يتراوح بين 30-400 بيكوغرام/مل للنساء. انخفاضه قد يسبب جفاف الجلد وهشاشة العظام، بينما ارتفاعه قد يسبب زيادة الوزن وتقلبات المزاج.';
    }
    
    if (lowerMessage.includes('بروجسترون') || lowerMessage.includes('progesterone')) {
      return 'هرمون البروجسترون الطبيعي يتراوح بين 0.1-25 نانوغرام/مل حسب مرحلة الدورة الشهرية. انخفاضه قد يسبب عدم انتظام الدورة، بينما ارتفاعه قد يسبب النعاس والصداع.';
    }
    
    if (lowerMessage.includes('كورتيزول') || lowerMessage.includes('cortisol')) {
      return 'هرمون الكورتيزول الطبيعي يتراوح بين 6-23 ميكروغرام/دل في الصباح. انخفاضه قد يسبب التعب والضعف، بينما ارتفاعه قد يسبب السمنة وارتفاع ضغط الدم.';
    }
    
    if (lowerMessage.includes('أنسولين') || lowerMessage.includes('insulin')) {
      return 'هرمون الأنسولين الطبيعي يتراوح بين 2-25 ميكرو وحدة/مل. انخفاضه قد يسبب السكري، بينما ارتفاعه قد يسبب مقاومة الأنسولين والسمنة.';
    }
    
    if (lowerMessage.includes('برولاكتين') || lowerMessage.includes('prolactin')) {
      return 'هرمون البرولاكتين الطبيعي يتراوح بين 2-18 نانوغرام/مل للرجال و3-30 نانوغرام/مل للنساء. ارتفاعه قد يسبب العقم وتضخم الثدي.';
    }
    
    if (lowerMessage.includes('هرمون النمو') || lowerMessage.includes('growth hormone')) {
      return 'هرمون النمو الطبيعي يتراوح بين 0-5 نانوغرام/مل للبالغين. انخفاضه قد يسبب قصر القامة وضعف العضلات، بينما ارتفاعه قد يسبب العملقة.';
    }
    
    if (lowerMessage.includes('تحليل') || lowerMessage.includes('نتائج')) {
      return 'لتحليل نتائجك بدقة، أحتاج لرؤية القيم الفعلية. يمكنك إضافة صورة للتحليل أو إدخال النتائج يدوياً. سأقوم بتحليلها وإعطائك تفسيراً مفصلاً وتوصيات مناسبة.';
    }
    
    if (lowerMessage.includes('نصيحة') || lowerMessage.includes('توصية')) {
      return 'للحفاظ على صحتك، أنصحك بـ:\n• اتباع نظام غذائي متوازن\n• ممارسة الرياضة بانتظام\n• شرب الماء بكميات كافية\n• النوم لساعات كافية\n• تجنب التدخين والكحول\n• إجراء الفحوصات الدورية';
    }
    
    // إجابة عامة
    return 'أنا هنا لمساعدتك في فهم نتائج التحاليل الطبية. يمكنك سؤالي عن أي تحليل أو نتيجة، وسأقوم بشرحها لك بطريقة مبسطة. كما يمكنني تقديم نصائح صحية عامة.';
  }
  
  // اقتراح تحاليل إضافية
  static async suggestNextTests(currentResults: LabResult[]): Promise<string[]> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const suggestions: string[] = [];
    const hasGlucose = currentResults.some(r => r.parameter.toLowerCase().includes('glucose'));
    const hasCholesterol = currentResults.some(r => r.parameter.toLowerCase().includes('cholesterol'));
    const hasLiver = currentResults.some(r => r.parameter.toLowerCase().includes('alt') || r.parameter.toLowerCase().includes('ast'));
    const hasKidney = currentResults.some(r => r.parameter.toLowerCase().includes('creatinine'));
    
    if (!hasGlucose) {
      suggestions.push('فحص السكر في الدم (Fasting Glucose)');
    }
    
    if (!hasCholesterol) {
      suggestions.push('فحص الدهون في الدم (Lipid Profile)');
    }
    
    if (!hasLiver) {
      suggestions.push('فحص وظائف الكبد (Liver Function Tests)');
    }
    
    if (!hasKidney) {
      suggestions.push('فحص وظائف الكلى (Kidney Function Tests)');
    }
    
    // اقتراحات بناءً على العمر والجنس
    suggestions.push('فحص فيتامين د (Vitamin D)');
    suggestions.push('فحص الغدة الدرقية (Thyroid Function Tests)');
    suggestions.push('فحص فقر الدم (Iron Studies)');
    
    return suggestions;
  }
  
  // تذكيرات ذكية
  static async getSmartReminders(userTests: LabTest[]): Promise<string[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const reminders: string[] = [];
    const now = new Date();
    
    // تذكير بالفحوصات الدورية
    const lastTest = userTests[userTests.length - 1];
    if (lastTest) {
      const daysSinceLastTest = Math.floor((now.getTime() - lastTest.testDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysSinceLastTest > 365) {
        reminders.push('حان وقت الفحص الدوري السنوي');
      } else if (daysSinceLastTest > 180) {
        reminders.push('يُنصح بإجراء فحص دوري خلال 6 أشهر');
      }
    }
    
    // تذكيرات بناءً على النتائج السابقة
    if (lastTest) {
      const hasAbnormalResults = lastTest.results.some(r => r.status !== 'normal');
      if (hasAbnormalResults) {
        reminders.push('يُنصح بمتابعة النتائج غير الطبيعية مع الطبيب');
      }
    }
    
    // تذكيرات عامة
    reminders.push('تذكر شرب الماء بكميات كافية');
    reminders.push('مارس الرياضة لمدة 30 دقيقة يومياً');
    reminders.push('احصل على 7-8 ساعات نوم يومياً');
    
    return reminders;
  }
}
