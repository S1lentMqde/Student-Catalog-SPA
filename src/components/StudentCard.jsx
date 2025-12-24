import React from 'react'
import { Link } from 'react-router-dom'

export default function StudentCard({ student }) {
  return (
    <div className="col-md-6 col-lg-4 mb-3">
      <Link to={`/students/${student.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="card h-100 card-clickable">
          <img src={student.image} className="card-img-top" alt={student.fullName} />
          <div className="card-body">
            <h5 className="card-title">{student.fullName}</h5>
            <p className="card-text mb-1"><strong>Group:</strong> {student.group}</p>
            <p className="card-text mb-1"><strong>Year:</strong> {student.year}</p>
            <p className="card-text mb-0"><strong>GPA:</strong> {student.gpa}</p>
          </div>
        </div>
      </Link>
    </div>
  )
}
