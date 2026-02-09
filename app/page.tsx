'use client';

import { useState, useEffect, useCallback } from 'react';
import { mockClasses, getStudentsByClass } from '@/lib/mockData';
import { attendanceService } from '@/lib/attendanceService';
import { smsService } from '@/lib/smsService';
import { AttendanceRecord, SMSNotification, Teacher } from '@/lib/types';
import TeacherLogin from './components/TeacherLogin';
import StudentList from './components/StudentList';
import AttendanceRecords from './components/AttendanceRecords';
import NotificationLog from './components/NotificationLog';
import DailySummary from './components/DailySummary';

type View = 'dashboard' | 'mark' | 'records' | 'notifications';

function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

function formatTodayDisplay(): string {
  return new Date().toLocaleDateString('en-ZA', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function Home() {
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [notifications, setNotifications] = useState<SMSNotification[]>([]);
  const [view, setView] = useState<View>('mark');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [loading, setLoading] = useState(false);

  // Date is always today — locked
  const today = getTodayDate();

  // Teacher's assigned class (locked — cannot switch)
  const assignedClassId = teacher?.classId ?? '';
  const assignedClass = mockClasses.find(c => c.id === assignedClassId);
  const classStudents = getStudentsByClass(assignedClassId);

  const loadAttendanceRecords = useCallback(() => {
    if (!assignedClassId) return;
    const records = attendanceService.getRecordsByClass(assignedClassId, today);
    setAttendanceRecords(records);
  }, [assignedClassId, today]);

  const loadNotifications = useCallback(() => {
    setNotifications(smsService.getNotifications());
  }, []);

  useEffect(() => {
    loadAttendanceRecords();
  }, [loadAttendanceRecords]);

  useEffect(() => {
    const unsubscribe = smsService.subscribe(() => {
      loadNotifications();
    });
    return unsubscribe;
  }, [loadNotifications]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleMarkAttendance = async (studentId: string, status: 'present' | 'absent') => {
    if (!teacher) return;
    setLoading(true);
    try {
      await attendanceService.markAttendance(studentId, assignedClassId, today, status, teacher.name);
      loadAttendanceRecords();

      const student = classStudents.find(s => s.id === studentId);
      if (student) {
        if (status === 'absent') {
          showToast(
            `${student.firstName} ${student.lastName} marked absent — parent notified via SMS`,
            'error'
          );
        } else {
          showToast(`${student.firstName} ${student.lastName} marked present`, 'success');
        }
      }
    } catch {
      showToast('Failed to mark attendance. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setTeacher(null);
    setView('mark');
    setAttendanceRecords([]);
    setNotifications([]);
  };

  // Show login screen if no teacher is authenticated
  if (!teacher) {
    return <TeacherLogin onLogin={setTeacher} />;
  }

  const dailySummaries = attendanceService.getDailySummary(today);

  const navItems: { key: View; label: string; badge?: number }[] = [
    { key: 'mark', label: 'Mark Attendance' },
    { key: 'records', label: 'Records' },
    { key: 'notifications', label: 'SMS Log', badge: notifications.length || undefined },
    { key: 'dashboard', label: 'Overview' },
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col">
      {/* Header */}
      <header className="bg-blue-700 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-xl font-bold backdrop-blur-sm">
                PP
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">ParentPing</h1>
                <p className="text-blue-200 text-xs hidden sm:block">
                  Edward Phatudi School of Specialisation
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold">{teacher.name}</div>
                <div className="text-blue-200 text-xs">{assignedClass?.name}</div>
              </div>
              <button
                onClick={handleLogout}
                className="px-3 py-2 text-sm font-semibold bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-2 scrollbar-hide">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => setView(item.key)}
                className={`relative shrink-0 px-4 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                  view === item.key
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {item.label}
                {item.badge && item.badge > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {item.badge > 99 ? '99+' : item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in">
          <div
            className={`px-5 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2 ${
              toast.type === 'success'
                ? 'bg-green-600 text-white'
                : toast.type === 'error'
                ? 'bg-red-600 text-white'
                : 'bg-blue-700 text-white'
            }`}
          >
            <span>
              {toast.type === 'success' ? '✓' : toast.type === 'error' ? '!' : 'i'}
            </span>
            {toast.message}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Class info bar — locked to teacher's class, today's date */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
            <div className="text-sm font-bold text-blue-900">
              {assignedClass?.name}
            </div>
            <div className="text-xs text-blue-600">
              {teacher.name} &middot; {assignedClass?.room} &middot; {classStudents.length} students
            </div>
          </div>
          <div className="sm:ml-auto bg-white border border-gray-200 rounded-xl px-4 py-3">
            <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
              Today
            </div>
            <div className="text-sm font-bold text-gray-900">
              {formatTodayDisplay()}
            </div>
          </div>
        </div>

        {/* View content */}
        {view === 'mark' && (
          <StudentList
            students={classStudents}
            attendanceRecords={attendanceRecords}
            onMarkAttendance={handleMarkAttendance}
            loading={loading}
          />
        )}

        {view === 'records' && (
          <AttendanceRecords
            records={attendanceRecords}
            students={classStudents}
          />
        )}

        {view === 'notifications' && (
          <NotificationLog notifications={notifications} />
        )}

        {view === 'dashboard' && (
          <DailySummary
            date={today}
            classes={mockClasses}
            summaries={dailySummaries}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <p className="text-center text-gray-400 text-sm">
            ParentPing &copy; {new Date().getFullYear()} &middot; Edward Phatudi School of Specialisation &middot; Grade 12 Attendance System
          </p>
        </div>
      </footer>
    </div>
  );
}
