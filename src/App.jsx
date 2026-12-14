import { useState } from 'react'
import StudentList from './components/StudentList'
import MarkAttendance from './components/MarkAttendance'
import Report from './components/Report'

function App() {
  const [page, setPage] = useState('students')

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <span className="navbar-brand">Attendance Tracker</span>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="nav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <button
                  className={`nav-link btn btn-link ${page === 'students' ? 'active text-white' : 'text-white-50'}`}
                  onClick={() => setPage('students')}
                >
                  Students
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link btn btn-link ${page === 'mark' ? 'active text-white' : 'text-white-50'}`}
                  onClick={() => setPage('mark')}
                >
                  Mark Attendance
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link btn btn-link ${page === 'report' ? 'active text-white' : 'text-white-50'}`}
                  onClick={() => setPage('report')}
                >
                  Report
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container py-4">
        {page === 'students' && <StudentList />}
        {page === 'mark' && <MarkAttendance />}
        {page === 'report' && <Report />}
      </div>
    </div>
  )
}

export default App
