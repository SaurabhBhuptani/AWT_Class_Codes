import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import Button from "./Button";

export default function Navbar() {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    { to: "/books", label: "Books" },
    { to: "/users", label: auth?.role === "student" ? "My Dashboard" : "Users" },
    { to: "/transactions", label: "Transactions" },
    { to: "/reports", label: "Reports" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <div className="topbar-kicker">Library Portal</div>
        <div className="topbar-title">Dashboard</div>
      </div>

      <nav className="topbar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`.trim()
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="topbar-user">
        <div className="user-pill">
          {auth?.user?.name} · {auth?.role}
        </div>
        <Button variant="secondary" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </header>
  );
}
