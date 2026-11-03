import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Save,
  CheckCircle,
  Trash2
} from 'lucide-react'

import { supabase } from '../lib/supabaseClient'
import { roleSpecialties } from '../lib/crewOptions'


function EditCrewmate() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    role: 'Developer',
    specialty: 'Unity',
    experience: 'Beginner',
    description: ''
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => {
    let active = true

    async function fetchCrewmate() {
      setLoading(true)
      setError('')
      setSuccess('')
      setLoadFailed(false)

      try {
        const { data, error } = await supabase
          .from('crewmates')
          .select('*')
          .eq('id', id)
          .maybeSingle()

        if (error) throw error

        if (!data) {
          throw new Error('Crewmate not found.')
        }

        if (active) {
          setFormData({
            name: data.name || '',
            role: data.role || 'Developer',
            specialty: data.specialty || 'Unity',
            experience: data.experience || 'Beginner',
            description: data.description || ''
          })
        }
      } catch (err) {
        console.error('Error loading crewmate:', err)

        if (active) {
          setError(err.message)
          setLoadFailed(true)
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

    setSuccess('')
  }


  const handleSubmit = async (event) => {
    event.preventDefault()

    if (saving || deleting) return

    if (!formData.name.trim()) {
      setError('Crewmate name cannot be empty.')
      return
    }


    if (
      !roleSpecialties[formData.role]?.includes(
        formData.specialty
      )
    ) {
      setError(
        'Please select a valid specialty for this role.'
      )
      return
    }


    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const { data, error } = await supabase
        .from('crewmates')
        .update({
          name: formData.name.trim(),
          role: formData.role,
          specialty: formData.specialty,
          experience: formData.experience,
          description: formData.description
        })
        .eq('id', id)
        .select('*')
        .single()

      if (error) throw error

      setFormData({
        name: data.name,
        role: data.role,
        specialty: data.specialty,
        experience: data.experience,
        description: data.description || ''
      })

      setSuccess('Crewmate updated successfully!')
    } catch (err) {
      console.error('Error updating crewmate:', err)
      setError(err.message || 'Could not update crewmate.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (deleting || saving) return

    const confirmed = window.confirm(
      `Are you sure you want to delete ${formData.name}? ` +
      'This action cannot be undone.'
    )

    if (!confirmed) return

    setDeleting(true)
    setError('')
    setSuccess('')

    try {
      const { data, error } = await supabase
        .from('crewmates')
        .delete()
        .eq('id', id)
        .select('id')
        .single()

      if (error) throw error

      if (!data) {
        throw new Error(
          'Crewmate was not deleted. Please try again.'
        )
      }

      console.log('Crewmate deleted:', data.id)

      navigate('/crew', { replace: true })
    } catch (err) {
      console.error('Error deleting crewmate:', err)
      setError(err.message || 'Could not delete crewmate.')
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="page">
        <h1>Loading Crewmate...</h1>
        <p>Retrieving crewmate information.</p>
      </div>
    )
  }

  if (loadFailed) {
    return (
      <div className="page">
        <h1>Unable to Load Crewmate</h1>
        <p className="form-error">
          {error || 'Crewmate not found.'}
        </p>

        <Link to="/crew" className="btn btn-secondary">
          <ArrowLeft size={18} />
          Back to Gallery
        </Link>
      </div>
    )
  }

  return (
    <div className="page">
      <Link to="/crew" className="back-link">
        <ArrowLeft size={18} />
        Back to Crew Gallery
      </Link>

      <span className="eyebrow">TEAM MANAGEMENT</span>

      <h1>Edit Crewmate</h1>

      <p>
        Update {formData.name}'s information and skills.
      </p>

      <form
        className="crewmate-form"
        onSubmit={handleSubmit}
      >
        <div className="form-group">
          <label htmlFor="name">
            Crewmate Name
          </label>

          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="role">
            Team Role
          </label>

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
            {[
              ...new Set([
                formData.specialty,
                ...(roleSpecialties[formData.role] || [])
              ])
            ].filter(Boolean).map((specialty) => (
              <option
                key={specialty}
                value={specialty}
              >
                {specialty}
              </option>
            ))}
          </select>

          <small className="field-hint">
            Choose a specialty appropriate for this role.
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
            rows="4"
          />
        </div>

        <div className="edit-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={saving || deleting}
          >
            <Save size={18} />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>

          <Link
            to={`/crew/${id}`}
            className="btn btn-secondary"
          >
            Cancel
          </Link>

          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={saving || deleting}
          >
            <Trash2 size={18} />
            {deleting
              ? 'Deleting...'
              : 'Delete Crewmate'}
          </button>
        </div>

        {success && (
          <p className="form-success" role="status">
            <CheckCircle size={18} />
            {success}
          </p>
        )}

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </form>

      <div className="edit-footer">
        <Link to={`/crew/${id}`}>
          View Updated Profile
        </Link>

        <Link to="/crew">
          View Crew Gallery
        </Link>
      </div>
    </div>
  )
}

export default EditCrewmate

