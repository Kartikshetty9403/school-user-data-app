function StudentDashboard({ user, onLogout }) {
  return (
    <div className="container">
      <h2>Student Dashboard</h2>

      <p>Name: {user.userName}</p>
      <p>Email: {user.email}</p>
      <p>Language: {user.language}</p>
      <p>Address: {user.address}</p>
      <p>Standard: {user.standard}</p>
      <p>Subjects: {user.subjects.join(", ")}</p>

      <br />
      <button className="logout-btn" onClick={onLogout}>Logout</button>
    </div>
  );
}

export default StudentDashboard;