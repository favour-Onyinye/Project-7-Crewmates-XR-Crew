
import { Link } from 'react-router-dom'
import { UserPlus, Users, Sparkles } from 'lucide-react'

function Home() {
  return (
    <div className="page">
      <div className="hero">
        <span className="eyebrow">WELCOME TO XR CREW</span>

        <h1>Build Your Dream XR Team</h1>

        <p>
          Assemble an extraordinary team of developers,
          designers, artists, and engineers ready to
          create the next generation of immersive experiences.
        </p>

        <div className="hero-actions">
          <Link to="/create" className="btn btn-primary">
            <UserPlus size={18} />
            Create Crewmate
          </Link>

          <Link to="/crew" className="btn btn-secondary">
            <Users size={18} />
            View Your Crew
          </Link>
        </div>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <UserPlus />
          <h3>Create</h3>
          <p>Customize unique specialists for your team.</p>
        </div>

        <div className="feature-card">
          <Users />
          <h3>Manage</h3>
          <p>View, edit, and organize your crew.</p>
        </div>

        <div className="feature-card">
          <Sparkles />
          <h3>Explore</h3>
          <p>Discover your team's combined potential.</p>
        </div>
      </div>
    </div>
  )
}

export default Home
