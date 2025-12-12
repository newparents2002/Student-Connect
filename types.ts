export enum NeedType {
  QUICK_HELP = "Need quick help",
  PRIVATE_TALK = "Need to talk privately",
  IMPORTANT_NOTE = "Important note",
  TECH_ISSUE = "Technical issue",
  OTHER = "Other"
}

export enum UrgencyLevel {
  URGENT = "Urgent",
  HIGH = "High Priority",
  MEDIUM = "Medium Priority",
  LOW = "Low Priority"
}

export enum MessageStatus {
  NEW = "New",
  IN_PROGRESS = "In Progress",
  RESOLVED = "Resolved"
}

export enum Subject {
  MATH = "Math",
  READING = "Reading",
  MORNING_WORK = "Morning Work",
  SCIENCE = "Science",
  SOCIAL_STUDIES = "Social Studies",
  DISMISSAL = "Dismissal"
}

export interface StudentMessage {
  id: string;
  studentName: string;
  studentNumber: string;
  subject: string;
  needType: NeedType;
  urgency: UrgencyLevel;
  content: string;
  bestTime?: string;
  status: MessageStatus;
  timestamp: number;
  aiSummary?: string;
  teacherReply?: string;
  replySentAt?: number;
}

export type ViewMode = 'student' | 'teacher';