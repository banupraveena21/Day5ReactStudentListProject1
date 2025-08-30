import React from 'react';

const StudentList = ({ students }) => {
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">Student List</h2>
      <ul className="space-y-2">
        {students.map((student, index) => (
          <li
            key={index}
            className={`text-lg ${
              student.marks > 50 ? 'text-green-600 font-semibold' : 'text-gray-800'
            }`}
          >
            {student.name}: {student.marks}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;
