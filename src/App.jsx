import { useState } from "react";
import Login from "./components/Login";
import AdminDashboard from "./components/AdminDashboard";
import StudentDashboard from "./components/StudentDashboard";
import USERS from "./data/users.js";

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  if (!currentUser) {
    return <Login onLogin={setCurrentUser} />;
  }

  if (currentUser.userType === "admin") {
    return (
      <AdminDashboard
        users={USERS}
        onLogout={() => setCurrentUser(null)}
      />
    );
  }

  return (
    <StudentDashboard
      user={currentUser}
      onLogout={() => setCurrentUser(null)}
    />
  );
}

export default App;