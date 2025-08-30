import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import StudentList from './StudentList';
import './index.css'

function App() {
   const students = [
    { name: 'Alice', marks: 72 },
    { name: 'Bob', marks: 48 },
    { name: 'Charlie', marks: 85 },
    { name: 'David', marks: 40 },
    { name: 'Eve', marks: 63 },
  ];

  return (
    <>
       <div className="flex justify-center items-center h-screen bg-gray-100">
      <StudentList students={students} />
    </div>
    </>
  )
}

export default App;
