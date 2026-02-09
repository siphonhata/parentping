'use client';

import { Student, AttendanceRecord } from '@/lib/types';

interface StudentListProps {
  students: Student[];
  attendanceRecords: AttendanceRecord[];
  onMarkAttendance: (studentId: string, status: 'present' | 'absent') => void;
  loading?: boolean;
}

export default function StudentList({
  students,
  attendanceRecords,
  onMarkAttendance,
  loading,
}: StudentListProps) {
  const getStatus = (studentId: string) =>
    attendanceRecords.find(r => r.studentId === studentId)?.status;

  if (students.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
        <p className="text-gray-400 text-lg">No students found in this class.</p>
      </div>
    );
  }

  const totalMarked = attendanceRecords.length;
  const presentCount = attendanceRecords.filter(r => r.status === 'present').length;
  const absentCount = attendanceRecords.filter(r => r.status === 'absent').length;

  return (
    <div>
      {/* Quick stats bar */}
      <div className="flex flex-wrap items-center gap-4 mb-4 px-1">
        <span className="text-sm text-gray-500">
          {students.length} students
        </span>
        {totalMarked > 0 && (
          <>
            <span className="text-sm text-green-600 font-medium">
              {presentCount} present
            </span>
            <span className="text-sm text-red-600 font-medium">
              {absentCount} absent
            </span>
            <span className="text-sm text-gray-400">
              {students.length - totalMarked} unmarked
            </span>
          </>
        )}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-100">
          <thead>
            <tr className="bg-gray-50/80">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider w-16">
                #
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Student Name
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider w-64">
                Attendance
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {students.map((student, index) => {
              const status = getStatus(student.id);

              return (
                <tr
                  key={student.id}
                  className={`transition-colors ${
                    status === 'absent'
                      ? 'bg-red-50/50'
                      : status === 'present'
                      ? 'bg-green-50/30'
                      : 'hover:bg-gray-50/50'
                  }`}
                >
                  <td className="px-6 py-4 text-sm text-gray-400 font-mono">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">
                      {student.firstName} {student.lastName}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button
                        disabled={loading}
                        onClick={() => onMarkAttendance(student.id, 'present')}
                        className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                          status === 'present'
                            ? 'bg-green-600 text-white shadow-md shadow-green-200'
                            : 'bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-700 border border-transparent hover:border-green-200'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        Present
                      </button>
                      <button
                        disabled={loading}
                        onClick={() => onMarkAttendance(student.id, 'absent')}
                        className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                          status === 'absent'
                            ? 'bg-red-600 text-white shadow-md shadow-red-200'
                            : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-700 border border-transparent hover:border-red-200'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        Absent
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile card layout */}
      <div className="md:hidden space-y-3">
        {students.map((student, index) => {
          const status = getStatus(student.id);

          return (
            <div
              key={student.id}
              className={`rounded-2xl border p-4 transition-colors ${
                status === 'absent'
                  ? 'bg-red-50 border-red-200'
                  : status === 'present'
                  ? 'bg-green-50 border-green-200'
                  : 'bg-white border-gray-100'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="text-base font-semibold text-gray-900">
                  {index + 1}. {student.firstName} {student.lastName}
                </div>
                {status && (
                  <span
                    className={`px-2.5 py-1 text-xs font-bold rounded-full uppercase ${
                      status === 'present'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {status}
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  disabled={loading}
                  onClick={() => onMarkAttendance(student.id, 'present')}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    status === 'present'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-green-50'
                  } disabled:opacity-50`}
                >
                  Present
                </button>
                <button
                  disabled={loading}
                  onClick={() => onMarkAttendance(student.id, 'absent')}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    status === 'absent'
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-red-50'
                  } disabled:opacity-50`}
                >
                  Absent
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
