
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'

import { roleSpecialties} from '../lib/crewOptions'

function CreateCrewmate() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    role: 'Developer',
    specialty: 'Unity',
    experience: 'Beginner',
    description: ''
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  
  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => {
      if (name === 'role') {
        return {
          ...previous,
          role: value,
          specialty: roleSpecialties[value][0]
        }
      }

      return {
        ...previous,
        [name]: value
      }
    })
  }


  const handleSubmit = async (event) => {
    event.preventDefault()

    if (loading) return

    if (!formData.name.trim()) {
      setMessage('Please enter a crewmate name.')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const { error } = await supabase
        .from('crewmates')
        .insert([
          {
            name: formData.name.trim(),
            role: formData.role,
            specialty: formData.specialty,
            experience: formData.experience,
            description: formData.description
          }
        ])

      if (error) {
        throw error
      }

      console.log('Crewmate saved successfully!')

      navigate('/crew')
    } catch (error) {
      console.error('Error creating crewmate:', error)

      setMessage(
        error.message || 'Could not save crewmate.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <span className="eyebrow">TEAM BUILDER</span>

      <h1>Create a Crewmate</h1>
      <p>Recruit a new specialist for your XR team.</p>

      <form
        className="crewmate-form"
        onSubmit={handleSubmit}
      >
        <div className="form-group">
          <label htmlFor="name">Crewmate Name</label>

          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter a crewmate name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="role">Team Role</label>

          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="Developer">Developer</option>
            <option value="Designer">Designer</option>
            <option value="3D Artist">3D Artist</option>
            <option value="Engineer">Engineer</option>
          </select>
        </div>

        
        <div className="form-group">
          <label htmlFor="specialty">
            Specialty
          </label>

          <select
            id="specialty"
            name="specialty"
            value={formData.specialty}
            onChange={handleChange}
          >
            {roleSpecialties[formData.role].map(
              (specialty) => (
                <option
                  key={specialty}
                  value={specialty}
                >
                  {specialty}
                </option>
              )
            )}
          </select>

          <small className="field-hint">
            Specialties are based on the selected team role.
          </small>
        </div>


        <div className="form-group">
          <label>Experience Level</label>

          <div className="choice-group">
            {[
              'Beginner',
              'Intermediate',
              'Expert'
            ].map((level) => (
              <label
                className="choice-option"
                key={level}
              >
                <input
                  type="radio"
                  name="experience"
                  value={level}
                  checked={
                    formData.experience === level
                  }
                  onChange={handleChange}
                />
                {level}
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">
            Crewmate Description
          </label>

          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your crewmate's skills..."
            rows="4"
          />
        </div>

        <button
          className="btn btn-primary"
          type="submit"
          disabled={loading}
        >
          <UserPlus size={18} />
          {loading
            ? 'Creating...'
            : 'Create Crewmate'}
        </button>

        {message && (
          <p className="form-error" role="alert">
            {message}
          </p>
        )}
      </form>
    </div>
  )
}

export default CreateCrewmate


