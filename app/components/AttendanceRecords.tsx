'use client';

import { AttendanceRecord, Student } from '@/lib/types';

interface AttendanceRecordsProps {
  records: AttendanceRecord[];
  students: Student[];
}

export default function AttendanceRecords({ records, students }: AttendanceRecordsProps) {
  const getStudent = (studentId: string) => students.find(s => s.id === studentId);

  const presentRecords = records.filter(r => r.status === 'present');
  const absentRecords = records.filter(r => r.status === 'absent');

  if (records.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
        <div className="text-gray-300 text-5xl mb-4">📋</div>
        <p className="text-gray-500 text-lg font-medium">No attendance records yet</p>
        <p className="text-gray-400 text-sm mt-1">
          Switch to &quot;Mark Attendance&quot; to start recording attendance for this class.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-4 text-center">
          <div className="text-3xl font-bold text-gray-900">{records.length}</div>
          <div className="text-sm text-gray-500 mt-1">Total Marked</div>
        </div>
        <div className="bg-green-50 rounded-2xl border border-green-100 p-4 text-center">
          <div className="text-3xl font-bold text-green-700">{presentRecords.length}</div>
          <div className="text-sm text-green-600 mt-1">Present</div>
        </div>
        <div className="bg-red-50 rounded-2xl border border-red-100 p-4 text-center">
          <div className="text-3xl font-bold text-red-700">{absentRecords.length}</div>
          <div className="text-sm text-red-600 mt-1">Absent</div>
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-100">
          <thead>
            <tr className="bg-gray-50/80">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Student
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Marked By
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Time
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {records.map((record) => {
              const student = getStudent(record.studentId);
              return (
                <tr key={record.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">
                      {student?.firstName} {student?.lastName}
                    </div>
                    <div className="text-xs text-gray-400">{student?.studentNumber}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wide ${
                        record.status === 'present'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {record.markedBy}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(record.markedAt).toLocaleTimeString('en-ZA', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile card layout */}
      <div className="md:hidden space-y-2">
        {records.map((record) => {
          const student = getStudent(record.studentId);
          return (
            <div
              key={record.id}
              className={`rounded-xl border p-3 ${
                record.status === 'present'
                  ? 'bg-green-50/50 border-green-100'
                  : 'bg-red-50/50 border-red-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    {student?.firstName} {student?.lastName}
                  </div>
                  <div className="text-xs text-gray-400">
                    {record.markedBy} &middot;{' '}
                    {new Date(record.markedAt).toLocaleTimeString('en-ZA', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 text-xs font-bold rounded-full uppercase ${
                    record.status === 'present'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {record.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
