export interface ProgramData {
  id: string;
  name: string;
  degreeType: string;
  faculty: string;
  department: string;
  eligibility: string;
  minPercentage: number;
  duration: string;
  challanFee: number;
  morningFee1st: number;
  morningFeeTotal: number;
  afternoonFee1st?: number;
  afternoonFeeTotal?: number;
}

export interface StaffProfile {
  name: string;
  designation: string;
  email: string;
  address: string;
  qualification?: string;
}

// Add this to universityData.ts
export const OFFICIAL_LINKS = {
  ADMISSIONS: {
    PORTAL: 'https://ul.edu.pk/admissions',
    SCHEDULE: 'https://ul.edu.pk/page/Admission-Schedule',
    MERIT_LIST: 'https://ul.edu.pk/program_merit_list',
    HOW_TO_APPLY: 'https://ul.edu.pk/page/How-to-Apply',
    CHALLAN: 'https://ul.edu.pk/challan',
  },
  FACULTIES: {
    COMPUTING: 'https://ul.edu.pk/faculty-detail/MTIwNA==/faculty-of-computing-engineering',
    VETERINARY: 'https://ul.edu.pk/faculty-detail/MTIwOQ==/faculty-of-veterinary-and-animal-sciences',
    AGRICULTURE: 'https://ul.edu.pk/faculty-detail/MTIwNQ==/faculty-of-agricultural-sciences-and-technology',
    MANAGEMENT: 'https://ul.edu.pk/faculty-detail/MTIwNw==/faculty-of-management-humanities-social-sciences',
    NATURAL_SCIENCES: 'https://ul.edu.pk/faculty-detail/MTIwOA==/faculty-of-natural-sciences',
  },
  FACILITIES: {
    MAIN: 'https://ul.edu.pk/page/Facilities',
    MEDICAL: 'https://ul.edu.pk/page/Medical',
    TRANSPORT: 'https://ul.edu.pk/page/Transport',
    HOSTEL: 'https://ul.edu.pk/page/faculty-hostel',
  },
  ADMINISTRATION: {
    ADMIN: 'https://ul.edu.pk/page/administration'
  }
};

export const FACULTIES = [
  {
    id: 'computing-engineering',
    name: 'Faculty of Computing & Engineering',
    departments: ['Department of Computer Science', 'Department of Information Technology', 'Department of Computer Engineering'],
    icon: 'computer',
    description: 'Dedicated to excellence in computing, engineering, and emerging technologies. Focused on hands-on learning, research, and professional development aligned with HEC and PEC/NCEAC standards.'
  },
  {
    id: 'veterinary-animal-sciences',
    name: 'Faculty of Veterinary and Animal Sciences',
    departments: ['Department of Pathobiology', 'Department of Livestock and Poultry Sciences', 'Department of Clinical Sciences', 'Department of Biosciences'],
    icon: 'pets',
    description: 'Committed to excellence in veterinary education, research, animal healthcare, and public health. Prepares students for careers in livestock development and food security.'
  },
  {
    id: 'agricultural-sciences',
    name: 'Faculty of Agricultural Sciences and Technology',
    departments: ['Department of Plant Production & Biotechnology', 'Department of Horticulture & Plant Pathology', 'Department of Entomology & Food Science'],
    icon: 'eco',
    description: 'A center of excellence in agricultural education, research, and innovation, focusing on sustainable crop production, crop protection, and agricultural technology.'
  },
  {
    id: 'management-humanities-social',
    name: 'Faculty of Management, Humanities & Social Sciences',
    departments: ['Department of Economics & Business Administration', 'Department of Behavioral Sciences', 'Department of Islamic Studies and Languages'],
    icon: 'groups',
    description: 'Dedicated to developing the next generation of leaders, social scientists, and language scholars, fostering critical thinking, ethical decision-making, and communication.'
  },
  {
    id: 'natural-sciences',
    name: 'Faculty of Natural Sciences',
    departments: ['Department of Botany', 'Department of Chemistry', 'Department of Mathematics', 'Department of Physics', 'Department of Zoology'],
    icon: 'science',
    description: 'Fosters scientific excellence through core physical, mathematical and biological sciences, preparing students with strong analytical skills and experimental research capabilities.'
  }
];

export const PROGRAMS: ProgramData[] = [
  // Faculty of Computing & Engineering
  {
    id: 'bs-cs',
    name: 'BS Computer Science',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Computing & Engineering',
    department: 'Department of Computer Science',
    eligibility: 'Intermediate (HSSC) or equivalent qualification with Mathematics and at least 50% marks (ICS, Pre-Engineering, or equivalent).',
    minPercentage: 50,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 41800,
    morningFeeTotal: 343991, // Sum of 1st-8th semesters
    afternoonFee1st: 49800,
    afternoonFeeTotal: 507429
  },
  {
    id: 'bs-ai',
    name: 'BSCS Artificial Intelligence',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Computing & Engineering',
    department: 'Department of Computer Science',
    eligibility: 'Intermediate (HSSC) or equivalent qualification with Mathematics and at least 50% marks (ICS, Pre-Engineering, or equivalent).',
    minPercentage: 50,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 41800,
    morningFeeTotal: 343991,
    afternoonFee1st: 49800,
    afternoonFeeTotal: 507429
  },
  {
    id: 'bs-it',
    name: 'BSCS Information Technology',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Computing & Engineering',
    department: 'Department of Information Technology',
    eligibility: 'Intermediate (HSSC) or equivalent qualification with Mathematics and at least 50% marks (ICS, Pre-Engineering, or equivalent).',
    minPercentage: 50,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 41800,
    morningFeeTotal: 343991,
    afternoonFee1st: 49800,
    afternoonFeeTotal: 507429
  },
  {
    id: 'bs-ds',
    name: 'BSCS Data Science',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Computing & Engineering',
    department: 'Department of Information Technology',
    eligibility: 'Intermediate (HSSC) or equivalent qualification with Mathematics and at least 50% marks (ICS, Pre-Engineering, or equivalent).',
    minPercentage: 50,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 41800,
    morningFeeTotal: 343991,
    afternoonFee1st: 49800,
    afternoonFeeTotal: 507429
  },

  // Faculty of Veterinary & Animal Sciences
  {
    id: 'bs-poultry',
    name: 'BS Poultry Sciences',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Veterinary and Animal Sciences',
    department: 'Department of Livestock and Poultry Sciences',
    eligibility: 'F.Sc. (Pre-Medical) or equivalent qualification with at least 50% marks.',
    minPercentage: 50,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 310158,
    afternoonFee1st: 44800,
    afternoonFeeTotal: 422045
  },
  {
    id: 'bs-dairy',
    name: 'BS Dairy Technology',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Veterinary and Animal Sciences',
    department: 'Department of Livestock and Poultry Sciences',
    eligibility: 'F.Sc. (Pre-Medical) or equivalent with at least 50% marks.',
    minPercentage: 50,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 310158,
  },
  {
    id: 'bs-microbiology',
    name: 'BS Microbiology',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Veterinary and Animal Sciences',
    department: 'Department of Pathobiology',
    eligibility: 'F.Sc. (Pre-Medical) or equivalent with at least 50% marks.',
    minPercentage: 50,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 310158,
    afternoonFee1st: 44800,
    afternoonFeeTotal: 422045
  },
  {
    id: 'diploma-lad',
    name: 'Livestock Assistant Diploma (LAD)',
    degreeType: 'Diploma (2-Years)',
    faculty: 'Faculty of Veterinary and Animal Sciences',
    department: 'Department of Livestock and Poultry Sciences',
    eligibility: 'Matric or equivalent with Science, at least 45% marks.',
    minPercentage: 45,
    duration: '2 Years',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 69200,
    afternoonFee1st: 42800,
    afternoonFeeTotal: 83910
  },

  // Faculty of Agricultural Sciences
  {
    id: 'bsc-agri',
    name: 'B.Sc. (Hons) Agriculture',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Agricultural Sciences and Technology',
    department: 'Faculty of Agricultural Sciences and Technology',
    eligibility: 'F.Sc. (Pre-Medical or Pre-Engineering) or equivalent qualification with at least 50% marks.',
    minPercentage: 50,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 310158,
    afternoonFee1st: 44800,
    afternoonFeeTotal: 422045
  },
  {
    id: 'bs-food-tech',
    name: 'BS Food Science & Technology',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Agricultural Sciences and Technology',
    department: 'Department of Entomology & Food Science',
    eligibility: 'F.Sc. (Pre-Medical) with at least 50% marks.',
    minPercentage: 50,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 310158,
    afternoonFee1st: 44800,
    afternoonFeeTotal: 422045
  },
  {
    id: 'bs-biotech',
    name: 'BS Biotechnology',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Agricultural Sciences and Technology',
    department: 'Department of Plant Production & Biotechnology',
    eligibility: 'Intermediate (HSSC) or equivalent in Pre-Medical, Pre-Engineering, or ICS with at least 50% marks.',
    minPercentage: 50,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 310158,
    afternoonFee1st: 44800,
    afternoonFeeTotal: 422045
  },

  // Faculty of Management, Humanities & Social Sciences
  {
    id: 'bs-economics',
    name: 'BS Economics',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    department: 'Department of Economics & Business Administration',
    eligibility: 'Intermediate or equivalent with at least 45% marks.',
    minPercentage: 45,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 31800,
    morningFeeTotal: 268601,
    afternoonFee1st: 39800,
    afternoonFeeTotal: 369800
  },
  {
    id: 'bs-bba',
    name: 'BBA',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    department: 'Department of Economics & Business Administration',
    eligibility: 'Intermediate or equivalent with at least 45% marks.',
    minPercentage: 45,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 310158,
    afternoonFee1st: 44800,
    afternoonFeeTotal: 422045
  },
  {
    id: 'bs-public-admin',
    name: 'BS Public Admin. & Governance',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    department: 'Department of Economics & Business Administration',
    eligibility: 'Intermediate or equivalent with at least 45% marks.',
    minPercentage: 45,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 310158,
    afternoonFee1st: 44800,
    afternoonFeeTotal: 422045
  },
  {
    id: 'bs-ir',
    name: 'BS International Relations',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    department: 'Department of Economics & Business Administration',
    eligibility: 'Intermediate or equivalent with at least 45% marks.',
    minPercentage: 45,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 31800,
    morningFeeTotal: 268601,
    afternoonFee1st: 39800,
    afternoonFeeTotal: 369800
  },
  {
    id: 'bs-english',
    name: 'BS English',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    department: 'Department of Islamic Studies and Languages',
    eligibility: 'Intermediate or equivalent with at least 45% marks.',
    minPercentage: 45,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 31800,
    morningFeeTotal: 268601,
    afternoonFee1st: 39800,
    afternoonFeeTotal: 369800
  },
  {
    id: 'bs-psychology',
    name: 'BS Applied Psychology',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    department: 'Department of Behavioral Sciences',
    eligibility: 'Intermediate or equivalent with at least 45% marks.',
    minPercentage: 45,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 31800,
    morningFeeTotal: 268601,
    afternoonFee1st: 39800,
    afternoonFeeTotal: 369800
  },
  {
    id: 'bs-education',
    name: 'BS Education',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    department: 'Department of Behavioral Sciences',
    eligibility: 'Intermediate or equivalent with at least 45% marks.',
    minPercentage: 45,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 31800,
    morningFeeTotal: 268601,
    afternoonFee1st: 39800,
    afternoonFeeTotal: 369800
  },

  // Faculty of Natural Sciences
  {
    id: 'bs-botany',
    name: 'BS Botany',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Natural Sciences',
    department: 'Department of Botany',
    eligibility: 'F.Sc. or equivalent with at least 50% marks. Upper age limit: 24 years.',
    minPercentage: 50,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 310158,
    afternoonFee1st: 44800,
    afternoonFeeTotal: 422045
  },
  {
    id: 'bs-chemistry',
    name: 'BS Chemistry',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Natural Sciences',
    department: 'Department of Chemistry',
    eligibility: 'F.Sc. or equivalent with at least 50% marks in science group.',
    minPercentage: 50,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 310158,
    afternoonFee1st: 44800,
    afternoonFeeTotal: 422045
  },
  {
    id: 'bs-physics',
    name: 'BS Physics',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Natural Sciences',
    department: 'Department of Physics',
    eligibility: 'Intermediate (HSSC) Pre-Engineering, Pre-Medical, or ICS with Math and at least 50% marks.',
    minPercentage: 50,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 310158,
    afternoonFee1st: 44800,
    afternoonFeeTotal: 422045
  },
  {
    id: 'bs-math',
    name: 'BS Mathematics',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Natural Sciences',
    department: 'Department of Mathematics',
    eligibility: 'F.Sc. Pre-Engineering, ICS, or General Group with Math with at least 45% marks.',
    minPercentage: 45,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 310158,
    afternoonFee1st: 44800,
    afternoonFeeTotal: 422045
  },
  {
    id: 'bs-zoology',
    name: 'BS Zoology',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Natural Sciences',
    department: 'Department of Zoology',
    eligibility: 'F.Sc. Pre-Medical or equivalent with at least 45% marks.',
    minPercentage: 45,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 310158,
    afternoonFee1st: 44800,
    afternoonFeeTotal: 422045
  },
  {
    id: 'bs-env-science',
    name: 'BS Environmental Sciences',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Natural Sciences',
    department: 'Department of Chemistry',
    eligibility: 'F.Sc Pre-Medical, F.Sc Pre-Engineering, or equivalent with at least 50% marks.',
    minPercentage: 50,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 310158,
    afternoonFee1st: 44800
  },
  {
    id: 'bs-se',
    name: 'BS Software Engineering',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Computing & Engineering',
    department: 'Department of Computer Science',
    eligibility: 'Intermediate with Mathematics, Pre-Engineering, ICS or equivalent with at least 50% marks.',
    minPercentage: 50,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 42800,
    morningFeeTotal: 342400,
    afternoonFee1st: 51200,
    afternoonFeeTotal: 409600
  },
  {
    id: 'bs-sociology',
    name: 'BS Sociology',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    department: 'Department of Behavioral Sciences',
    eligibility: 'Intermediate (F.A, F.Sc, ICS, I.Com) or equivalent with at least 45% marks.',
    minPercentage: 45,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 31805,
    morningFeeTotal: 268600
  },
  {
    id: 'bs-sports-science',
    name: 'BS Sports Science and Physical Education',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    department: 'Department of Behavioral Sciences',
    eligibility: 'Intermediate (F.A, F.Sc, ICS, I.Com) or equivalent with at least 45% marks. Candidate must pass the physical fitness test.',
    minPercentage: 45,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 31805,
    morningFeeTotal: 268600
  },
  {
    id: 'bs-urdu',
    name: 'BS Urdu',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    department: 'Department of Islamic Studies and Languages',
    eligibility: 'Intermediate (F.A, F.Sc, ICS, I.Com) or equivalent with at least 45% marks.',
    minPercentage: 45,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 31805,
    morningFeeTotal: 268600
  },
  {
    id: 'bs-islamic-studies',
    name: 'BS Islamic Studies',
    degreeType: 'BS (4-Years)',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    department: 'Department of Islamic Studies and Languages',
    eligibility: 'Intermediate (F.A, F.Sc, ICS, I.Com) or equivalent with at least 45% marks.',
    minPercentage: 45,
    duration: '4 Years (8 Semesters)',
    challanFee: 700,
    morningFee1st: 31805,
    morningFeeTotal: 268600
  },

  // 5th Semesters (ADP)
  {
    id: 'post-adp-bba',
    name: 'POST-ADP (BBA)',
    degreeType: 'POST-ADP (2-Years)',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    department: 'Department of Economics & Business Administration',
    eligibility: 'ADA/ADS/B.Com or equivalent 14 Years degree with at least 45% marks.',
    minPercentage: 45,
    duration: '2 Years (4 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 150000
  },
  {
    id: 'post-adp-biotech',
    name: 'POST-ADP (BIOTECHNOLOGY)',
    degreeType: 'POST-ADP (2-Years)',
    faculty: 'Faculty of Natural Sciences',
    department: 'Department of Biotechnology',
    eligibility: 'ADS or equivalent with relevant biological subjects, min 45% marks.',
    minPercentage: 45,
    duration: '2 Years (4 Semesters)',
    challanFee: 700,
    morningFee1st: 35800,
    morningFeeTotal: 150000
  },
  {
    id: 'post-adp-psychology',
    name: 'POST-ADP (PSYCHOLOGY)',
    degreeType: 'POST-ADP (2-Years)',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    department: 'Department of Behavioral Sciences',
    eligibility: 'ADA/ADS or equivalent with at least 45% marks.',
    minPercentage: 45,
    duration: '2 Years (4 Semesters)',
    challanFee: 700,
    morningFee1st: 31800,
    morningFeeTotal: 130000
  }
];

export const HISTORICAL_MERIT_LISTS = [
  {
    programName: 'BS Computer Science',
    shift: 'Morning',
    quota: 'Open Merit',
    listNumber: '1st Merit List',
    students: [
      { rank: 1, formNo: '5566', name: 'Faizan Ali', fatherName: 'Asghar Ali', matricObt: 1057, matricTotal: 1100, interObt: 510, interTotal: 550, merit: 93.15 },
      { rank: 2, formNo: '5812', name: 'Zuha Javed', fatherName: 'Muhammad Javed Akhtar', matricObt: 1021, matricTotal: 1100, interObt: 500, interTotal: 600, merit: 90.35 },
      { rank: 3, formNo: '5609', name: 'Muhammad Muneeb', fatherName: 'Matloob  Hussain', matricObt: 931, matricTotal: 1100, interObt: 503, interTotal: 600, merit: 88.27 },
      { rank: 4, formNo: '5498', name: 'Izna Rasheed', fatherName: 'Malik Muhammad Rasheed', matricObt: 955, matricTotal: 1100, interObt: 462, interTotal: 550, merit: 84.32 }
    ]
  },
  {
    programName: 'BSCS Artificial Intelligence',
    shift: 'Morning',
    quota: 'Open Merit',
    listNumber: '1st Merit List',
    students: [
      { rank: 1, formNo: '5771', name: 'Areeba Altaf', fatherName: 'Altaf Hussain', matricObt: 1009, matricTotal: 1100, interObt: 463, interTotal: 570, merit: 84.38 },
      { rank: 2, formNo: '5776', name: 'Ayesha Batool', fatherName: 'Muhammad Ajmal', matricObt: 898, matricTotal: 1100, interObt: 434, interTotal: 560, merit: 78.74 },
      { rank: 3, formNo: '5740', name: 'Iqra Arif', fatherName: 'Muhammad  Arif', matricObt: 852, matricTotal: 1100, interObt: 432, interTotal: 560, merit: 77.24 }
    ]
  },
  {
    programName: 'BSCS Information Technology',
    shift: 'Morning',
    quota: 'Open Merit',
    listNumber: '1st Merit List',
    students: [
      { rank: 1, formNo: '5689', name: 'Yousaira Ali', fatherName: 'Hashim Ali', matricObt: 1001, matricTotal: 1100, interObt: 1080, interTotal: 1100, merit: 96.03 },
      { rank: 2, formNo: '5788', name: 'Abrar Hussain', fatherName: 'Muhammad Saeed', matricObt: 1048, matricTotal: 1100, interObt: 1046, interTotal: 1200, merit: 89.60 },
      { rank: 3, formNo: '4461', name: 'Muhammad Idrees', fatherName: 'Abdul Majeed', matricObt: 980, matricTotal: 1100, interObt: 454, interTotal: 550, merit: 83.99 }
    ]
  },
  {
    programName: 'Livestock Assistant Diploma',
    shift: 'Morning',
    quota: 'Open Merit',
    listNumber: '1st Merit List',
    students: [
      { rank: 1, formNo: '5843', name: 'Zahid Abbas', fatherName: 'Ghulam Abbas', matricObt: 1000, matricTotal: 1100, merit: 90.91 },
      { rank: 2, formNo: '5837', name: 'Rehan Waheed', fatherName: 'Waheed Ahmad', matricObt: 890, matricTotal: 1100, merit: 80.91 }
    ]
  }
];

export const ADMINISTRATION = [
  {
    role: 'Vice Chancellor',
    name: 'Prof. Dr. Muhammad Zubair Abu Bakar',
    profile: 'The supreme academic and administrative head of the university, providing visionary leadership, structuring strategic academic programs, securing international research links, and guaranteeing transparent and fair institutional governance.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop',
    email: 'vc@ul.edu.pk',
    phone: '0606-920241 (Direct Line)',
    office: 'Vice Chancellor Secretariat, Main Block, City Campus'
  },
  {
    role: 'Registrar',
    name: 'Dr. Zeshan Hassan',
    profile: 'Acts as the custodian of common seals and academic records. Oversees statutory guidelines, manages HR portfolios, initiates student recruitment compliance processes, and secures regulatory liaisons with the Higher Education Commission (HEC).',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop',
    email: 'registrar@ul.edu.pk',
    phone: '0606-920242 (Ext. 102)',
    office: 'Office of the Registrar, Ground Floor, Admin Block'
  },
  {
    role: 'Treasurer',
    name: 'Muhammad Shoaib Khan',
    profile: 'Oversees the financial integrity and strategic fiscal frameworks of the university. Responsible for drafting annual budgets, managing public and private research grants, supervising tuition invoices, and conducting strict financial audits.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop',
    email: 'treasurer@ul.edu.pk',
    phone: '0606-920243 (Ext. 103)',
    office: 'Treasurer Directorate, First Floor, Admin Block'
  },
  {
    role: 'Controller of Examinations',
    name: 'Dr. Sadia Anjum',
    profile: 'Responsible for direct execution, administration, and transparent evaluation processes. Directs on-time semester result declarations, grades transcript issuance, security verification of transcripts, and conducts official graduation convocation ceremonies.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop',
    email: 'controller.exams@ul.edu.pk',
    phone: '0606-920244 (Ext. 104)',
    office: 'Department of Examinations, Main IT Wing'
  }
];

export const FACILITIES = [
  {
    id: 'medical',
    title: 'Medical Facilitation Center',
    icon: 'medical_services',
    hours: 'Monday to Friday, 8:00 AM – 5:00 PM',
    helpline: '+92-0606-920299',
    contact: 'medical@ul.edu.pk | Phone: 0606-920241',
    description: 'Provides essential on-campus clinical interventions with fully qualified medical officers and nursing staff. Equipped with patient examination beds, basic diagnostic labs, ECG machines, essential vaccinations, emergency oxygen supplies, and a dedicated 24/7 on-campus shift ambulance.',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'library',
    title: 'Central Modern Library',
    icon: 'library_books',
    hours: 'Monday to Friday, 8:30 AM – 4:30 PM',
    contact: 'library@ul.edu.pk | Phone: 0606-920239',
    description: 'A resource-rich learning hub boasting over 25,000 reference books, technical manuals, and complete subscription access to the HEC Digital Library. Features high-speed student Wi-Fi zones, quiet individual study desks, digital catalog indexes, separate newspaper reading rooms, and comfortable group brainstorming booths.',
    imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'transport',
    title: 'Transport & Commuter Facility',
    icon: 'commute',
    hours: 'Monday to Friday, 6:30 AM – 6:00 PM',
    contact: 'transport@ul.edu.pk | Phone: 0606-920247',
    description: 'Connects key outlying towns and routes of Layyah with the City Campus. The extensive campus fleet includes fully air-conditioned and non-AC modern buses running daily under scheduled shifts. Specific gender-segregated routes exist to ensure security and comfortable commutes for all students.',
    incharge: 'Dr. Azhar Abbas Khan (Incharge Transport)',
    imageUrl: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'scholarships',
    title: 'Scholarships & Financial Aid Office',
    icon: 'payments',
    hours: 'Monday to Friday, 9:00 AM – 4:00 PM',
    contact: 'scholarships@ul.edu.pk | Phone: 0606-920240',
    description: 'Acts as a facilitator for equal-opportunity access to high-tier education. Administers various public/private scholarship portfolios, including HEC Need-Based grants, the Punjab Honhaar Scholarship Program (enabling fully-funded tuition support), Punjab Educational Endowment Fund (PEEF), and custom University merit-based concessions.',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'hostels',
    title: 'Student Residence & Hostels',
    icon: 'home',
    hours: '24/7 Wardens on Duty',
    contact: 'hostels@ul.edu.pk | Phone: 0606-920248',
    description: 'Provides secure, comfortable, and gender-segregated residential blocks on-campus for outstation students. Each hostel is equipped with high-speed Internet connections, common recreation rooms, indoor gaming tables, clean reverse-osmosis filtration drinking water, and fully hygienic dinning halls supervised by the Student Nutrition Committee.',
    imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'itlabs',
    title: 'IT & Advanced Computing Labs',
    icon: 'terminal',
    hours: 'Monday to Saturday, 8:00 AM – 8:00 PM',
    contact: 'itlabs@ul.edu.pk | Phone: 0606-920249',
    description: 'State-of-the-art computer labs featuring modern core-i9 computer workstations, high-end Graphics Processing Units (GPUs) for complex Artificial Intelligence and Machine Learning training, high-speed symmetric upload fiber-internet, and licensed developmental software suites supporting engineering coursework.',
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'sports',
    title: 'Sports Field & Gymnasium Complex',
    icon: 'dumbbells',
    hours: 'Daily, 6:00 AM – 9:00 PM',
    contact: 'sports@ul.edu.pk | Phone: 0606-920250',
    description: 'Promotes healthy lifestyle habits with a vast sports stadium supporting cricket tournaments, a certified football ground, and separate athletic tracks. The indoor gymnasium complex is equipped with premium cardio stations, free weights layout, badminton courts, and table tennis zones.',
    imageUrl: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?q=80&w=800&auto=format&fit=crop'
  }
];

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  faculty: string;
  email: string;
  qualification: string;
  researchInterests: string[];
  extension: string;
  photoUrl: string;
}

export interface CampusEvent {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: 'academic' | 'sports' | 'seminar' | 'workshop';
}

export const FACULTY_DIRECTORY: FacultyMember[] = [
  // Faculty of Computing & Engineering
  {
    id: 'f-ali',
    name: 'Dr. Muhammad Ali',
    designation: 'Associate Professor',
    department: 'Department of Computer Science',
    faculty: 'Faculty of Computing & Engineering',
    email: 'muhammad.ali@ul.edu.pk',
    qualification: 'Ph.D. in Computer Science',
    researchInterests: ['Software Engineering', 'System Architecture', 'Information Retrieval'],
    extension: 'Ext. 110',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-shahbaz',
    name: 'Amir Shahbaz',
    designation: 'Lecturer',
    department: 'Department of Computer Science',
    faculty: 'Faculty of Computing & Engineering',
    email: 'amir.shahbaz@ul.edu.pk',
    qualification: 'MS in Computer Science',
    researchInterests: ['Computer Networks', 'Network Security', 'Distributed Systems'],
    extension: 'Ext. 111',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-tariq',
    name: 'Rameez Tariq',
    designation: 'Lecturer',
    department: 'Department of Information Technology',
    faculty: 'Faculty of Computing & Engineering',
    email: 'rameez.tariq@ul.edu.pk',
    qualification: 'MS in Information Technology',
    researchInterests: ['Web Technologies', 'Big Data', 'Database Architectures'],
    extension: 'Ext. 112',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-qadir',
    name: 'Ghulam Qadir',
    designation: 'Lecturer',
    department: 'Department of Computer Engineering',
    faculty: 'Faculty of Computing & Engineering',
    email: 'ghulam.qadir@ul.edu.pk',
    qualification: 'MS in Computer Engineering',
    researchInterests: ['Embedded Systems', 'Microcontrollers', 'Digital Design'],
    extension: 'Ext. 113',
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-bilal',
    name: 'Muhammad Bilal',
    designation: 'Lecturer',
    department: 'Department of Computer Science',
    faculty: 'Faculty of Computing & Engineering',
    email: 'muhammad.bilal@ul.edu.pk',
    qualification: 'MS in Computer Science',
    researchInterests: ['Machine Learning', 'Data Mining', 'Artificial Intelligence'],
    extension: 'Ext. 114',
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-farooq',
    name: 'Rameez Farooq',
    designation: 'Lecturer',
    department: 'Department of Information Technology',
    faculty: 'Faculty of Computing & Engineering',
    email: 'rameez.farooq@ul.edu.pk',
    qualification: 'MS in Information Technology',
    researchInterests: ['Cloud Computing', 'Cybersecurity', 'IT Management'],
    extension: 'Ext. 115',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-paracha',
    name: 'Engr. Dr. Muhammad Faheem Khalil Paracha',
    designation: 'Assistant Professor',
    department: 'Department of Computer Engineering',
    faculty: 'Faculty of Computing & Engineering',
    email: 'faheem.paracha@ul.edu.pk',
    qualification: 'Ph.D. in Computer Engineering',
    researchInterests: ['IoT Architectures', 'Fault-Tolerant Systems', 'Hardware Security'],
    extension: 'Ext. 116',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop'
  },

  // Faculty of Veterinary and Animal Sciences
  {
    id: 'f-asif-raza',
    name: 'Prof. Dr. Muhammad Asif Raza',
    designation: 'Professor & Dean',
    department: 'Department of Clinical Sciences',
    faculty: 'Faculty of Veterinary and Animal Sciences',
    email: 'asif.raza@ul.edu.pk',
    qualification: 'Ph.D. in Veterinary Medicine (Clinics)',
    researchInterests: ['Animal Pathogens', 'Clinical Diagnostics', 'Preventive Veterinary Medicine'],
    extension: 'Ext. 200',
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-azhar-abbas',
    name: 'Dr. Azhar Abbas Khan',
    designation: 'Associate Professor & Chairman',
    department: 'Department of Livestock and Poultry Sciences',
    faculty: 'Faculty of Veterinary and Animal Sciences',
    email: 'azhar.abbas@ul.edu.pk',
    qualification: 'Ph.D. in Animal Breeding and Genetics',
    researchInterests: ['Livestock Breeding', 'Dairy Genetics', 'Poultry Science Management'],
    extension: 'Ext. 201',
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-asif-aziz',
    name: 'Muhammad Asif Aziz',
    designation: 'Assistant Professor',
    department: 'Department of Pathobiology',
    faculty: 'Faculty of Veterinary and Animal Sciences',
    email: 'asif.aziz@ul.edu.pk',
    qualification: 'Ph.D. in Veterinary Microbiology',
    researchInterests: ['Pathogenic Bacteriology', 'Vaccinology', 'Veterinary Immunology'],
    extension: 'Ext. 202',
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop'
  },

  // Faculty of Agricultural Sciences
  {
    id: 'f-umbreen',
    name: 'Dr. Umbreen Shahzad',
    designation: 'Assistant Professor',
    department: 'Department of Plant Production & Biotechnology',
    faculty: 'Faculty of Agricultural Sciences and Technology',
    email: 'umbreen.shahzad@ul.edu.pk',
    qualification: 'Ph.D. in Agriculture (Agronomy)',
    researchInterests: ['Crop Breeding', 'Agricultural Biotechnology', 'Sustainable Agriculture'],
    extension: 'Ext. 308',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-m-amjad',
    name: 'Dr. Muhammad Amjad',
    designation: 'Professor & Chairman',
    department: 'Department of Entomology & Food Science',
    faculty: 'Faculty of Agricultural Sciences and Technology',
    email: 'muhammad.amjad@ul.edu.pk',
    qualification: 'Ph.D. in Entomology',
    researchInterests: ['Insect Ecology', 'Post-Harvest Protection', 'Organic Crops'],
    extension: 'Ext. 301',
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop'
  },

  // Faculty of Management, Humanities & Social Sciences
  {
    id: 'f-zeshan',
    name: 'Dr. Zeshan Hassan',
    designation: 'Associate Professor & Registrar',
    department: 'Department of Economics & Business Administration',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    email: 'zeshan.hassan@ul.edu.pk',
    qualification: 'Ph.D. in Management Sciences',
    researchInterests: ['Statutory Audits', 'Human Resource Planning', 'Institutional Governance'],
    extension: 'Ext. 102',
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-sadia-anjum',
    name: 'Dr. Sadia Anjum',
    designation: 'Associate Professor & COE',
    department: 'Department of Islamic Studies and Languages',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    email: 'sadia.anjum@ul.edu.pk',
    qualification: 'Ph.D. in Islamic Studies',
    researchInterests: ['Islamic Juridical Systems', 'Interfaith Ethics', 'Classical Arab Manuscripts'],
    extension: 'Ext. 104',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-qarni',
    name: 'Muhammad Awais Qarni',
    designation: 'Lecturer',
    department: 'Department of Islamic Studies and Languages',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    email: 'awais.qarni@ul.edu.pk',
    qualification: 'M.Phil in Islamic Studies',
    researchInterests: ['Quranic Exegesis', 'Hadith Literature Studies', 'Islamic History'],
    extension: 'Ext. 405',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-tahira',
    name: 'Tahira Abbas',
    designation: 'Lecturer',
    department: 'Department of Behavioral Sciences',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    email: 'tahira.abbas@ul.edu.pk',
    qualification: 'M.Phil in Applied Psychology',
    researchInterests: ['Educational Counseling', 'Child Psychology', 'Social Diagnostics'],
    extension: 'Ext. 406',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-uqba',
    name: 'Uqba Saeed Ahmad',
    designation: 'Lecturer',
    department: 'Department of Economics & Business Administration',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    email: 'uqba.saeed@ul.edu.pk',
    qualification: 'M.Phil in Economics',
    researchInterests: ['Developmental Microeconomics', 'Socio-Economic Well-being', 'Local Markets'],
    extension: 'Ext. 407',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-amjad-riaz',
    name: 'Amjad Riaz',
    designation: 'Lecturer',
    department: 'Department of Behavioral Sciences',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    email: 'amjad.riaz@ul.edu.pk',
    qualification: 'M.Phil in Physical Education',
    researchInterests: ['Sports Biomechanics', 'Cardio Diagnostics', 'Youth Athletic Planning'],
    extension: 'Ext. 408',
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-faria',
    name: 'Faria Malik',
    designation: 'Lecturer',
    department: 'Department of Islamic Studies and Languages',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    email: 'faria.malik@ul.edu.pk',
    qualification: 'M.Phil in English Linguistics',
    researchInterests: ['Socio-linguistics', 'English Language Pedagogies', 'Grammar Curriculums'],
    extension: 'Ext. 409',
    photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop'
  },

  // Faculty of Natural Sciences
  {
    id: 'f-saira',
    name: 'Saira Aslam',
    designation: 'Assistant Professor',
    department: 'Department of Botany',
    faculty: 'Faculty of Natural Sciences',
    email: 'saira.aslam@ul.edu.pk',
    qualification: 'Ph.D. in Botany',
    researchInterests: ['Plant Taxonomy', 'Floral Biodiversity', 'Algal Biotechnology'],
    extension: 'Ext. 511',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-amna',
    name: 'Amna Noreen',
    designation: 'Lecturer',
    department: 'Department of Chemistry',
    faculty: 'Faculty of Natural Sciences',
    email: 'amna.noreen@ul.edu.pk',
    qualification: 'M.Phil in Organic Chemistry',
    researchInterests: ['Catalytic Extraction', 'Synthesis routes', 'Natural Remedies'],
    extension: 'Ext. 512',
    photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-shakeel',
    name: 'Muhammad Shakeel',
    designation: 'Assistant Professor',
    department: 'Department of Physics',
    faculty: 'Faculty of Natural Sciences',
    email: 'muhammad.shakeel@ul.edu.pk',
    qualification: 'Ph.D. in Physics',
    researchInterests: ['Quantum Dots', 'Thin Film Materials', 'Optics Systems'],
    extension: 'Ext. 513',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-faisal-hafeez',
    name: 'Faisal Hafeez',
    designation: 'Lecturer',
    department: 'Department of Mathematics',
    faculty: 'Faculty of Natural Sciences',
    email: 'faisal.hafeez@ul.edu.pk',
    qualification: 'M.Phil in Applied Mathematics',
    researchInterests: ['Numerical Simulations', 'Complex Analysis', 'Calculus Modelling'],
    extension: 'Ext. 514',
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-iqra-malik',
    name: 'Iqra Ahmad Malik',
    designation: 'Lecturer',
    department: 'Department of Zoology',
    faculty: 'Faculty of Natural Sciences',
    email: 'iqra.malik@ul.edu.pk',
    qualification: 'M.Phil in Zoology',
    researchInterests: ['Environmental Parasitology', 'Aquaculture Studies', 'Eco Systems'],
    extension: 'Ext. 515',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-faisal-shahzad',
    name: 'Dr. Muhammad Faisal Shahzad',
    designation: 'Associate Professor',
    department: 'Department of Physics',
    faculty: 'Faculty of Natural Sciences',
    email: 'faisal.shahzad@ul.edu.pk',
    qualification: 'Ph.D. in Material Sciences',
    researchInterests: ['Nano Semiconductors', 'Advanced Magnetic Alloys', 'Energy Storage'],
    extension: 'Ext. 516',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: 'f-asghar',
    name: 'Dr. Muhammad Asghar',
    designation: 'Assistant Professor',
    department: 'Department of Chemistry',
    faculty: 'Faculty of Natural Sciences',
    email: 'muhammad.asghar@ul.edu.pk',
    qualification: 'Ph.D. in Analytical Chemistry',
    researchInterests: ['Spectrometric Assays', 'Water Safety Diagnostics', 'Inorganic Polymers'],
    extension: 'Ext. 517',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop'
  },

  // Supporting & Coordination Staff
  {
    id: 'f-g-abbas',
    name: 'Ghulam Abbas',
    designation: 'Assistant Registrar (Admissions)',
    department: 'Office of the Registrar',
    faculty: 'Faculty of Management, Humanities & Social Sciences',
    email: 'ghulam.abbas@ul.edu.pk',
    qualification: 'Master of Public Administration',
    researchInterests: ['Academic Registries', 'Student Retention Policies'],
    extension: 'Ext. 105',
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop'
  }
];

export const CAMPUS_EVENTS: CampusEvent[] = [
  {
    id: 'e1',
    name: 'Fall Admissions Information Seminar',
    date: 'September 15, 2026',
    time: '10:00 AM - 12:30 PM',
    location: 'Main Auditorium, City Campus',
    description: 'Detailed guidance session for prospective applicants regarding undergraduate BS programs, dynamic merit calculation guidelines, fee submission schedules, and scholarship offerings.',
    category: 'academic'
  },
  {
    id: 'e2',
    name: 'National Workshop on ML & Deep Learning',
    date: 'September 28, 2026',
    time: '09:00 AM - 04:00 PM',
    location: 'Main IT Block & Computer Lab 3',
    description: 'Hands-on training session organized by the Department of Computer Science. Focuses on practical machine learning models, neural network programming, and state-of-the-art open large language models.',
    category: 'workshop'
  },
  {
    id: 'e3',
    name: 'Annual Sports Gala 2026',
    date: 'October 12, 2026',
    time: '08:30 AM - Late Afternoon',
    location: 'University Sports Field & Gym complex',
    description: 'The premier campus-wide athletics meet. Features cricket tournaments, football matches, track and field races, badminton competitions, and table tennis divisions under standard HEC sports rules.',
    category: 'sports'
  },
  {
    id: 'e4',
    name: 'Livestock & Poultry Exhibition 2026',
    date: 'October 20, 2026',
    time: '10:00 AM - 05:00 PM',
    location: 'College of Veterinary and Animal Sciences Pavilion',
    description: 'Faculty of Veterinary and Animal Sciences hosts an interactive exhibition showcasing advancements in modern cattle and poultry nutrition, pathogen diagnostic kits, and cattle breeding genetics in collaboration with Punjab Livestock Board.',
    category: 'seminar'
  },
  {
    id: 'e5',
    name: 'Seminar on Green Chemistry & Organic Crops',
    date: 'November 05, 2026',
    time: '11:00 AM - 01:00 PM',
    location: 'Faculty of Natural Sciences Lecture Hall A',
    description: 'A joint seminar exploring natural, eco-friendly crop protection chemicals, biodetection of crop pathogens, and standard HEC rules for chemical laboratory diagnostics.',
    category: 'seminar'
  }
];
