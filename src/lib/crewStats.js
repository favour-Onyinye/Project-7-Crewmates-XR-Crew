
export function calculateCrewStats(crewmates) {
  const total = crewmates.length

  const experienceCounts = {
    Beginner: 0,
    Intermediate: 0,
    Expert: 0
  }

  const roleCounts = {}

  crewmates.forEach((crewmate) => {
    const experience = crewmate.experience
    const role = crewmate.role

    if (experience in experienceCounts) {
      experienceCounts[experience] += 1
    }

    if (role) {
      roleCounts[role] = (roleCounts[role] || 0) + 1
    }
  })

  const expertCount = experienceCounts.Expert

  const expertPercentage = total
    ? Math.round((expertCount / total) * 100)
    : 0

  const mostCommonRole = Object.entries(roleCounts)
    .sort((a, b) => b[1] - a[1])[0]?.[0] || 'None'

  const experiencePercentages = Object.entries(
    experienceCounts
  ).map(([level, count]) => ({
    level,
    count,
    percentage: total
      ? Math.round((count / total) * 100)
      : 0
  }))

  return {
    total,
    expertCount,
    expertPercentage,
    mostCommonRole,
    experienceCounts,
    experiencePercentages,
    roleCounts
  }
}

export function calculateCrewSuccess(crewmates) {
  if (crewmates.length === 0) {
    return {
      score: 0,
      level: 'Building',
      message: 'Create your first crewmate!'
    }
  }

  const uniqueRoles = new Set(
    crewmates.map((crew) => crew.role)
  ).size

  const uniqueSpecialties = new Set(
    crewmates.map((crew) => crew.specialty)
  ).size

  const expertCount = crewmates.filter(
    (crew) => crew.experience === 'Expert'
  ).length

  const rolePoints = Math.min(
    uniqueRoles * 10,
    40
  )

  const specialtyPoints = Math.min(
    uniqueSpecialties * 10,
    40
  )

  const expertPoints = Math.min(
    expertCount * 10,
    20
  )

  const score =
    rolePoints + specialtyPoints + expertPoints

  if (score >= 75) {
    return {
      score,
      level: 'Elite',
      message: 'Your XR crew is mission-ready!'
    }
  }

  if (score >= 45) {
    return {
      score,
      level: 'Growing',
      message: 'Your team is becoming stronger!'
    }
  }

  return {
    score,
    level: 'Building',
    message: 'Recruit more specialists!'
  }
}

