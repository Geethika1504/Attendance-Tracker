const students = [
  { roll: '01', name: 'Aarav Sharma', email: 'aarav@school.edu', status: 'Active' },
  { roll: '02', name: 'Priya Patel', email: 'priya@school.edu', status: 'Active' },
  { roll: '03', name: 'Rohan Mehta', email: 'rohan@school.edu', status: 'Active' },
  { roll: '04', name: 'Sneha Reddy', email: 'sneha@school.edu', status: 'Leave' },
  { roll: '05', name: 'Vikram Singh', email: 'vikram@school.edu', status: 'Active' },
  { roll: '06', name: 'Ananya Iyer', email: 'ananya@school.edu', status: 'Active' },
  { roll: '07', name: 'Kabir Khan', email: 'kabir@school.edu', status: 'Active' },
  { roll: '08', name: 'Meera Joshi', email: 'meera@school.edu', status: 'Active' },
]

function StudentList() {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Student List</h2>
        <span className="badge bg-secondary">Class 10-A</span>
      </div>

      <div className="card shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.roll}>
                  <td>{s.roll}</td>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>
                    <span className={`badge ${s.status === 'Active' ? 'bg-success' : 'bg-warning text-dark'}`}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default StudentList
