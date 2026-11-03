import { Link, useParams } from 'react-router-dom'

function CrewmateDetail() {
  const { id } = useParams()

  return (
    <div className="page">
      <h1>Crewmate Details</h1>
      <p>Crewmate ID: {id}</p>

      <div className="placeholder-card">
        Detailed crewmate information will appear here.
      </div>

      <Link to={`/crew/${id}/edit`} className="btn btn-primary">
        Edit Crewmate
      </Link>
    </div>
  )
}

export default CrewmateDetail
