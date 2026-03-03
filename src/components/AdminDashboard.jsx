import { useState } from "react";

function AdminDashboard({ users, onLogout }) {
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const students = users.filter((u) => u.userType === "student");

  const filtered = students.filter(
    (student) =>
      student.userName.toLowerCase().includes(search.toLowerCase()) ||
      student.subjects.some((sub) =>
        sub.toLowerCase().includes(search.toLowerCase()),
      ),
  );

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>
      <button onClick={onLogout}>Logout</button>

      <br />
      <br />

      <input
        placeholder="Search by name or subject"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <hr />

      {filtered.map((student) => (
        <div key={student.id} className="student-card">
          <p>Name: {student.userName}</p>
          <p>Email: {student.email}</p>
          <p>Subjects: {student.subjects.join(", ")}</p>

          <button onClick={() => setSelectedUser(student)}>Details</button>

          <hr />
        </div>
      ))}

      {selectedUser && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Student Details</h3>
            <p>Name: {selectedUser.userName}</p>
            <p>Email: {selectedUser.email}</p>
            <p>Language: {selectedUser.language}</p>
            <p>Address: {selectedUser.address}</p>
            <p>Standard: {selectedUser.standard}</p>
            <p>Subjects: {selectedUser.subjects.join(", ")}</p>

            <button onClick={() => setSelectedUser(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
