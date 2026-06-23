import React from 'react';
import { Users } from 'lucide-react';

// Our fake data to replace the backend
const mockStudents = [
  { id: 1, name: "Emma Thompson", attendance_percentage: 98, failed_assignments: 0 },
  { id: 2, name: "Liam Chen", attendance_percentage: 85, failed_assignments: 1 },
  { id: 3, name: "Olivia Rodriguez", attendance_percentage: 92, failed_assignments: 0 },
  { id: 4, name: "Noah Patel", attendance_percentage: 76, failed_assignments: 3 },
  { id: 5, name: "Ava Smith", attendance_percentage: 88, failed_assignments: 0 }
];

export default function StudentList() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border-gray-200 dark:border-gray-700 shadow-sm">

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-400 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Students</h2>
        </div>

        {/* Notice: No more isLoading checks here! Just the table. */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="py-4 px-4 font-medium text-gray-500 dark:text-gray-400">Student Name</th>
                <th className="py-4 px-4 font-medium text-gray-500 dark:text-gray-400">Attendance %</th>
                <th className="py-4 px-4 font-medium text-gray-500 dark:text-gray-400">Failed Assignments</th>
              </tr>
            </thead>
            <tbody>
              {mockStudents.map((student) => (
                <tr
                  key={student.id}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <td className="py-4 px-4 text-gray-900 dark:text-white font-medium">
                    {student.name}
                  </td>
                  <td className="py-4 px-4 text-gray-600 dark:text-gray-300">
                    {student.attendance_percentage}%
                  </td>
                  <td className="py-4 px-4 text-gray-600 dark:text-gray-300">
                    {student.failed_assignments}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}