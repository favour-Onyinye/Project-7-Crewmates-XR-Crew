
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
