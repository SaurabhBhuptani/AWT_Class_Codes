import { useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import { getUsers, updateUser } from "../../../services/libraryService";
import StudentDashboard from "../components/StudentDashboard";
import LibrarianUserList from "../components/LibrarianUserList";
import PageHeader from "../../../shared/components/PageHeader";

export default function UsersPage() {
  const { auth } = useAuth();
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSave = async (id, draft) => {
    await updateUser(id, draft);
    await loadUsers();
  };

  return (
    <div>
      {auth?.role === "student" ? (
        <StudentDashboard email={auth.user.email} />
      ) : (
        <LibrarianUserList users={users} onSave={handleSave} />
      )}
    </div>
  );
}
