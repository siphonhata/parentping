'use client';

import { useState, useRef, useEffect } from 'react';
import { Teacher } from '@/lib/types';
import { mockTeachers, mockClasses } from '@/lib/mockData';

interface TeacherLoginProps {
  onLogin: (teacher: Teacher) => void;
}

export default function TeacherLogin({ onLogin }: TeacherLoginProps) {
  const [selectedTeacherId, setSelectedTeacherId] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedTeacherId) {
      setError('Please select your name.');
      return;
    }
    if (!pin) {
      setError('Please enter your PIN.');
      return;
    }
    if (pin.length !== 4) {
      setError('PIN must be 4 digits.');
      return;
    }

    setIsLoading(true);

    // Simulate authentication delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const teacher = mockTeachers.find(t => t.id === selectedTeacherId);
    if (teacher && teacher.pin === pin) {
      onLogin(teacher);
    } else {
      setError('Invalid PIN. Please try again.');
      setPin('');
    }

    setIsLoading(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredTeachers = mockTeachers.filter(t =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedTeacher = mockTeachers.find(t => t.id === selectedTeacherId);

  const handleSelectTeacher = (teacher: Teacher) => {
    setSelectedTeacherId(teacher.id);
    setSearchQuery(teacher.name);
    setIsDropdownOpen(false);
    setError('');
  };

  const getClassForTeacher = (teacherId: string) => {
    const teacher = mockTeachers.find(t => t.id === teacherId);
    if (!teacher) return null;
    return mockClasses.find(c => c.id === teacher.classId);
  };

  const selectedClass = selectedTeacherId ? getClassForTeacher(selectedTeacherId) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex flex-col">
      {/* School header */}
      <div className="bg-blue-700 text-white py-4 px-4 text-center">
        <h2 className="text-sm font-semibold tracking-widest uppercase text-blue-200">
          Edward Phatudi School of Specialisation
        </h2>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Logo / brand area */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-blue-700 rounded-2xl flex items-center justify-center text-white text-3xl font-extrabold mx-auto mb-4 shadow-lg shadow-blue-200">
              PP
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              ParentPing
            </h1>
            <p className="text-gray-500 mt-1">
              Grade 12 Attendance System
            </p>
          </div>

          {/* Login card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6 text-center">
              Teacher Sign In
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Searchable teacher selector */}
              <div ref={dropdownRef} className="relative">
                <label htmlFor="teacher-search" className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Name
                </label>
                <input
                  id="teacher-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsDropdownOpen(true);
                    if (selectedTeacher && e.target.value !== selectedTeacher.name) {
                      setSelectedTeacherId('');
                    }
                    setError('');
                  }}
                  onFocus={() => setIsDropdownOpen(true)}
                  placeholder="Type to search your name..."
                  autoComplete="off"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />

                {/* Dropdown results */}
                {isDropdownOpen && (
                  <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg max-h-56 overflow-y-auto">
                    {filteredTeachers.length === 0 ? (
                      <div className="px-4 py-3 text-sm text-gray-400">
                        No teacher found
                      </div>
                    ) : (
                      filteredTeachers.map((teacher) => {
                        const cls = mockClasses.find(c => c.id === teacher.classId);
                        return (
                          <button
                            key={teacher.id}
                            type="button"
                            onClick={() => handleSelectTeacher(teacher)}
                            className={`w-full text-left px-4 py-3 text-sm hover:bg-blue-50 transition-colors flex items-center justify-between ${
                              selectedTeacherId === teacher.id ? 'bg-blue-50 text-blue-700' : 'text-gray-900'
                            }`}
                          >
                            <span className="font-medium">{teacher.name}</span>
                            <span className="text-xs text-gray-400">{cls?.name}</span>
                          </button>
                        );
                      })
                    )}
                  </div>
                )}
              </div>

              {/* Show assigned class */}
              {selectedClass && (
                <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
                  <div className="text-xs text-blue-600 font-semibold uppercase tracking-wider">
                    Assigned Class
                  </div>
                  <div className="text-sm font-bold text-blue-900 mt-0.5">
                    {selectedClass.name} &middot; {selectedClass.room}
                  </div>
                </div>
              )}

              {/* PIN input */}
              <div>
                <label htmlFor="pin-input" className="block text-sm font-semibold text-gray-700 mb-2">
                  PIN
                </label>
                <input
                  id="pin-input"
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  value={pin}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    setPin(value);
                    setError('');
                  }}
                  placeholder="Enter 4-digit PIN"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-center tracking-[0.5em] font-mono text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Error message */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3.5 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-200"
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <p className="text-xs text-gray-400 text-center mt-6">
              Default PIN for all teachers: <span className="font-mono font-bold">1234</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
