export interface Parent {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  relationship: 'mother' | 'father' | 'guardian';
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  classId: string;
  parentIds: string[];
  studentNumber: string;
}

export interface SchoolClass {
  id: string;
  name: string;
  grade: number;
  section: string;
  teacherName: string;
  room: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  classId: string;
  date: string;
  status: 'present' | 'absent';
  markedBy: string;
  markedAt: string;
}

export interface SMSNotification {
  id: string;
  parentId: string;
  parentName: string;
  parentPhone: string;
  studentName: string;
  className: string;
  message: string;
  sentAt: string;
  status: 'sent' | 'failed' | 'pending';
}

export interface AttendanceSummary {
  totalStudents: number;
  presentCount: number;
  absentCount: number;
  unmarkedCount: number;
  attendanceRate: number;
}

export interface Teacher {
  id: string;
  name: string;
  classId: string;
  pin: string;
}
