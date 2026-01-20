export type ProgramType = 'research' | 'taught' | 'defer';
export type DeferType = 'previous' | 'current';

export interface StudentProfile {
  id: string;
  name: string;
  passportNumber: string;
  studentPassExpiry: Date;
  remainingVisaPeriod: number; // in days
  phoneNumber: string;
  email: string;
  faculty: string;
  programType: ProgramType;
  isPhD: boolean;
}

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  uploadedAt: Date;
  category: string;
  status: 'pending' | 'validated' | 'error';
  errorMessage?: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  required: boolean;
  category: string;
  files: UploadedFile[];
  completed: boolean;
  notes?: string;
}

export interface ApplicationData {
  profile: StudentProfile;
  programType: ProgramType;
  deferType?: DeferType;
  checklistItems: ChecklistItem[];
  adminFeesPaid: boolean;
  visaFeesPaid: boolean;
  agreementSigned: boolean;
  submittedAt?: Date;
  status: 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected';
}

export interface WizardStep {
  id: string;
  title: string;
  description: string;
  icon: string;
  completed: boolean;
  current: boolean;
}
