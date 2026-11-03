import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Users,
  UserPlus,
  Award,
  BriefcaseBusiness,
  ChartPie,
  ArrowRight,
  RefreshCw
} from 'lucide-react'

import { supabase } from '../lib/supabaseClient'
import { calculateCrewStats, calculateCrewSuccess } from '../lib/crewStats'

function Home() {
  const [crewmates, setCrewmates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let active = true

    async function fetchCrewmates() {
      setLoading(true)
      setError('')

      try {
        const { data, error } = await supabase
          .from('crewmates')
          .select('*')
          .order('created_at', { ascending: false })

        if (error) throw error

        if (active) {
          setCrewmates(data || [])
        }
      } catch (err) {
        console.error('Dashboard error:', err)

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
  }, [refreshKey])

  const stats = calculateCrewStats(crewmates)

  const crewSuccess = calculateCrewSuccess(crewmates)


  const statCards = [
    {
      title: 'Total Crewmates',
      value: stats.total,
      icon: Users
    },
    {
      title: 'Expert Members',
      value: stats.expertCount,
      icon: Award
    },
    {
      title: 'Most Common Role',
      value: stats.mostCommonRole,
      icon: BriefcaseBusiness
    },
    {
      title: 'Expert Percentage',
      value: `${stats.expertPercentage}%`,
      icon: ChartPie
    }
  ]

  return (
    <div className="page">
      <div className="dashboard-header">
        <div>
          <span className="eyebrow">
            XR CREW COMMAND CENTER
          </span>

          <h1>Team Dashboard</h1>

          <p>
            Build, manage, and analyze your dream
            XR development team.
          </p>
        </div>

        <Link to="/create" className="btn btn-primary">
          <UserPlus size={18} />
          Add Crewmate
        </Link>
      </div>

      {error && (
        <div className="form-error" role="alert">
          <p>Error loading statistics: {error}</p>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setRefreshKey((key) => key + 1)}
          >
            <RefreshCw size={18} />
            Try Again
          </button>
        </div>
      )}

      {loading ? (
        <div className="placeholder-card">
          <p>Loading crew statistics...</p>
        </div>
      ) : error ? null : (
        <>
          <section className="dashboard-section">
            <div className="section-heading">
              <h2>Team Overview</h2>
              <p>Your crew at a glance</p>
            </div>

            <div className="stats-grid">
              {statCards.map((card) => {
                const Icon = card.icon

                return (
                  <div
                    className="stat-card"
                    key={card.title}
                  >
                    <div className="stat-icon">
                      <Icon size={24} />
                    </div>

                    <p>{card.title}</p>
                    <h3>{card.value}</h3>
                  </div>
                )
              })}
            </div>
          </section>
          
          <section className="dashboard-section">
            <div className="section-heading">
              <h2>Crew Success Score</h2>
              <p>
                Discover how prepared your team is
                for its next XR mission.
              </p>
            </div>

            <div
              className={`success-card ${crewSuccess.level.toLowerCase()}`}
            >
              <div className="success-header">
                <div>
                  <span className="eyebrow">
                    TEAM READINESS
                  </span>

                  <h3>{crewSuccess.level} Crew</h3>
                  <p>{crewSuccess.message}</p>
                </div>

                <div className="success-number">
                  {crewSuccess.score}
                  <span>/100</span>
                </div>
              </div>

              <div
                className="success-track"
                role="progressbar"
                aria-label="Crew success score"
                aria-valuenow={crewSuccess.score}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="success-fill"
                  style={{
                    width: `${crewSuccess.score}%`
                  }}
                />
              </div>

              <p className="success-caption">
                Score based on role diversity,
                specialty diversity, and expert members.
              </p>
            </div>
          </section>

          <section className="dashboard-section">
            <div className="section-heading">
              <h2>Experience Distribution</h2>
              <p>
                See how your crew's experience levels
                are distributed.
              </p>
            </div>

            <div className="analytics-card">
              {stats.experiencePercentages.map(
                (item) => (
                  <div
                    className="progress-item"
                    key={item.level}
                  >
                    <div className="progress-label">
                      <span>{item.level}</span>
                      <span>
                        {item.count} members
                        {' '}({item.percentage}%)
                      </span>
                    </div>

                    <div className="progress-track">
                      <div
                        className={`progress-fill ${item.level.toLowerCase()}`}
                        style={{
                          width: `${item.percentage}%`
                        }}
                      />
                    </div>
                  </div>
                )
              )}
            </div>
          </section>

          <section className="dashboard-section">
            <div className="section-heading">
              <h2>Quick Actions</h2>
              <p>Manage your team in one place.</p>
            </div>

            <div className="quick-actions">
              <Link
                to="/create"
                className="quick-action-card"
              >
                <UserPlus size={28} />

                <h3>Create Crewmate</h3>
                <p>
                  Add a new specialist to your team.
                </p>

                <ArrowRight size={20} />
              </Link>

              <Link
                to="/crew"
                className="quick-action-card"
              >
                <Users size={28} />

                <h3>View Crew Gallery</h3>
                <p>
                  Explore, edit, and manage your crew.
                </p>

                <ArrowRight size={20} />
              </Link>
            </div>
          </section>

          {stats.total === 0 && (
            <div className="placeholder-card">
              <h3>Your XR journey begins here!</h3>

              <p>
                Create your first crewmate to start
                seeing team statistics.
              </p>

              <Link
                to="/create"
                className="btn btn-primary"
              >
                Create First Crewmate
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Home

