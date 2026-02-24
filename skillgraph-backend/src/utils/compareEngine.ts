import skillsData from "../data/skills.json";

export function compareRoles(roleA: string, roleB: string, userSkills: any[]) {
  const dataA = (skillsData as any)[roleA];
  const dataB = (skillsData as any)[roleB];
  const possessed = new Set(userSkills.map(s => s.name.toLowerCase().trim()));

  const skillsA = Object.keys(dataA);
  const skillsB = Object.keys(dataB);

  const overlap = skillsA.filter(skill => skillsB.includes(skill));
  const uniqueA = skillsA.filter(skill => !skillsB.includes(skill));
  const uniqueB = skillsB.filter(skill => !skillsA.includes(skill));

  const getRemainingHours = (skills: string[], roleObj: any) => 
    skills.reduce((sum, skill) => !possessed.has(skill.toLowerCase()) ? sum + roleObj[skill].hours : sum, 0);

  const hoursA = getRemainingHours(skillsA, dataA);
  const hoursB = getRemainingHours(skillsB, dataB);

  // Path Selection Logic
  const easierRole = hoursA <= hoursB ? roleA : roleB;
  const timeSaved = Math.abs(hoursA - hoursB);

  return {
    overlap,
    uniqueA: { name: roleA, skills: uniqueA, remainingHours: hoursA },
    uniqueB: { name: roleB, skills: uniqueB, remainingHours: hoursB },
    recommendation: {
      easierPathName: easierRole,
      reason: `You are ${timeSaved} hours closer to mastering ${easierRole} based on your current expertise.`
    }
  };
}