import { calculateCrewSuccess } from '../lib/crewStats'

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Users, Pencil, UserPlus } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'

function CrewGallery() {
  const [crewmates, setCrewmates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function fetchCrewmates() {
      try {
        const { data, error } = await supabase
          .from('crewmates')
          .select('*')
          .order('created_at', { ascending: false })
          .order('id', { ascending: false })

        if (error) throw error

        if (active) {
          setCrewmates(data || [])
        }
      } catch (err) {
        console.error('Error fetching crewmates:', err)

        if (active) {
          setError(err.message)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    fetchCrewmates()

    return () => {
      active = false
    }
  }, [])

  const crewSuccess = calculateCrewSuccess(crewmates)


  if (loading) {
    return (
      <div className="page">
        <h1>Your Crew Gallery</h1>
        <p>Loading your crew...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="page">
        <h1>Your Crew Gallery</h1>
        <p className="form-error">
          Error loading crewmates: {error}
        </p>
      </div>
    )
  }

  return (
    <div className="page">
      <span className="eyebrow">YOUR TEAM</span>
      <h1>Your Crew Gallery</h1>

      <p>
        You have {crewmates.length} crewmate(s)
        on your XR team.
      </p>

      <Link to="/create" className="btn btn-primary">
        <UserPlus size={18} />
        Add Crewmate
      </Link>

      <div className="gallery-score">
        <span>Crew Success Score</span>

        <strong>
          {crewSuccess.score}/100
        </strong>

        <span>{crewSuccess.level} Team</span>
      </div>

      {crewmates.length === 0 ? (
        <div className="placeholder-card">
          <Users size={40} />
          <h3>No crewmates yet</h3>
          <p>Create your first XR team member!</p>
        </div>
      ) : (
        
<div className={`crew-grid crew-${crewSuccess.level.toLowerCase()}`} >

          {crewmates.map((crewmate) => (
            <div
              className="crew-card"
              key={crewmate.id}
            >
              <div className="crew-avatar">
                {crewmate.name
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <h2>{crewmate.name}</h2>
              <span className="crew-role">
                {crewmate.role}
              </span>

              <p>
                <strong>Specialty:</strong>{' '}
                {crewmate.specialty}
              </p>

              <p>
                <strong>Experience:</strong>{' '}
                {crewmate.experience}
              </p>

              <div className="crew-card-actions">
                <Link
                  to={`/crew/${crewmate.id}`}
                  className="btn btn-secondary"
                >
                  View Details
                </Link>

                <Link
                  to={`/crew/${crewmate.id}/edit`}
                  className="btn btn-primary"
                >
                  <Pencil size={16} />
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CrewGallery

