export interface LabTestType {
  id: string;
  arabicName: string;
  englishName: string;
  abbreviation: string;
  category: string;
}

export const LAB_TESTS: LabTestType[] = [
  // تحاليل الدم الأساسية
  {
    id: 'cbc',
    arabicName: 'صورة دم كاملة',
    englishName: 'Complete Blood Count',
    abbreviation: 'CBC',
    category: 'تحاليل الدم'
  },
  {
    id: 'hemoglobin',
    arabicName: 'الهيموجلوبين',
    englishName: 'Hemoglobin',
    abbreviation: 'Hb',
    category: 'تحاليل الدم'
  },
  {
    id: 'hematocrit',
    arabicName: 'الهيماتوكريت',
    englishName: 'Hematocrit',
    abbreviation: 'Hct',
    category: 'تحاليل الدم'
  },
  {
    id: 'wbc',
    arabicName: 'عدد كريات الدم البيضاء',
    englishName: 'White Blood Cell Count',
    abbreviation: 'WBC',
    category: 'تحاليل الدم'
  },
  {
    id: 'rbc',
    arabicName: 'عدد كريات الدم الحمراء',
    englishName: 'Red Blood Cell Count',
    abbreviation: 'RBC',
    category: 'تحاليل الدم'
  },
  {
    id: 'platelets',
    arabicName: 'عدد الصفائح الدموية',
    englishName: 'Platelet Count',
    abbreviation: 'PLT',
    category: 'تحاليل الدم'
  },

  // تحاليل الكيمياء الحيوية
  {
    id: 'glucose',
    arabicName: 'السكر في الدم',
    englishName: 'Blood Glucose',
    abbreviation: 'GLU',
    category: 'الكيمياء الحيوية'
  },
  {
    id: 'hba1c',
    arabicName: 'السكر التراكمي',
    englishName: 'Hemoglobin A1c',
    abbreviation: 'HbA1c',
    category: 'الكيمياء الحيوية'
  },
  {
    id: 'cholesterol',
    arabicName: 'الكوليسترول الكلي',
    englishName: 'Total Cholesterol',
    abbreviation: 'TC',
    category: 'الكيمياء الحيوية'
  },
  {
    id: 'hdl',
    arabicName: 'الكوليسترول الجيد',
    englishName: 'High-Density Lipoprotein',
    abbreviation: 'HDL',
    category: 'الكيمياء الحيوية'
  },
  {
    id: 'ldl',
    arabicName: 'الكوليسترول الضار',
    englishName: 'Low-Density Lipoprotein',
    abbreviation: 'LDL',
    category: 'الكيمياء الحيوية'
  },
  {
    id: 'triglycerides',
    arabicName: 'الدهون الثلاثية',
    englishName: 'Triglycerides',
    abbreviation: 'TG',
    category: 'الكيمياء الحيوية'
  },

  // وظائف الكبد
  {
    id: 'alt',
    arabicName: 'إنزيم الكبد ALT',
    englishName: 'Alanine Aminotransferase',
    abbreviation: 'ALT',
    category: 'وظائف الكبد'
  },
  {
    id: 'ast',
    arabicName: 'إنزيم الكبد AST',
    englishName: 'Aspartate Aminotransferase',
    abbreviation: 'AST',
    category: 'وظائف الكبد'
  },
  {
    id: 'bilirubin',
    arabicName: 'البيليروبين',
    englishName: 'Bilirubin',
    abbreviation: 'BIL',
    category: 'وظائف الكبد'
  },
  {
    id: 'albumin',
    arabicName: 'الألبومين',
    englishName: 'Albumin',
    abbreviation: 'ALB',
    category: 'وظائف الكبد'
  },

  // وظائف الكلى
  {
    id: 'creatinine',
    arabicName: 'الكرياتينين',
    englishName: 'Creatinine',
    abbreviation: 'CREA',
    category: 'وظائف الكلى'
  },
  {
    id: 'urea',
    arabicName: 'اليوريا',
    englishName: 'Urea',
    abbreviation: 'BUN',
    category: 'وظائف الكلى'
  },
  {
    id: 'uric_acid',
    arabicName: 'حمض اليوريك',
    englishName: 'Uric Acid',
    abbreviation: 'UA',
    category: 'وظائف الكلى'
  },

  // تحاليل الغدة الدرقية
  {
    id: 'tsh',
    arabicName: 'هرمون الغدة الدرقية',
    englishName: 'Thyroid Stimulating Hormone',
    abbreviation: 'TSH',
    category: 'الغدة الدرقية'
  },
  {
    id: 't3',
    arabicName: 'هرمون T3',
    englishName: 'Triiodothyronine',
    abbreviation: 'T3',
    category: 'الغدة الدرقية'
  },
  {
    id: 't4',
    arabicName: 'هرمون T4',
    englishName: 'Thyroxine',
    abbreviation: 'T4',
    category: 'الغدة الدرقية'
  },

  // تحاليل الفيتامينات
  {
    id: 'vitamin_d',
    arabicName: 'فيتامين د',
    englishName: 'Vitamin D',
    abbreviation: 'Vit D',
    category: 'الفيتامينات'
  },
  {
    id: 'vitamin_b12',
    arabicName: 'فيتامين ب12',
    englishName: 'Vitamin B12',
    abbreviation: 'Vit B12',
    category: 'الفيتامينات'
  },
  {
    id: 'folate',
    arabicName: 'حمض الفوليك',
    englishName: 'Folate',
    abbreviation: 'FOL',
    category: 'الفيتامينات'
  },

  // تحاليل الهرمونات
  {
    id: 'testosterone',
    arabicName: 'هرمون التستوستيرون',
    englishName: 'Testosterone',
    abbreviation: 'TESTO',
    category: 'الهرمونات'
  },
  {
    id: 'estradiol',
    arabicName: 'هرمون الإستروجين',
    englishName: 'Estradiol',
    abbreviation: 'E2',
    category: 'الهرمونات'
  },
  {
    id: 'progesterone',
    arabicName: 'هرمون البروجسترون',
    englishName: 'Progesterone',
    abbreviation: 'PROG',
    category: 'الهرمونات'
  },
  {
    id: 'lh',
    arabicName: 'هرمون اللوتين',
    englishName: 'Luteinizing Hormone',
    abbreviation: 'LH',
    category: 'الهرمونات'
  },
  {
    id: 'fsh',
    arabicName: 'هرمون المنبه للجريب',
    englishName: 'Follicle Stimulating Hormone',
    abbreviation: 'FSH',
    category: 'الهرمونات'
  },
  {
    id: 'prolactin',
    arabicName: 'هرمون البرولاكتين',
    englishName: 'Prolactin',
    abbreviation: 'PRL',
    category: 'الهرمونات'
  },
  {
    id: 'cortisol',
    arabicName: 'هرمون الكورتيزول',
    englishName: 'Cortisol',
    abbreviation: 'CORT',
    category: 'الهرمونات'
  },
  {
    id: 'aldosterone',
    arabicName: 'هرمون الألدوستيرون',
    englishName: 'Aldosterone',
    abbreviation: 'ALD',
    category: 'الهرmونات'
  },
  {
    id: 'renin',
    arabicName: 'هرمون الرينين',
    englishName: 'Renin',
    abbreviation: 'REN',
    category: 'الهرمونات'
  },
  {
    id: 'insulin',
    arabicName: 'هرمون الأنسولين',
    englishName: 'Insulin',
    abbreviation: 'INS',
    category: 'الهرمونات'
  },
  {
    id: 'c_peptide',
    arabicName: 'الببتيد C',
    englishName: 'C-Peptide',
    abbreviation: 'C-PEP',
    category: 'الهرمونات'
  },
  {
    id: 'gh',
    arabicName: 'هرمون النمو',
    englishName: 'Growth Hormone',
    abbreviation: 'GH',
    category: 'الهرمونات'
  },
  {
    id: 'igf1',
    arabicName: 'عامل النمو الشبيه بالأنسولين',
    englishName: 'Insulin-like Growth Factor-1',
    abbreviation: 'IGF-1',
    category: 'الهرمونات'
  },
  {
    id: 'acth',
    arabicName: 'هرمون الموجه لقشر الكظر',
    englishName: 'Adrenocorticotropic Hormone',
    abbreviation: 'ACTH',
    category: 'الهرمونات'
  },
  {
    id: 'dhea_s',
    arabicName: 'ديهايدرو إيبي أندروستيرون',
    englishName: 'Dehydroepiandrosterone Sulfate',
    abbreviation: 'DHEA-S',
    category: 'الهرمونات'
  },
  {
    id: 'androstenedione',
    arabicName: 'الأندروستينيديون',
    englishName: 'Androstenedione',
    abbreviation: 'ANDRO',
    category: 'الهرمونات'
  },
  {
    id: 'shbg',
    arabicName: 'الجلوبيولين الرابط للهرمونات الجنسية',
    englishName: 'Sex Hormone Binding Globulin',
    abbreviation: 'SHBG',
    category: 'الهرمونات'
  },
  {
    id: 'free_testosterone',
    arabicName: 'التستوستيرون الحر',
    englishName: 'Free Testosterone',
    abbreviation: 'Free T',
    category: 'الهرمونات'
  },
  {
    id: 'parathyroid',
    arabicName: 'هرمون الغدة الجار درقية',
    englishName: 'Parathyroid Hormone',
    abbreviation: 'PTH',
    category: 'الهرمونات'
  },
  {
    id: 'calcitonin',
    arabicName: 'الكالسيتونين',
    englishName: 'Calcitonin',
    abbreviation: 'CT',
    category: 'الهرمونات'
  },
  {
    id: 'melatonin',
    arabicName: 'هرمون الميلاتونين',
    englishName: 'Melatonin',
    abbreviation: 'MEL',
    category: 'الهرمونات'
  },
  {
    id: 'leptin',
    arabicName: 'هرمون اللبتين',
    englishName: 'Leptin',
    abbreviation: 'LEP',
    category: 'الهرمونات'
  },
  {
    id: 'ghrelin',
    arabicName: 'هرمون الجريلين',
    englishName: 'Ghrelin',
    abbreviation: 'GHR',
    category: 'الهرمونات'
  },
  {
    id: 'adiponectin',
    arabicName: 'الأديبونكتين',
    englishName: 'Adiponectin',
    abbreviation: 'ADP',
    category: 'الهرمونات'
  },
  {
    id: 'resistin',
    arabicName: 'الريسيستين',
    englishName: 'Resistin',
    abbreviation: 'RES',
    category: 'الهرمونات'
  },
  {
    id: 'inhibin_a',
    arabicName: 'الإنهيبين أ',
    englishName: 'Inhibin A',
    abbreviation: 'INH-A',
    category: 'الهرمونات'
  },
  {
    id: 'inhibin_b',
    arabicName: 'الإنهيبين ب',
    englishName: 'Inhibin B',
    abbreviation: 'INH-B',
    category: 'الهرمونات'
  },
  {
    id: 'amh',
    arabicName: 'هرمون مضاد مولر',
    englishName: 'Anti-Müllerian Hormone',
    abbreviation: 'AMH',
    category: 'الهرمونات'
  },
  {
    id: 'relaxin',
    arabicName: 'هرمون الريلاكسين',
    englishName: 'Relaxin',
    abbreviation: 'RLX',
    category: 'الهرمونات'
  },
  {
    id: 'oxytocin',
    arabicName: 'هرمون الأوكسيتوسين',
    englishName: 'Oxytocin',
    abbreviation: 'OXT',
    category: 'الهرمونات'
  },
  {
    id: 'vasopressin',
    arabicName: 'هرمون الفازوبريسين',
    englishName: 'Vasopressin',
    abbreviation: 'AVP',
    category: 'الهرمونات'
  },
  {
    id: 'erythropoietin',
    arabicName: 'الإريثروبويتين',
    englishName: 'Erythropoietin',
    abbreviation: 'EPO',
    category: 'الهرمونات'
  },
  {
    id: 'thrombopoietin',
    arabicName: 'الثرومبوبويتين',
    englishName: 'Thrombopoietin',
    abbreviation: 'TPO',
    category: 'الهرمونات'
  },
  {
    id: 'g_csf',
    arabicName: 'عامل تحفيز المستعمرات المحببة',
    englishName: 'Granulocyte Colony-Stimulating Factor',
    abbreviation: 'G-CSF',
    category: 'الهرمونات'
  },
  {
    id: 'gm_csf',
    arabicName: 'عامل تحفيز المستعمرات المحببة والبلعمية',
    englishName: 'Granulocyte-Macrophage Colony-Stimulating Factor',
    abbreviation: 'GM-CSF',
    category: 'الهرمونات'
  },
  {
    id: 'interleukin_6',
    arabicName: 'إنترلوكين 6',
    englishName: 'Interleukin-6',
    abbreviation: 'IL-6',
    category: 'الهرمونات'
  },
  {
    id: 'tumor_necrosis_factor',
    arabicName: 'عامل نخر الورم ألفا',
    englishName: 'Tumor Necrosis Factor-α',
    abbreviation: 'TNF-α',
    category: 'الهرمونات'
  },
  {
    id: 'interferon_gamma',
    arabicName: 'إنترفيرون جاما',
    englishName: 'Interferon-γ',
    abbreviation: 'IFN-γ',
    category: 'الهرمونات'
  },
  {
    id: 'transforming_growth_factor',
    arabicName: 'عامل النمو المحول بيتا',
    englishName: 'Transforming Growth Factor-β',
    abbreviation: 'TGF-β',
    category: 'الهرمونات'
  },
  {
    id: 'vascular_endothelial_growth_factor',
    arabicName: 'عامل النمو البطاني الوعائي',
    englishName: 'Vascular Endothelial Growth Factor',
    abbreviation: 'VEGF',
    category: 'الهرمونات'
  },
  {
    id: 'platelet_derived_growth_factor',
    arabicName: 'عامل النمو المشتق من الصفائح',
    englishName: 'Platelet-Derived Growth Factor',
    abbreviation: 'PDGF',
    category: 'الهرمونات'
  },
  {
    id: 'epidermal_growth_factor',
    arabicName: 'عامل النمو البشروي',
    englishName: 'Epidermal Growth Factor',
    abbreviation: 'EGF',
    category: 'الهرمونات'
  },
  {
    id: 'fibroblast_growth_factor',
    arabicName: 'عامل النمو الليفي',
    englishName: 'Fibroblast Growth Factor',
    abbreviation: 'FGF',
    category: 'الهرمونات'
  },
  {
    id: 'nerve_growth_factor',
    arabicName: 'عامل النمو العصبي',
    englishName: 'Nerve Growth Factor',
    abbreviation: 'NGF',
    category: 'الهرمونات'
  },
  {
    id: 'brain_derived_neurotrophic_factor',
    arabicName: 'عامل التغذية العصبية المشتق من الدماغ',
    englishName: 'Brain-Derived Neurotrophic Factor',
    abbreviation: 'BDNF',
    category: 'الهرمونات'
  },
  {
    id: 'glial_cell_derived_neurotrophic_factor',
    arabicName: 'عامل التغذية العصبية المشتق من الخلايا الدبقية',
    englishName: 'Glial Cell-Derived Neurotrophic Factor',
    abbreviation: 'GDNF',
    category: 'الهرمونات'
  },
  {
    id: 'ciliary_neurotrophic_factor',
    arabicName: 'عامل التغذية العصبية الهدبي',
    englishName: 'Ciliary Neurotrophic Factor',
    abbreviation: 'CNTF',
    category: 'الهرمونات'
  },
  {
    id: 'neurotrophin_3',
    arabicName: 'العصبونية 3',
    englishName: 'Neurotrophin-3',
    abbreviation: 'NT-3',
    category: 'الهرمونات'
  },
  {
    id: 'neurotrophin_4',
    arabicName: 'العصبونية 4',
    englishName: 'Neurotrophin-4',
    abbreviation: 'NT-4',
    category: 'الهرمونات'
  },

  // تحاليل أخرى
  {
    id: 'ferritin',
    arabicName: 'الفيريتين',
    englishName: 'Ferritin',
    abbreviation: 'FERR',
    category: 'تحاليل أخرى'
  },
  {
    id: 'iron',
    arabicName: 'الحديد',
    englishName: 'Iron',
    abbreviation: 'Fe',
    category: 'تحاليل أخرى'
  },
  {
    id: 'calcium',
    arabicName: 'الكالسيوم',
    englishName: 'Calcium',
    abbreviation: 'Ca',
    category: 'تحاليل أخرى'
  },
  {
    id: 'phosphorus',
    arabicName: 'الفوسفور',
    englishName: 'Phosphorus',
    abbreviation: 'P',
    category: 'تحاليل أخرى'
  },
  {
    id: 'magnesium',
    arabicName: 'المغنيسيوم',
    englishName: 'Magnesium',
    abbreviation: 'Mg',
    category: 'تحاليل أخرى'
  },
  {
    id: 'sodium',
    arabicName: 'الصوديوم',
    englishName: 'Sodium',
    abbreviation: 'Na',
    category: 'تحاليل أخرى'
  },
  {
    id: 'potassium',
    arabicName: 'البوتاسيوم',
    englishName: 'Potassium',
    abbreviation: 'K',
    category: 'تحاليل أخرى'
  },
  {
    id: 'chloride',
    arabicName: 'الكلوريد',
    englishName: 'Chloride',
    abbreviation: 'Cl',
    category: 'تحاليل أخرى'
  }
];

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

export const searchTests = (query: string) => {
  const lowerQuery = query.toLowerCase();
  return LAB_TESTS.filter(test => 
    test.arabicName.toLowerCase().includes(lowerQuery) ||
    test.englishName.toLowerCase().includes(lowerQuery) ||
    test.abbreviation.toLowerCase().includes(lowerQuery)
  );
};
