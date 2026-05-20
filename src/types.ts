
export interface Course {
  id: string;
  number: number;
  title: string;
  subjects: string[];
  purpose: string;
  studentAge: string;
  duration?: string;
  classSize: string;
  classDuration: string;
  image: string; // New property for course-specific background image
  schedule: {
    days: string;
    sessions: string;
    fee: string;
    foreignFee: string;
  }[];
  category: 'Islamic' | 'Basic' | 'Science';
  topics?: string[]; // For science courses
  biologyTopics?: string[];
  chemistryTopics?: string[];
  physicsTopics?: string[];
}

export const ISLAMIC_COURSES: Course[] = [
  {
    id: 'islamic-1',
    number: 1,
    title: 'Foundation of Islam',
    category: 'Islamic',
    image: '/src/assets/images/foundation_islam_course_1779178390280.png',
    subjects: ['Tajweed', 'Noorani Qaida', 'Nazra', 'Duas and the right behaviours', 'Kalimas', 'Memorization of namaz', '5 pillars of islam'],
    purpose: 'This course helps your child connect with Islam from the heart—learning to read the Qur’an with Tajweed, perform Namaz with confidence, and practice beautiful Islamic manners in daily life.',
    studentAge: '4+ years',
    classSize: 'One-on-one sessions',
    classDuration: 'up to 30 minutes',
    schedule: [
      { days: '4 days/week | Monday to Thursday', sessions: '16 days/month', fee: '5000 pkr', foreignFee: '40 $' },
      { days: '2 days/week | Saturday and Sunday', sessions: '8 days/month', fee: '3000 pkr', foreignFee: '25 $' }
    ]
  },
  {
    id: 'islamic-2',
    number: 2,
    title: 'Mirror of Believer',
    category: 'Islamic',
    image: '/src/assets/images/mirror_believer_course_1779178410725.png',
    subjects: ['Translation of Quran', 'Basic grammar', 'Memorization of Selective Surahs', 'Stories of prophets from Quran', 'Life stories of Hazrat Muhammad(S.A.W.W)'],
    purpose: 'This course nurtures both the mind and heart, guiding learners to live according to the teachings of Islam with knowledge, love, and confidence.',
    studentAge: '7–12 years',
    duration: '2 years',
    classSize: '3–5 students',
    classDuration: '1 hour',
    schedule: [
      { days: 'Monday to Thursday', sessions: '16 days/month', fee: '7000 pkr', foreignFee: '75 $' }
    ]
  },
  {
    id: 'islamic-3',
    number: 3,
    title: 'Living the Quran',
    category: 'Islamic',
    image: '/src/assets/images/living_quran_course_1779178436406.png',
    subjects: ['Tafseer( Basic)', 'Seerat-un-Nabi (S.A.W.W)', 'Exploring Faith and Truth'],
    purpose: 'Designed to deepen learners’ understanding of Islam by exploring the meanings of the Qur’an through Tafseer, and the inspiring life of Prophet Muhammad (S.A.W.W).',
    studentAge: '13 to 19 years (teenage girls)',
    duration: '1 year',
    classSize: '5–10 students',
    classDuration: '1 hour',
    schedule: [
      { days: 'Saturday and Sunday', sessions: '8 days/month', fee: '5000 pkr', foreignFee: '45 $' }
    ]
  },
  {
    id: 'islamic-4',
    number: 4,
    title: 'Guiding Heart: A Mother’s Role in Character Formation',
    category: 'Islamic',
    image: '/src/assets/images/guiding_heart_course_1779178456740.png',
    subjects: ['Tajweed', 'Basic grammar', 'Translation of Quran', 'Tafseer', 'Hadith', 'Seerat-un-Nabi (S.A.W.W)', 'Character Building of Children'],
    purpose: 'The purpose of this course is to educate, inspire, and empower mothers to actively and intentionally nurture strong moral character in their children based on Islamic values.',
    studentAge: '20+ years',
    duration: '2 years',
    classSize: '5–10 students',
    classDuration: '2 hours',
    schedule: [
      { days: 'Saturday and Sunday', sessions: '8 days/month', fee: '9000 pkr', foreignFee: '95 $' }
    ]
  }
];

export const BASIC_COURSES: Course[] = [
  {
    id: 'basic-1',
    number: 1,
    title: 'Kindergarten',
    category: 'Basic',
    image: '/src/assets/images/kindergarten_course_1779178345980.png',
    subjects: ['English', 'Urdu', 'Maths', 'General knowledge', 'Drawing & Art', 'Tarbiyah (kalimas, duas and manners)'],
    purpose: 'Balanced early childhood education that integrates foundational academic skills with Islamic teachings. Mother’s presence is necessary.',
    studentAge: '4+ years',
    duration: '1 year',
    classSize: '3–5 students',
    classDuration: '1 hour',
    schedule: [
      { days: 'Monday to Thursday', sessions: '16 days/month', fee: '5000 pkr', foreignFee: '40 $' }
    ]
  },
  {
    id: 'basic-2',
    number: 2,
    title: 'Foundation of language and maths',
    category: 'Basic',
    image: '/src/assets/images/language_maths_course_1779178370962.png',
    subjects: ['English', 'Urdu', 'Arabic', 'Maths'],
    purpose: 'Designed to build a strong foundation in English, Urdu, Arabic, and Mathematics, empowering learners with essential skills for everyday life.',
    studentAge: '5+ years',
    duration: '2 years',
    classSize: '3–5 students',
    classDuration: '1 hour',
    schedule: [
      { days: 'Monday to Thursday', sessions: '16 days/month', fee: '7000 pkr', foreignFee: '75 $' }
    ]
  }
];

export const SCIENCE_COURSES: Course[] = [
  {
    id: 'science-1',
    number: 1,
    title: 'Primary science',
    category: 'Science',
    image: '/src/assets/images/primary_science_course_1779178477573.png',
    subjects: [], // Topics are more detailed here
    topics: ['Being alive', 'Growing plants', 'Ourselves', 'Materials in my world', 'Pushes and pulls', 'Hearing sounds', 'Going outside', 'Looking at rocks', 'Changing materials', 'Light and dark', 'Electricity', 'The earth and the sun', 'Looking after plants', 'Looking after ourselves', 'Living things', 'Our five senses', 'Investigating materials', 'Forces and movement', 'Humans and animals', 'Living things and environment', 'Solid, liquid and gases', 'Sound', 'Electricity and magnetism', 'Investigating plant growth', 'The life cycle of flowering plants', 'States of matter', 'The way we see things', 'Shadows', 'Earth’s movements', 'Material changes', 'Forces and motion', 'Electrical conductors and insulators'],
    purpose: 'A comprehensive and accelerated learning pathway that enables students to complete six years of foundational science within two years, guided by the light of the Qur’an and Hadith.',
    studentAge: '7 to 10 years',
    duration: '2 years',
    classSize: '3–5 students',
    classDuration: '1 hour',
    schedule: [
      { days: 'Saturday and Sunday', sessions: '8 days/month', fee: '5000 pkr', foreignFee: '40 $' }
    ]
  },
  {
    id: 'science-2',
    number: 2,
    title: 'Secondary science',
    category: 'Science',
    image: '/src/assets/images/secondary_science_course_1779178504285.png',
    subjects: [],
    biologyTopics: ['Cells', 'Grouping and identifying organisms', 'Microorganisms in the environment', 'Respiration', 'Ecosystems', 'Diet and growth', 'Photosynthesis and the carbon cycle', 'Maintaining life', 'Genes and inheritance'],
    chemistryTopics: ['Materials and their structure', 'Properties of materials', 'Changes to materials', 'Materials and cycles on earth', 'Chemical reactions', 'Reactivity', 'Rates of reaction'],
    physicsTopics: ['Forces and energy', 'Earth physics', 'Electricity', 'Light', 'Magnetism', 'Sound and space'],
    purpose: 'Delivers a comprehensive and accelerated curriculum—covering key secondary-level science within one year—while guiding students through the light of the Qur’an and Hadith.',
    studentAge: '9 to 12 years',
    duration: '1 year',
    classSize: '3–5 students',
    classDuration: '1 hour',
    schedule: [
      { days: 'Saturday and Sunday', sessions: '8 days/month', fee: '7000 pkr', foreignFee: '75 $' }
    ]
  }
];
