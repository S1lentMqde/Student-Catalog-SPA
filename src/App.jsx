import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import StudentList from './components/StudentList'
import StudentDetail from './components/StudentDetail'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/students/:id" element={<StudentDetail />} />
      </Routes>
    </BrowserRouter>
  )
}
