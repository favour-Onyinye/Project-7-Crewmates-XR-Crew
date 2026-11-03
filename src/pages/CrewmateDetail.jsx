
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Pencil,
  User,
  CalendarDays,
  BriefcaseBusiness,
  Wrench
} from 'lucide-react'

import { supabase } from '../lib/supabaseClient'

function CrewmateDetail() {
  const { id } = useParams()

  const [crewmate, setCrewmate] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function fetchCrewmate() {
      setLoading(true)
      setError('')

      try {
        const { data, error } = await supabase
          .from('crewmates')
          .select('*')
          .eq('id', id)
          .single()

        if (error) {
          throw error
        }

        if (active) {
          setCrewmate(data)
        }
      } catch (err) {
        console.error('Error fetching crewmate:', err)

        if (active) {
          setError(err.message)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    fetchCrewmate()

    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return (
      <div className="page">
        <h1>Loading Crewmate...</h1>
        <p>Retrieving your crew member from Supabase.</p>
      </div>
    )
  }

  if (error || !crewmate) {
    return (
      <div className="page">
        <h1>Crewmate Not Found</h1>

        <p className="form-error">
          {error || 'This crewmate does not exist.'}
        </p>

        <Link to="/crew" className="btn btn-secondary">
          <ArrowLeft size={18} />
          Back to Crew Gallery
        </Link>
      </div>
    )
  }

  const createdDate = crewmate.created_at
    ? new Date(crewmate.created_at).toLocaleDateString()
    : 'Unknown'

  return (
    <div className="page">
      <Link to="/crew" className="back-link">
        <ArrowLeft size={18} />
        Back to Crew Gallery
      </Link>

      <div className="detail-card">
        <span className="eyebrow">
          XR CREW MEMBER PROFILE
        </span>

        <div className="detail-header">
          <div className="detail-avatar">
            {crewmate.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h1>{crewmate.name}</h1>
            <span className="crew-role">
              {crewmate.role}
            </span>
          </div>
        </div>

        <h2>Crewmate Information</h2>

        <div className="detail-grid">
          <div className="detail-item">
            <BriefcaseBusiness size={22} />
            <div>
              <span>Team Role</span>
              <p>{crewmate.role}</p>
            </div>
          </div>

          <div className="detail-item">
            <Wrench size={22} />
            <div>
              <span>Specialty</span>
              <p>{crewmate.specialty}</p>
            </div>
          </div>

          <div className="detail-item">
            <User size={22} />
            <div>
              <span>Experience Level</span>
              <p>{crewmate.experience}</p>
            </div>
          </div>

          <div className="detail-item">
            <CalendarDays size={22} />
            <div>
              <span>Joined the Team</span>
              <p>{createdDate}</p>
            </div>
          </div>
        </div>

        <div className="detail-description">
          <h2>About This Crewmate</h2>
          <p>
            {crewmate.description ||
              'No description added yet.'}
          </p>
        </div>

        <div className="detail-actions">
          <Link
            to={`/crew/${crewmate.id}/edit`}
            className="btn btn-primary"
          >
            <Pencil size={18} />
            Edit Crewmate
          </Link>

          <Link
            to="/crew"
            className="btn btn-secondary"
          >
            <ArrowLeft size={18} />
            Back to Gallery
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CrewmateDetail

