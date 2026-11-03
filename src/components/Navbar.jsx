
import { NavLink } from 'react-router-dom'
import { House, UserPlus, Users, Orbit } from 'lucide-react'

function Navbar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <Orbit size={30} />
        <h2>XR Crew</h2>
      </div>

      <p className="sidebar-label">TEAM CONTROL</p>

      <nav className="nav-links">
        <NavLink to="/" end>
          <House size={20} />
          Home
        </NavLink>

        <NavLink to="/create">
          <UserPlus size={20} />
          Create Crewmate
        </NavLink>

        <NavLink to="/crew">
          <Users size={20} />
          Crew Gallery
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <p>XR Crew Builder</p>
        <small>CodePath Web102 • Project 7</small>
      </div>
    </aside>
  )
}

export default Navbar
