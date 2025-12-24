import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import students from '../data/students'

export default function StudentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const student = students.find(s => String(s.id) === id)

  if (!student) return (
    <div className="container mt-4">
      <div className="alert alert-warning">Student not found.</div>
      <button className="btn btn-secondary" onClick={() => navigate(-1)}>Back to list</button>
    </div>
  )

  return (
    <div className="container mt-4">
      <div className="card p-3">
        <div className="row g-3 align-items-center">
          <div className="col-md-4 text-center">
            <img src={student.image} className="img-fluid rounded img-large" alt={student.fullName} />
          </div>
          <div className="col-md-8">
            <h3>{student.fullName}</h3>
            <p><strong>ID:</strong> {student.id}</p>
            <p><strong>Group:</strong> {student.group}</p>
            <p><strong>Year:</strong> {student.year}</p>
            <p><strong>GPA:</strong> {student.gpa}</p>
            <div className="mt-3">
              <button className="btn btn-outline-primary me-2" onClick={() => navigate(-1)}>Back to list</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
