import { AttendanceRecord, AttendanceSummary } from './types';
import { getStudentById, getParentsForStudent, getClassById, getStudentsByClass } from './mockData';
import { smsService } from './smsService';

class AttendanceService {
  private records: AttendanceRecord[] = [];

  async markAttendance(
    studentId: string,
    classId: string,
    date: string,
    status: 'present' | 'absent',
    markedBy: string
  ): Promise<AttendanceRecord> {
    if (!studentId || !classId || !date || !status) {
      throw new Error('Missing required attendance fields');
    }

    const student = getStudentById(studentId);
    if (!student) {
      throw new Error(`Student not found: ${studentId}`);
    }

    // Remove any existing record for this student on this date
    const existingIndex = this.records.findIndex(
      r => r.studentId === studentId && r.classId === classId && r.date === date
    );

    const record: AttendanceRecord = {
      id: `att-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      studentId,
      classId,
      date,
      status,
      markedBy,
      markedAt: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      this.records[existingIndex] = record;
    } else {
      this.records.push(record);
    }

    // Send SMS notification to all parents when student is absent
    if (status === 'absent') {
      await this.notifyParents(studentId, classId, date);
    }

    return record;
  }

  async markBulkAttendance(
    classId: string,
    date: string,
    absentStudentIds: string[],
    markedBy: string
  ): Promise<AttendanceRecord[]> {
    const students = getStudentsByClass(classId);
    const results: AttendanceRecord[] = [];

    for (const student of students) {
      const status = absentStudentIds.includes(student.id) ? 'absent' : 'present';
      const record = await this.markAttendance(student.id, classId, date, status, markedBy);
      results.push(record);
    }

    return results;
  }

  private async notifyParents(studentId: string, classId: string, date: string): Promise<void> {
    const student = getStudentById(studentId);
    if (!student) return;

    const schoolClass = getClassById(classId);
    if (!schoolClass) return;

    const parents = getParentsForStudent(studentId);
    const studentName = `${student.firstName} ${student.lastName}`;
    const className = schoolClass.name;

    for (const parent of parents) {
      await smsService.sendSMS({
        parentId: parent.id,
        parentName: `${parent.firstName} ${parent.lastName}`,
        parentPhone: parent.phone,
        studentName,
        className,
        date,
      });
    }
  }

  getRecordsByClass(classId: string, date: string): AttendanceRecord[] {
    return this.records.filter(r => r.classId === classId && r.date === date);
  }

  getRecordsByDate(date: string): AttendanceRecord[] {
    return this.records.filter(r => r.date === date);
  }

  getRecordsByStudent(studentId: string): AttendanceRecord[] {
    return this.records.filter(r => r.studentId === studentId);
  }

  getStudentRecord(studentId: string, classId: string, date: string): AttendanceRecord | undefined {
    return this.records.find(
      r => r.studentId === studentId && r.classId === classId && r.date === date
    );
  }

  getSummaryForClass(classId: string, date: string): AttendanceSummary {
    const students = getStudentsByClass(classId);
    const records = this.getRecordsByClass(classId, date);
    const totalStudents = students.length;
    const presentCount = records.filter(r => r.status === 'present').length;
    const absentCount = records.filter(r => r.status === 'absent').length;
    const unmarkedCount = totalStudents - records.length;
    const attendanceRate = totalStudents > 0 && records.length > 0
      ? Math.round((presentCount / records.length) * 100)
      : 0;

    return { totalStudents, presentCount, absentCount, unmarkedCount, attendanceRate };
  }

  getDailySummary(date: string): { classId: string; summary: AttendanceSummary }[] {
    const classIds = ['12a', '12b', '12c', '12d', '12e', '12f', '12g'];
    return classIds.map(classId => ({
      classId,
      summary: this.getSummaryForClass(classId, date),
    }));
  }

  getAllRecords(): AttendanceRecord[] {
    return [...this.records];
  }

  clearRecords(): void {
    this.records = [];
  }
}

export const attendanceService = new AttendanceService();
