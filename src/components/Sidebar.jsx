import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <nav className="sidebar">
      <NavLink to="/" end>
        דשבורד
      </NavLink>
      <NavLink to="/students">כל התלמידות</NavLink>
      <NavLink to="/excellent">תלמידות מצטיינות</NavLink>
    </nav>
  );
}

export default Sidebar;