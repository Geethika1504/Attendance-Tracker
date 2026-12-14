import { useState } from 'react'

const reportData = [
  { roll: '01', name: 'Aarav Sharma', present: 12, absent: 0, leave: 0, percent: '100%' },
  { roll: '02', name: 'Priya Patel', present: 11, absent: 1, leave: 0, percent: '92%' },
  { roll: '03', name: 'Rohan Mehta', present: 9, absent: 2, leave: 1, percent: '75%' },
  { roll: '04', name: 'Sneha Reddy', present: 8, absent: 1, leave: 3, percent: '67%' },
  { roll: '05', name: 'Vikram Singh', present: 12, absent: 0, leave: 0, percent: '100%' },
  { roll: '06', name: 'Ananya Iyer', present: 11, absent: 1, leave: 0, percent: '92%' },
  { roll: '07', name: 'Kabir Khan', present: 10, absent: 1, leave: 1, percent: '83%' },
  { roll: '08', name: 'Meera Joshi', present: 9, absent: 3, leave: 0, percent: '75%' },
]

function Report() {
  const [fromDate, setFromDate] = useState('2025-12-01')
  const [toDate, setToDate] = useState('2025-12-14')

  return (
    <div>
      <h2 className="mb-3">Attendance Report</h2>

      <div className="card shadow-sm mb-3">
        <div className="card-body">
          <div className="row g-3 align-items-end">
            <div className="col-md-3">
              <label className="form-label">From</label>
              <input
                type="date"
                className="form-control"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">To</label>
              <input
                type="date"
                className="form-control"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">Class</label>
              <select className="form-select" defaultValue="10-A">
                <option>10-A</option>
                <option>10-B</option>
                <option>All</option>
              </select>
            </div>
            <div className="col-md-3">
              <button className="btn btn-primary w-100">Apply Filter</button>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-3 mb-3">
        <div className="col-6 col-md-3">
          <div className="card text-center shadow-sm h-100">
            <div className="card-body">
              <h3 className="text-success mb-0">86%</h3>
              <small className="text-muted">Overall</small>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card text-center shadow-sm h-100">
            <div className="card-body">
              <h3 className="text-primary mb-0">48</h3>
              <small className="text-muted">Present</small>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card text-center shadow-sm h-100">
            <div className="card-body">
              <h3 className="text-danger mb-0">6</h3>
              <small className="text-muted">Absent</small>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card text-center shadow-sm h-100">
            <div className="card-body">
              <h3 className="text-warning mb-0">2</h3>
              <small className="text-muted">Leave</small>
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
                <th>%</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((r) => (
                <tr key={r.roll}>
                  <td>{r.roll}</td>
                  <td>{r.name}</td>
                  <td>{r.present}</td>
                  <td>{r.absent}</td>
                  <td>{r.leave}</td>
                  <td>{r.percent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Report
