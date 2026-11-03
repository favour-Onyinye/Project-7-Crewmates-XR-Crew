import { useParams } from 'react-router-dom'

function EditCrewmate() {
  const { id } = useParams()

  return (
    <div className="page">
      <h1>Edit Crewmate</h1>
      <p>Editing crewmate ID: {id}</p>

      <div className="placeholder-card">
        The update and delete options will go here.
      </div>
    </div>
  )
}

export default EditCrewmate
