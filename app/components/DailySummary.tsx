'use client';

import { AttendanceSummary, SchoolClass } from '@/lib/types';

interface ClassSummary {
  classId: string;
  summary: AttendanceSummary;
}

interface DailySummaryProps {
  date: string;
  classes: SchoolClass[];
  summaries: ClassSummary[];
}

export default function DailySummary({ date, classes, summaries }: DailySummaryProps) {
  const totalStudents = summaries.reduce((sum, s) => sum + s.summary.totalStudents, 0);
  const totalPresent = summaries.reduce((sum, s) => sum + s.summary.presentCount, 0);
  const totalAbsent = summaries.reduce((sum, s) => sum + s.summary.absentCount, 0);
  const totalMarked = totalPresent + totalAbsent;
  const overallRate = totalMarked > 0 ? Math.round((totalPresent / totalMarked) * 100) : 0;

  const formattedDate = new Date(date).toLocaleDateString('en-ZA', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="space-y-6">
      {/* Overall stats */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Grade 12 Overview — {formattedDate}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center">
            <div className="text-3xl font-bold text-gray-900">{totalStudents}</div>
            <div className="text-sm text-gray-500 mt-1">Total Students</div>
          </div>
          <div className="bg-green-50 rounded-2xl border border-green-100 p-5 text-center">
            <div className="text-3xl font-bold text-green-700">{totalPresent}</div>
            <div className="text-sm text-green-600 mt-1">Present</div>
          </div>
          <div className="bg-red-50 rounded-2xl border border-red-100 p-5 text-center">
            <div className="text-3xl font-bold text-red-700">{totalAbsent}</div>
            <div className="text-sm text-red-600 mt-1">Absent</div>
          </div>
          <div className="bg-blue-50 rounded-2xl border border-blue-100 p-5 text-center">
            <div className="text-3xl font-bold text-blue-700">
              {totalMarked > 0 ? `${overallRate}%` : '—'}
            </div>
            <div className="text-sm text-blue-600 mt-1">Attendance Rate</div>
          </div>
        </div>
      </div>

      {/* Per-class breakdown */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
          By Class
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {summaries.map(({ classId, summary }) => {
            const cls = classes.find(c => c.id === classId);
            if (!cls) return null;

            const hasRecords = summary.presentCount + summary.absentCount > 0;
            const rate = hasRecords ? summary.attendanceRate : null;

            return (
              <div
                key={classId}
                className="bg-white rounded-2xl border border-gray-100 p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-bold text-gray-900">
                    12{cls.section}
                  </span>
                  {rate !== null && (
                    <span
                      className={`text-sm font-bold px-2 py-0.5 rounded-full ${
                        rate >= 80
                          ? 'bg-green-100 text-green-700'
                          : rate >= 50
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {rate}%
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-500 mb-3">{cls.teacherName}</div>
                {hasRecords ? (
                  <div className="space-y-1.5">
                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-green-600">{summary.presentCount} present</span>
                      <span className="text-red-600">{summary.absentCount} absent</span>
                    </div>
                    {summary.unmarkedCount > 0 && (
                      <div className="text-xs text-gray-400">
                        {summary.unmarkedCount} not yet marked
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-xs text-gray-400 italic">
                    No attendance taken
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
