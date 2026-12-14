import { useState } from 'react'

const students = [
  { roll: '01', name: 'Aarav Sharma' },
  { roll: '02', name: 'Priya Patel' },
  { roll: '03', name: 'Rohan Mehta' },
  { roll: '04', name: 'Sneha Reddy' },
  { roll: '05', name: 'Vikram Singh' },
  { roll: '06', name: 'Ananya Iyer' },
  { roll: '07', name: 'Kabir Khan' },
  { roll: '08', name: 'Meera Joshi' },
]

function MarkAttendance() {
  const [date, setDate] = useState('2025-12-14')
  const [attendance, setAttendance] = useState(
    students.reduce((acc, s) => ({ ...acc, [s.roll]: 'present' }), {})
  )

  const handleChange = (roll, value) => {
    setAttendance({ ...attendance, [roll]: value })
  }

  return (
    <div>
      <h2 className="mb-3">Mark Attendance</h2>

      <div className="card shadow-sm mb-3">
        <div className="card-body">
          <div className="row g-3 align-items-end">
            <div className="col-md-4">
              <label className="form-label">Date</label>
              <input
                type="date"
                className="form-control"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Class</label>
              <select className="form-select" defaultValue="10-A">
                <option>10-A</option>
                <option>10-B</option>
                <option>11-A</option>
              </select>
            </div>
            <div className="col-md-4">
              <button className="btn btn-primary w-100">Load Students</button>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Leave</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.roll}>
                  <td>{s.roll}</td>
                  <td>{s.name}</td>
                  <td>
                    <input
                      type="radio"
                      name={s.roll}
                      checked={attendance[s.roll] === 'present'}
                      onChange={() => handleChange(s.roll, 'present')}
                    />
                  </td>
                  <td>
                    <input
                      type="radio"
                      name={s.roll}
                      checked={attendance[s.roll] === 'absent'}
                      onChange={() => handleChange(s.roll, 'absent')}
                    />
                  </td>
                  <td>
                    <input
                      type="radio"
                      name={s.roll}
                      checked={attendance[s.roll] === 'leave'}
                      onChange={() => handleChange(s.roll, 'leave')}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card-footer text-end">
          <button className="btn btn-success" onClick={() => alert('Attendance saved')}>
            Save Attendance
          </button>
        </div>
      </div>
    </div>
  )
}

export default MarkAttendance
