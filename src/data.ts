import { Specialty, Doctor, TimeSlot } from './types';

export const specialties: Specialty[] = [
  {
    id: "spec-1",
    key: "cardiology",
    iconName: "HeartPulse",
    name: { EN: "Cardiology", RU: "Кардиология", ZH: "心脏病学" },
    description: {
      EN: "Comprehensive heart, blood vessel care & blood pressure diagnostics",
      RU: "Забота о сердце, сосудах и диагностика давления",
      ZH: "心、血管健康及血压诊疗"
    }
  },
  {
    id: "spec-2",
    key: "neurology",
    iconName: "BrainCircuit",
    name: { EN: "Neurology", RU: "Неврология", ZH: "神经脑内科" },
    description: {
      EN: "Treating brain disorders, migraine, nerve rehabilitation",
      RU: "Лечение заболеваний мозга, мигреней и реабилитация нервной системы",
      ZH: "脑部病变、偏头痛及神经系统物理康复"
    }
  },
  {
    id: "spec-3",
    key: "gastroenterology",
    iconName: "Activity",
    name: { EN: "Gastroenterology", RU: "Гастроэнтерология", ZH: "胃肠肝胆科" },
    description: {
      EN: "Stomach, digestive tract, liver & gallbladder wellness",
      RU: "Лечение желудка, пищевода, печени и желчного пузыря",
      ZH: "胃部、消化道、肝脏及胆囊健康保养"
    }
  },
  {
    id: "spec-4",
    key: "pulmonology",
    iconName: "Wind",
    name: { EN: "Pulmonology", RU: "Пульмонология", ZH: "呼吸内科" },
    description: {
      EN: "Lungs, respiratory disease, breathing therapy & asthma diagnostics",
      RU: "Лечение легких, респираторных путей и астмы",
      ZH: "肺部、呼吸道疾病及哮喘诊断"
    }
  },
  {
    id: "spec-5",
    key: "nephrology",
    iconName: "Activity",
    name: { EN: "Nephrology", RU: "Нефрология", ZH: "肾脏内科" },
    description: {
      EN: "Kidney wellness, filtering functions & blood pressure controls",
      RU: "Забота о почках, фильтрующей функции и контроль давления",
      ZH: "肾脏健康、滤过功能及高血压诱发因素控制"
    }
  },
  {
    id: "spec-6",
    key: "endocrinology",
    iconName: "Activity",
    name: { EN: "Endocrinology", RU: "Эндокринология", ZH: "内分泌科" },
    description: {
      EN: "Hormone health, pancreatic function & diabetes diagnostics",
      RU: "Гормональный баланс, щитовидная железа и диабет",
      ZH: "荷尔蒙平衡、甲状腺与糖尿病理"
    }
  },
  {
    id: "spec-7",
    key: "hematology",
    iconName: "Droplet",
    name: { EN: "Hematology", RU: "Гематология", ZH: "血液科" },
    description: {
      EN: "Blood disorders, anemia treatment & circulation checks",
      RU: "Заболевания крови, лечение анемии и гемостаза",
      ZH: "血液疾病、贫血治疗与血液循环健康"
    }
  },
  {
    id: "spec-8",
    key: "rheumatology",
    iconName: "Activity",
    name: { EN: "Rheumatology", RU: "Ревматология", ZH: "风湿免疫科" },
    description: {
      EN: "Joint pain, muscular issues & systemic autoimmune care",
      RU: "Лечение суставов, артрита и системных иммунных процессов",
      ZH: "风湿、关节炎肌肉损伤对症康复治疗"
    }
  },
  {
    id: "spec-9",
    key: "dermatology",
    iconName: "Sparkle",
    name: { EN: "Dermatology", RU: "Дерматология", ZH: "皮肤科" },
    description: {
      EN: "Skin disease, acne solutions & mole examinations",
      RU: "Заболевания кожи, лечение акне и родинок",
      ZH: "皮肤健康维护、痤疮及痣早期检查"
    }
  },
  {
    id: "spec-10",
    key: "otolaryngology",
    iconName: "Volume2",
    name: { EN: "Otolaryngology", RU: "Отоларингология", ZH: "耳鼻喉科" },
    description: {
      EN: "Ear, nose, throat treatments & hearing evaluation",
      RU: "Лечение уха, горла, носа и проверка слуха",
      ZH: "耳、鼻、喉科疾病对症诊疗与听力筛查"
    }
  },
  {
    id: "spec-11",
    key: "ophthalmology",
    iconName: "Eye",
    name: { EN: "Ophthalmology", RU: "Офтальмология", ZH: "眼科" },
    description: {
      EN: "Vision laser corrections, cataract & glaucoma therapies",
      RU: "Проверка зрения, лечение катаракты и глаукомы",
      ZH: "激光视力矫正、白内障及青光眼理视治疗"
    }
  },
  {
    id: "spec-12",
    key: "stomatology",
    iconName: "Smile",
    name: { EN: "Stomatology", RU: "Стоматология", ZH: "口腔颌面科" },
    description: {
      EN: "Dental surgery, teeth whitening, cavities & gum hygiene",
      RU: "Лечение зубов, десен, кариеса и хирургический уход",
      ZH: "牙科及牙龈清洗、蛀牙树脂修补"
    }
  },
  {
    id: "spec-13",
    key: "oncology",
    iconName: "Heart",
    name: { EN: "Oncology", RU: "Онкология", ZH: "肿瘤科" },
    description: {
      EN: "Tumor diagnostics, early detection & chemo-radiation therapies",
      RU: "Диагностика опухолей, раннее выявление и терапия",
      ZH: "肿瘤早期筛查及放化疗后系统随诊"
    }
  },
  {
    id: "spec-14",
    key: "immunology",
    iconName: "ShieldCheck",
    name: { EN: "Immunology", RU: "Иммунология", ZH: "免疫科" },
    description: {
      EN: "Immune defense, vaccines & severe auto-immune conditions",
      RU: "Забота об иммунной системе, вакцины и аутоиммунные нарушения",
      ZH: "免疫防御机制、疫苗接种反应及抗过敏调理"
    }
  },
  {
    id: "spec-15",
    key: "allergology",
    iconName: "Flower",
    name: { EN: "Allergology", RU: "Аллергология", ZH: "变态反应科" },
    description: {
      EN: "Seasonal allergies, food reactions & diagnostic skin tests",
      RU: "Сезонные аллергии, пищевая непереносимость и тесты",
      ZH: "过敏原测定、接触性皮肤贴片试验"
    }
  },
  {
    id: "spec-16",
    key: "gynecology",
    iconName: "Activity",
    name: { EN: "Gynecology", RU: "Гинекология", ZH: "妇科" },
    description: {
      EN: "Women's wellness, prenatal checks & biological hormone track",
      RU: "Женское здоровье, ведение беременности и гормональный трек",
      ZH: "妇科生殖道健康筛查与体内荷尔蒙保养测定"
    }
  },
  {
    id: "spec-17",
    key: "pediatrics",
    iconName: "Baby",
    name: { EN: "Pediatrics (exceptional)", RU: "Педиатрия (исключение)", ZH: "儿科（特设部门）" },
    description: {
      EN: "Child health, growth monitoring, children vaccines",
      RU: "Детское здоровье, вакцинация, мониторинг роста",
      ZH: "儿童生长发育管理、基础免疫监测与常规保健"
    }
  },
  {
    id: "spec-18",
    key: "neurosurgery",
    iconName: "BrainCircuit",
    name: { EN: "Neurosurgery", RU: "Нейрохирургия", ZH: "神经外科" },
    description: {
      EN: "Surgical brain intervention, spine injuries & nerve corrections",
      RU: "Хирургия головного мозга, травмы позвоночника и нервы",
      ZH: "脑部外科手术开颅、脑脊液外流等高级微创手术"
    }
  },
  {
    id: "spec-19",
    key: "rehabilitology",
    iconName: "Accessibility",
    name: { EN: "Rehabilitology", RU: "Реабилитология", ZH: "康复医学科" },
    description: {
      EN: "Post-surgery recovery, physical therapy & motor restorations",
      RU: "Восстановление после операций, физкультура и моторика",
      ZH: "创伤骨科肢体功能重塑、神经后遗症反射理疗"
    }
  },
  {
    id: "spec-20",
    key: "radiology",
    iconName: "Scan",
    name: { EN: "Radiology", RU: "Радиология", ZH: "放射影像科" },
    description: {
      EN: "MRI, CT scans, high-resolution x-ray & diagnostic scans",
      RU: "МРТ, КТ, высокоточный рентген и диагностика снимков",
      ZH: "红外线显影、CT断层成像与数字化高分辨摄片"
    }
  },
  {
    id: "spec-21",
    key: "genetics",
    iconName: "Dna",
    name: { EN: "Genetics (exceptional)", RU: "Генетика (исключение)", ZH: "基因医学科（特设）" },
    description: {
      EN: "DNA counseling, hereditary risk factors and sequencing",
      RU: "ДНК консультации, генетическая наследственность и сиквенирование",
      ZH: "家族遗传疾病易感性分析、DNA定序及染色体基因组筛查"
    }
  },
  {
    id: "spec-22",
    key: "infectiology",
    iconName: "ShieldAlert",
    name: { EN: "Infectiology", RU: "Инфекционология", ZH: "传染病科" },
    description: {
      EN: "Infectious illnesses, bacterial outbreaks & isolation care",
      RU: "Инфекционные заболевания, бактериологические вспышки",
      ZH: "对急性重症传染病源、顽固性真菌感染的防治工作"
    }
  },
  {
    id: "spec-23",
    key: "virology",
    iconName: "Activity",
    name: { EN: "Virology", RU: "Вирусология", ZH: "病毒学" },
    description: {
      EN: "Viral mutations, antiviral therapy and preventative antibodies",
      RU: "Вирусные мутации, противовирусная терапия и вакцины",
      ZH: "机体流感变异、新型重大突发病毒防护和防御免疫"
    }
  },
  {
    id: "spec-24",
    key: "microbiology",
    iconName: "Activity",
    name: { EN: "Microbiology", RU: "Микробиология", ZH: "微生物学科" },
    description: {
      EN: "Pathogen cellular studies & targeted biological cures",
      RU: "Клеточные исследования возбудителей болезней",
      ZH: "微生态抗药致病菌抗生素药物敏感性试验"
    }
  },
  {
    id: "spec-25",
    key: "pharmacology",
    iconName: "Pill",
    name: { EN: "Pharmacology", RU: "Фармакология", ZH: "临床药理科" },
    description: {
      EN: "Medication recipes, pharmacy checks & drug interactions",
      RU: "Рецептурное дозирование лекарств и сочетаемость",
      ZH: "抗排异、高阶病理治疗中的安全给药和相互作用复审"
    }
  },
  {
    id: "spec-26",
    key: "pathology",
    iconName: "Activity",
    name: { EN: "Pathology", RU: "Патология", ZH: "病理科" },
    description: {
      EN: "Biopsy, cell structure diagnostics & clinical lab reports",
      RU: "Анализ биоматериалов, биопсия клеток, лабораторные отчеты",
      ZH: "手术原位活检显微剖析、分子和细胞变性形态诊断"
    }
  },
  {
    id: "spec-27",
    key: "toxicology",
    iconName: "Skull",
    name: { EN: "Toxicology", RU: "Токсикология", ZH: "毒理学科" },
    description: {
      EN: "Chemical detoxications, poison remedies & urgent blood filtering",
      RU: "Химическая детоксикация организма, лечение отравлений",
      ZH: "环境和工业粉尘、毒物蓄积临床洗消及机体毒物排出方案"
    }
  }
];

export const standardTimeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00"
];

// Helper to generate a random schedule for any date
export function generateDaySlots(): TimeSlot[] {
  const patientNames = ["David L.", "Sophia M.", "Alex K.", "Anna S.", "Chen G.", "Fatima Z.", "Dmitry P.", "Li W."];
  return standardTimeSlots.map(time => {
    const isBooked = Math.random() < 0.35;
    return {
      time,
      isBooked,
      bookedBy: isBooked ? patientNames[Math.floor(Math.random() * patientNames.length)] : null
    };
  });
}

// Generate schedule map for next 5 days
export function generateInitialSchedule() {
  const dates = getNext5Days();
  const schedule: { [dateStr: string]: TimeSlot[] } = {};
  dates.forEach(d => {
    schedule[d] = generateDaySlots();
  });
  return schedule;
}

export function getNext5Days(): string[] {
  const dates: string[] = [];
  const today = new Date();
  for (let i = 0; i < 5; i++) {
    const nextDate = new Date(today);
    nextDate.setDate(today.getDate() + i);
    const yyyy = nextDate.getFullYear();
    const mm = String(nextDate.getMonth() + 1).padStart(2, '0');
    const dd = String(nextDate.getDate()).padStart(2, '0');
    dates.push(`${yyyy}-${mm}-${dd}`);
  }
  return dates;
}

// Generation names pools to create exactly 5 doctors for each category deterministically
const maleFirstNames = ["Robert", "Jasur", "Farrux", "Alexander", "Sardor", "Chen", "Dmitry", "Davron", "John", "Murod", "Aleksey", "Ulugbek", "Abror", "Michael", "David", "Siroj", "Dilshod", "Alisher", "Anvar", "Sanjar"];
const femaleFirstNames = ["Elena", "Amina", "Lola", "Shaxnoza", "Malika", "Zilola", "Sophia", "Anna", "Madina", "Sevara", "Nargiza", "Dilnoza", "Saida", "Guli", "Kamola", "Feruza", "Rayhon", "Laylo", "Zuhra"];
const lastNames = ["Chen", "Rustamova", "Petrova", "Alimov", "Wilson", "Karimov", "Toshov", "Umarova", "Kamalov", "Olimov", "Sokolov", "Abdullayev", "Ibragimov", "Yusupov", "Raximov", "Xasanov", "Sattorov", "Nazarov", "Smith", "Ivanov", "Kovalev", "Azimov"];

const specialtyDetails: {
  [key: string]: {
    titles: string[],
    abouts: string[]
  }
} = {
  cardiology: {
    titles: ["Senior Cardiologist", "Cardiac Surgeon", "Electro-Physiologist", "Preventative Heart Consultant", "Clincial Cardiologist"],
    abouts: ["Expert in valve replacement and hypertension.", "Focuses on arterial corrections and bypass care.", "Specialist in cardiac pacing and rhythm control.", "Dedicated to dietary heart stroke prevention and diet.", "Clinical expert in myocardial infarction recovery."]
  },
  neurology: {
    titles: ["Chief Neurologist", "Diagnostic Neuroscientist", "Migraine specialist", "Senior Neurologist", "Neuropathy Specialist"],
    abouts: ["Provides modern diagnostic EEG and migraine controls.", "Cures early systemic dementia and cognitive block.", "Expert in nerve pain blockages and root solutions.", "Focuses on spinal reflex issues and rehabilitation.", "Dedicated to sleep neurological disorders."]
  },
  gastroenterology: {
    titles: ["Chief Gastroenterologist", "Endoscopy Specialist", "Liver Hepatologist", "Intestinal Therapist", "Pediatric Gastrologist"],
    abouts: ["Focuses on acid reflux treatments, ulcers & irritable bowel solutions.", "Advanced surgical expert in gastroenterological diagnostics.", "Dedicated specialist in hepatitis and non-alcoholic fatty liver.", "Specialist in microbiome restoration and gut healing.", "Focuses on youth dietary allergies and stomach pains."]
  },
  pulmonology: {
    titles: ["Lead Pulmonologist", "Respiratory Surgeon", "Asthma & Allergy Specialist", "Sleep Apnea Clinician", "Thoracic Specialist"],
    abouts: ["Specializes in diagnostic spirometry, asthma and respiratory care.", "Expert in curing chronic obstructive pulmonary disease (COPD).", "Dedicated to lung tissue inflammation and modern inhaler plans.", "Treats complex sleep-related breathing syndromes.", "Conducts advanced respiratory and thoracic scans."]
  },
  nephrology: {
    titles: ["Senior Nephrologist", "Dialysis Specialist", "Glomerular Clinician", "Renal Transplant Consultant", "Pediatric Nephrologist"],
    abouts: ["Dedicated to treating chronic kidney failures and arterial health.", "Leading expert in peritoneal and hemodialysis machine control.", "Focuses on kidney filter inflammations and systemic lupus.", "Coordinates post-surgery organ adaptation diagnostics.", "Maintains chemical balance and pediatric active kidney cures."]
  },
  endocrinology: {
    titles: ["Chief Endocrinologist", "Diabetes Specialist", "Thyroid Clinician", "Metabolic Therapist", "Hormonal Health Consultant"],
    abouts: ["Specialist in autoimmune thyroiditis and insulin pumps.", "Dedicated to clinical obesity and metabolic syndrome control.", "Focuses on hormone replacement and dynamic health balance.", "Develops customized diets to normalize sugar indicators.", "Consults on hormonal causes of pediatric growth delays."]
  },
  hematology: {
    titles: ["Lead Hematologist", "Anemia Clinician", "Coagulation Specialist", "Leukemia Consultant", "Hemostasiologist"],
    abouts: ["Specialist in rare iron deficiencies and bone marrow diagnostics.", "Cures hemoglobin disorders and blood count abnormalities.", "Focuses on deep vein thrombosis and platelet disorders.", "Assists in oncological blood treatment and safety.", "Expert in hereditary bleeding and clotting factors."]
  },
  rheumatology: {
    titles: ["Chief Rheumatologist", "Arthritis Clinician", "Connective Tissue Specialist", "Juvenile Autoimmune Expert", "Gout Specialist"],
    abouts: ["Treats severe rheumatoid arthritis and modern biological agents.", "Expert in spine inflammation, lupuses and joint recovery.", "Provides customized exercises for progressive tissue recovery.", "Helps diagnostic detection of childhood joint disorders.", "Specialist in crystalline uric-acid joint deposits."]
  },
  dermatology: {
    titles: ["Chief Dermatologist", "Acne Specialist", "Dermatopathologist", "Cosmetic Skin Consultant", "Psoriasis Clinician"],
    abouts: ["Leading expert in acne vulgaris and healthy lipid barrier restoration.", "Conducts digital dermoscopy and early mole screenings.", "Specializes in chronic psoriasis and systemic immune therapies.", "Professional laser surgeon for scar removal and skin healing.", "Focuses on rare contact dermatitis and children's eczema."]
  },
  otolaryngology: {
    titles: ["Lead Otolaryngologist", "ENT Surgeon", "Audiology Consultant", "Sinus Specialist", "Voice & Throat Expert"],
    abouts: ["Specializes in hearing restorations, sinusitis & adenoid removals.", "Treats vertigo, chronic tinnitus, and inner ear blocks.", "Advanced surgeon for middle-ear reconstruction.", "Provides root diagnostic solutions for persistent snoring.", "Rehabilitates vocal cords and throat nerve functions."]
  },
  ophthalmology: {
    titles: ["Lead Eye Surgeon", "Ophthalmoscopist", "Glaucoma Specialist", "Retinal Consultant", "Laser Correction Surgeon"],
    abouts: ["Over 2,000 laser corneal refractions and astigmatism corrections.", "Specialist in early glaucoma diagnostics and vitreous care.", "Focuses on diabetic retinopathy and vascular safety.", "Expert in pediatric vision correction and lazy-eye patching.", "Provides advanced optical lens and cataract implants."]
  },
  stomatology: {
    titles: ["Senior Dental Surgeon", "Orthodontic Consultant", "Cosmetic Dentist", "Periodontist", "Endodontist"],
    abouts: ["Specialist in complex implants and oral reconstructive surgeries.", "Corrects bite abnormalities using advanced transparent aligners.", "Provides ultra-modern direct composite dental restorations.", "Treats gums and cures deep root canals painlessly under microscope.", "Focuses on preventive pediatric dentistry and hygiene."]
  },
  oncology: {
    titles: ["Chief Oncologist", "Chemotherapy Specialist", "Oncosurgeon", "Radiation Specialist", "Immunotherapy Lead Consultant"],
    abouts: ["Dedicated to early stage tumor markers detecting and scans.", "Specialist in targeted molecular cancer treatment protocols.", "Surgical removal specialist with cosmetic preservation mindset.", "Designs highly localized stereotactic radiotherapy plans.", "Coordinates advanced clinical cellular vaccine therapy trials."]
  },
  immunology: {
    titles: ["Chief Immunologist", "Immunotherapy Clinician", "Vaccine Consultant", "Immunodeficiency Analyst", "Autoimmune Clinician"],
    abouts: ["Designs custom protocols for primary immunodeficiency diseases.", "Focuses on restoring dynamic immune protection naturally.", "Expert in vaccine safety, adaptation, and antibody checks.", "Treats multi-system chronic fatigue and inflammatory states.", "Specializes in modern T-cell diagnostics and biology."]
  },
  allergology: {
    titles: ["Lead Allergist", "Food Allergy Specialist", "Contact Dermatitis Analyst", "Eczema Specialist", "Pediatric Allergist"],
    abouts: ["Conducts comprehensive skin patch tests for 120 elements.", "Expert in curing chronic asthma flareups and hives.", "Develops gradual desensitization therapy for grass pollens.", "Assists in removing chronic digestive allergies.", "Designs children-safe allergen avoidance environments."]
  },
  gynecology: {
    titles: ["Chief Obstetrician/Gynecologist", "Prenatal Care Specialist", "Reproductive Consultant", "Endocrine Gynecologist", "Minimally Invasive Surgeon"],
    abouts: ["Expert in managing pregnancies and safe natural deliveries.", "Focuses on maternal health, diagnostic fetal monitoring and checkups.", "Assists couples in resolving complex fertility and hormonal blocks.", "Specializes in reproductive endocrinology and wellness.", "Conducts advanced gynecological laparoscopic procedures."]
  },
  pediatrics: {
    titles: ["Lead Pediatrician", "Infant Specialist", "Child Wellness Consultant", "Pediatric Dietician", "Youth Allergy Specialist"],
    abouts: ["Monitors newborn physical stats and milestones with love.", "Focuses on infant immunizations, gentle cold and flu therapies.", "Dedicated to childhood allergy prevention and vaccine schedules.", "Designs customized nutrition diets for physical activity.", "Specialist in gentle, child-friendly diagnostics."]
  },
  neurosurgery: {
    titles: ["Chief Neurosurgeon", "Spinal Column Specialist", "Vascular Neurosurgeon", "Minimally Invasive Neurosurgeon", "Brain Tumor Specialist"],
    abouts: ["Specialist in micro-surgical tumor resections and safety.", "Expert in correcting herniated discs, vertebral fractures and pain.", "Reconstructs cerebral blood vessels after acute stroke traumas.", "Focuses on keyhole endoscopic skull-base neurosurgeries.", "Maintains nervous conduction pathways with precision."]
  },
  rehabilitology: {
    titles: ["Chief Rehabilitologist", "Physical Therapy Specialist", "Kinesiotherapist", "Neurological Recovery Consultant", "Sport Injury Expert"],
    abouts: ["Coordinates post-operative physical rehab for rapid joint recovery.", "Restores motor function and gait balance after stroke traumas.", "Specializes in therapeutic massage and reflex spinal exercises.", "Expert in ergonomic adaptations and active muscle training.", "Helps athletes return to peak fitness using biofeedback."]
  },
  radiology: {
    titles: ["Lead Radiologist", "MRI Specialist", "Ultrasonic Diagnostics Lead", "CT Diagnostics Expert", "Contrast Agent Analyst"],
    abouts: ["Conducts high-field MRI scans with detailed tissue analysis.", "Expert in three-dimensional computer tomography reconstruction.", "Provides high-resolution ultrasound of internal organs.", "Specializes in early recognition of micro-tumors.", "Ensures minimal radiation exposure across all imaging scans."]
  },
  genetics: {
    titles: ["Senior Genetics Counselor", "DNA Sequencing Specialist", "Hereditary Oncology Consultant", "Chromosomal Analyst", "Pharmacogenetic Expert"],
    abouts: ["Provides high-precision counseling on hereditary risk factor maps.", "Interprets whole-exome sequencing and rare DNA mutations.", "Helps families prepare safe pregnancies via genetic testing.", "Analyzes genetic response capabilities to specific medications.", "Dedicated to researching chromosomal anomalies and genomes."]
  },
  infectiology: {
    titles: ["Chief Infectiologist", "Bacterial Disease Clinician", "Epidemic Prophylaxis Expert", "Tropical Illness Specialist", "Chronic Infection Consultant"],
    abouts: ["Provides targeted solutions for persistent antibiotic-resistant bacteria.", "Expert in viral hepatitis, sepsis, and specialized quarantine care.", "Designs protective preventive strategies against regional outbreaks.", "Consults on travel-related parasitic and tropical infections.", "Maintains robust cell-mediated defense recovery plans."]
  },
  virology: {
    titles: ["Senior Virologist", "Antiviral Therapy Advisor", "Viral Pathology Analyst", "Preventive Vaccine Expert", "Hepatitis Specialist"],
    abouts: ["Researches viral evolution, RNA/DNA strain variations and treatment.", "Monitors vaccine antibodies response and efficacy over years.", "Designs custom therapeutic schemes for active phase viral diseases.", "Expert in cytomegalovirus and herpesvirus therapies.", "Develops modern molecular diagnostic tracking patterns."]
  },
  microbiology: {
    titles: ["Lead Microbiologist", "Mycology Specialist", "Cellular Pathogen Analyst", "Bacteriophage Clinician", "Lab Diagnosis Expert"],
    abouts: ["Translates complex cellular lab results into actionable treatments.", "Leading expert in rare fungal species and diagnostic mycology.", "Designs highly targeted bacteriophage therapeutic protocols.", "Consults on systemic gut microflora imbalance correction.", "Enhances accuracy of cell culture sensitivity screenings."]
  },
  pharmacology: {
    titles: ["Lead Pharmacologist", "Clinical Drug Consultant", "Drug-Interaction Expert", "Recipe Safety Specialist", "Therapeutic Dose Advisor"],
    abouts: ["Ensures absolute medical safety by cross-checking drug interactions.", "Determines precise optimal daily dosages based on genetic markers.", "Advises clinical physicians on the latest antiviral molecules.", "Reviewer of medication intake routines for elderly patients.", "Expert in avoiding side effects and pharmaceutical synergy."]
  },
  pathology: {
    titles: ["Chief Pathologist", "Histopathology Specialist", "Cytopathologist", "Biopsy Diagnostics Lead", "Molecular Tissue Analyst"],
    abouts: ["Analyzes tissue biopsies under high-magnification microscopy.", "Determines malignancy indicators with absolute histopathological precision.", "Specializes in rapid frozen-section intraoperative diagnosis.", "Expert in cellular smear diagnostics and inflammatory markers.", "Prepares comprehensive molecular histological reports."]
  },
  toxicology: {
    titles: ["Chief Toxicologist", "Chemical Detox Expert", "Poison Action Clinician", "Urgent Blood Filtering Lead", "Industrial Toxins Consultant"],
    abouts: ["Leads rapid detoxification after acute toxic poisoning accidents.", "Expert in administering specific antidotes and urgent stomach washing.", "Coordinates hemodialysis for quick chemical toxin extraction.", "Advises on safety in industrial and heavy metal environments.", "Implements specialized therapies for respiratory poison damage."]
  }
};

// Deterministic doctor generator to create exactly 5 doctors for each specialty
export const initialDoctors: Doctor[] = specialties.flatMap((spec, specIdx) => {
  const specKey = spec.key;
  const specDetails = specialtyDetails[specKey] || {
    titles: ["Senior Consultant", "Resident Physician", "Associate Specialist", "Medical Analyst", "Staff Practitioner"],
    abouts: ["Expertise in general internal structures and clinical care.", "Dedicated to preventive wellness and accurate diagnostics.", "Maintains detailed treatment records and ensures recovery.", "Provides friendly counseling for complete patient recovery.", "Conducts advanced physical diagnostics for patients."]
  };

  return Array.from({ length: 5 }).map((_, index) => {
    const isMale = (specIdx * 5 + index) % 2 === 0;
    const namePool = isMale ? maleFirstNames : femaleFirstNames;
    
    // Deterministic selection using indices so lists don't rotate on simple renders
    const firstName = namePool[(specIdx * 3 + index * 7) % namePool.length];
    const lastName = lastNames[(specIdx * 5 + index * 11) % lastNames.length];
    const fullname = `Dr. ${firstName} ${lastName}`;
    
    const exp = 7 + ((specIdx * 3 + index * 4) % 19); // 7 to 25 yrs
    const rating = parseFloat((4.6 + ((specIdx + index * 3) % 5) * 0.1).toFixed(1)); // 4.6 to 5.0
    const reviews = 50 + ((specIdx * 7 + index * 13) % 200);
    const statusIdx = (specIdx * 2 + index) % 5;
    const isOnline = statusIdx !== 0; // ~80% online

    const localTitle = specDetails.titles[index % specDetails.titles.length];
    const localAbout = specDetails.abouts[index % specDetails.abouts.length];

    const avatarId = (specIdx * 5 + index) % 70;
    const avatarUrl = isMale 
      ? `https://xsgames.co/randomusers/assets/avatars/male/${avatarId % 50}.jpg`
      : `https://xsgames.co/randomusers/assets/avatars/female/${avatarId % 50}.jpg`;

    // Localized labels
    const localizedTitle = {
      EN: localTitle,
      RU: localTitle === "Senior Cardiologist" ? "Старший кардиолог" :
          localTitle === "Chief Neurologist" ? "Главный невролог" : 
          localTitle === "Chief Gastroenterologist" ? "Главный гастроэнтеролог" : 
          localTitle === "Lead Pulmonologist" ? "Ведущий пульмонолог" :
          localTitle === "Senior Nephrologist" ? "Старший нефролог" :
          localTitle === "Chief Endocrinologist" ? "Главный эндокринолог" :
          localTitle === "Lead Hematologist" ? "Ведущий гематолог" :
          localTitle === "Chief Rheumatologist" ? "Главный ревматолог" :
          localTitle === "Chief Dianostician" ? "Главный диагност" :
          localTitle === "Chief Dermatologist" ? "Главный дерматолог" :
          localTitle === "Lead Otolaryngologist" ? "Ведущий отоларинголог" :
          localTitle === "Lead Eye Surgeon" ? "Ведущий офтальмохирург" :
          localTitle === "Senior Dental Surgeon" ? "Старший стоматолог-хирург" :
          localTitle === "Chief Oncologist" ? "Главный онколог" :
          localTitle === "Chief Immunologist" ? "Главный иммунолог" :
          localTitle === "Lead Allergist" ? "Ведущий аллерголог" :
          localTitle === "Chief Obstetrician/Gynecologist" ? "Главный гинеколог" :
          localTitle === "Lead Pediatrician" ? "Ведущий педиатр" :
          localTitle === "Chief Neurosurgeon" ? "Главный нейрохирург" :
          localTitle === "Chief Rehabilitologist" ? "Главный реабилитолог" :
          localTitle === "Lead Radiologist" ? "Ведущий рентгенолог" :
          localTitle === "Senior Genetics Counselor" ? "Старший генетик-консультант" :
          localTitle === "Chief Infectiologist" ? "Главный инфекционист" :
          localTitle === "Senior Virologist" ? "Старший вирусолог" :
          localTitle === "Lead Microbiologist" ? "Ведущий микробиолог" :
          localTitle === "Lead Pharmacologist" ? "Ведущий фармаколог" :
          localTitle === "Chief Pathologist" ? "Главный патолог" :
          localTitle === "Chief Toxicologist" ? "Главный токсиколог" : `Специалист по направлению`,
      ZH: `${spec.name.ZH}${index + 1}级主治医师`
    };

    const localizedAbout = {
      EN: localAbout,
      RU: "Опытный специалист, имеет передовые навыки лечения в соответствии с международными протоколами и практиками. " + localAbout,
      ZH: `该专家在${spec.name.ZH}诊疗领域拥有多年丰富的临床医学实践经历。`
    };

    return {
      id: `doc-${specIdx + 1}-${index + 1}`,
      name: fullname,
      specialtyKey: specKey,
      avatarUrl,
      rating,
      reviewsCount: reviews,
      experienceYears: exp,
      title: localizedTitle,
      about: localizedAbout,
      status: isOnline ? "online" : "offline",
      slots: generateInitialSchedule()
    } as Doctor;
  });
});

export const randomPatients = [
  "Adham Toshov", "Zilola Alimova", "Sardor Karimov", "Michael Schmidt", "Yuki Sato",
  "Oleg Smirnov", "Dina Petrova", "Zuxra Umarova", "Dildora Kamalova", "Khurshid B.",
  "George W.", "Muxabbat Y.", "Nilufar X.", "Wang Yong", "Li Jun", "Sherzod Mirzayev"
];
