import { StudentProfile, ApplicationData, ChecklistItem, ProgramType } from '@/types/application';
import { addDays, addMonths } from 'date-fns';

export const mockStudent: StudentProfile = {
  id: 'UTM-2024-12345',
  name: 'Ahmad Bin Abdullah',
  passportNumber: 'A12345678',
  studentPassExpiry: addMonths(new Date(), 2),
  remainingVisaPeriod: 60,
  phoneNumber: '+60 12-345 6789',
  email: 'ahmad.abdullah@graduate.utm.my',
  faculty: 'Faculty of Computing',
  programType: 'research',
  isPhD: true,
};

export const getBaseChecklistItems = (): ChecklistItem[] => [
  {
    id: 'passport',
    title: 'Passport Copy (All Pages)',
    description: 'All pages with visa information (LAST ENTRY STAMP to MALAYSIA). Recommended passport validity: 18 months. 2 pages per photocopy sheet.',
    required: true,
    category: 'universal',
    files: [],
    completed: false,
    notes: 'Ensure more than 7 empty pages available',
  },
  {
    id: 'photo',
    title: 'Passport Size Photo (2 copies)',
    description: 'WHITE background, 45mm x 35mm size. Dark colour cloth, normal expression, close lips, not smiling, no glass glare.',
    required: true,
    category: 'universal',
    files: [],
    completed: false,
  },
  {
    id: 'verification_letter',
    title: 'Student Verification Letter',
    description: 'Confirmation letter from the Faculty validating your student status. Passport number must match your latest passport.',
    required: true,
    category: 'universal',
    files: [],
    completed: false,
  },
];

export const getResearchChecklistItems = (isPhD: boolean): ChecklistItem[] => [
  {
    id: 'attendance_report',
    title: 'Attendance Report Letter (Faculty)',
    description: 'Previous semester attendance with "SATISFACTORY" status. Include deferment letter if applicable.',
    required: true,
    category: 'research',
    files: [],
    completed: false,
  },
  {
    id: 'student_status',
    title: 'Summary of Student Status',
    description: 'Download from portal my.utm.my',
    required: true,
    category: 'research',
    files: [],
    completed: false,
  },
  ...(isPhD ? [{
    id: 'supervisor_letter',
    title: 'Supervisor Recommendation Letter',
    description: 'Recommendation letter from supervisor using UTM letterhead.',
    required: true,
    category: 'research',
    files: [],
    completed: false,
  },
  {
    id: 'progress_report',
    title: 'Progress Report (PhD)',
    description: 'Download from my.utm.my → GSMS → Examination → Progress Report → Select Previous Session',
    required: true,
    category: 'research',
    files: [],
    completed: false,
  }] : []),
  {
    id: 'registration_slip',
    title: 'Course Registration Slip',
    description: 'Proof of current semester registration. Download from my.utm.my',
    required: true,
    category: 'research',
    files: [],
    completed: false,
  },
  {
    id: 'exam_result',
    title: 'Previous Semester Examination Result',
    description: 'Download from my.utm.my',
    required: true,
    category: 'research',
    files: [],
    completed: false,
  },
];

export const getTaughtChecklistItems = (): ChecklistItem[] => [
  {
    id: 'attendance_report',
    title: 'Attendance Report Letter (Faculty)',
    description: 'Attendance must be above 80%. All subjects must match examination results.',
    required: true,
    category: 'taught',
    files: [],
    completed: false,
  },
  {
    id: 'registration_slip',
    title: 'Course Registration Slip',
    description: 'Proof of current semester registration. Download from my.utm.my',
    required: true,
    category: 'taught',
    files: [],
    completed: false,
  },
  {
    id: 'exam_result',
    title: 'Latest Examination Result',
    description: 'Download from my.utm.my',
    required: true,
    category: 'taught',
    files: [],
    completed: false,
  },
];

export const getDeferChecklistItems = (deferType: 'previous' | 'current', isPhD: boolean): ChecklistItem[] => {
  if (deferType === 'previous') {
    return [
      {
        id: 'defer_letter',
        title: 'Deferment Letter',
        description: 'Official deferment letter for the previous semester',
        required: true,
        category: 'defer',
        files: [],
        completed: false,
      },
      {
        id: 'registration_slip',
        title: 'Course Registration Slip',
        description: 'Current semester registration proof',
        required: true,
        category: 'defer',
        files: [],
        completed: false,
      },
      {
        id: 'pre_transcript',
        title: 'Academic Pre-transcript',
        description: 'Your academic record to date',
        required: true,
        category: 'defer',
        files: [],
        completed: false,
      },
      ...(isPhD ? [{
        id: 'supervisor_letter',
        title: 'Supervisor Recommendation Letter',
        description: 'Recommendation letter from supervisor using UTM letterhead.',
        required: true,
        category: 'defer',
        files: [],
        completed: false,
      }] : []),
    ];
  }
  
  return [
    {
      id: 'attendance_report',
      title: 'Attendance Report Letter',
      description: 'Attendance report for current semester before deferment',
      required: true,
      category: 'defer',
      files: [],
      completed: false,
    },
    {
      id: 'defer_letter',
      title: 'Deferment Letter',
      description: 'Official deferment letter for the current semester',
      required: true,
      category: 'defer',
      files: [],
      completed: false,
    },
    ...(isPhD ? [
      {
        id: 'progress_report',
        title: 'Progress Report (PhD)',
        description: 'Download from my.utm.my → GSMS',
        required: true,
        category: 'defer',
        files: [],
        completed: false,
      },
      {
        id: 'supervisor_letter',
        title: 'Supervisor Recommendation Letter',
        description: 'Recommendation letter from supervisor using UTM letterhead.',
        required: true,
        category: 'defer',
        files: [],
        completed: false,
      },
    ] : []),
  ];
};

export const getFeeChecklistItems = (): ChecklistItem[] => [
  {
    id: 'admin_fees',
    title: 'Admin Fees + Stamp Duty Receipt (RM30)',
    description: 'Pay via payhub.utm.my: General Payment → Student Visa → Visa Admin Fees. Email receipt to isckl@utm.my',
    required: true,
    category: 'fees',
    files: [],
    completed: false,
  },
  {
    id: 'visa_fees',
    title: 'Visa Fees Payment Proof',
    description: 'EMGS invoice payment. Payment details will be sent to your email from isckl@utm.my',
    required: true,
    category: 'fees',
    files: [],
    completed: false,
  },
];

export const importantNotes = [
  'Student pass renewal only applicable for programmes with more than one year duration of study.',
  'Additional documents might be needed by Immigration from time to time. Please ensure you have more than 7 empty pages in your passport.',
  'Documents submitted less than 1.5 months from visa expiry date will require a Special Pass (RM153).',
  'Do NOT make any travel plans until all application process is complete. Flight tickets purchased without consultation are at your own risk.',
  'The process takes minimum 2 months to complete (subject to JIM approval).',
  'Requests to expedite processing will NOT be entertained.',
];

export const getInitialApplicationData = (student: StudentProfile): ApplicationData => ({
  profile: student,
  programType: student.programType,
  checklistItems: getBaseChecklistItems(),
  adminFeesPaid: false,
  visaFeesPaid: false,
  agreementSigned: false,
  status: 'draft',
});
