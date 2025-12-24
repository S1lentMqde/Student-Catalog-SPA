import React, { useState } from 'react'
import students from '../data/students'
import StudentCard from './StudentCard'

export default function StudentList() {
  const [visibleCount, setVisibleCount] = useState(10)

  const showMore = () => setVisibleCount(prev => Math.min(prev + 10, students.length))

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Student Catalog</h2>
      <div className="row">
        {students.slice(0, visibleCount).map(s => (
          <StudentCard key={s.id} student={s} />
        ))}
      </div>

      <div className="d-flex justify-content-center mt-3 mb-5">
        {visibleCount < students.length && (
          <button className="btn btn-primary" onClick={showMore}>See more</button>
        )}
      </div>
    </div>
  )
}
