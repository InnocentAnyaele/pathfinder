export interface RequiredSkill {
  skill: string
  demandPct: number
  trend: 'rising' | 'stable' | 'falling'
  history: number[]
}

export interface Course {
  id: string
  name: string
  skills: string[]
}

export interface Concentration {
  id: string
  name: string
  courses: Course[]
  occupation: {
    name: string
    requiredSkills: RequiredSkill[]
  }
}

export const degreeName = "Master's in Information Technology"

export const concentrations: Concentration[] = [
  {
    id: 'swe',
    name: 'Software Engineering',
    courses: [
      { id: 'c1', name: 'Software Architecture & Design', skills: ['System design', 'Design patterns', 'Microservices'] },
      { id: 'c2', name: 'Algorithms & Data Structures', skills: ['Algorithms', 'Data structures', 'Python'] },
      { id: 'c3', name: 'Database Systems', skills: ['SQL', 'Database design'] },
      { id: 'c4', name: 'Software Testing', skills: ['Unit testing', 'Test automation'] },
    ],
    occupation: {
      name: 'Software Engineer',
      requiredSkills: [
        { skill: 'System design', demandPct: 84, trend: 'stable', history: [81, 82, 83, 84, 84, 84] },
        { skill: 'Python', demandPct: 80, trend: 'stable', history: [77, 78, 79, 79, 80, 80] },
        { skill: 'SQL', demandPct: 74, trend: 'stable', history: [72, 73, 73, 74, 74, 74] },
        { skill: 'Cloud infrastructure (AWS)', demandPct: 78, trend: 'rising', history: [52, 60, 66, 71, 75, 78] },
        { skill: 'Docker & Kubernetes', demandPct: 71, trend: 'rising', history: [38, 46, 54, 61, 67, 71] },
        { skill: 'CI/CD pipelines', demandPct: 64, trend: 'rising', history: [35, 41, 48, 54, 60, 64] },
        { skill: 'Microservices', demandPct: 58, trend: 'rising', history: [34, 39, 44, 49, 54, 58] },
        { skill: 'System monitoring', demandPct: 46, trend: 'rising', history: [22, 27, 32, 37, 42, 46] },
      ],
    },
  },
  {
    id: 'cyber',
    name: 'Cybersecurity',
    courses: [
      { id: 'c5', name: 'Network Security', skills: ['Network protocols', 'Firewalls'] },
      { id: 'c6', name: 'Cryptography', skills: ['Cryptography', 'PKI'] },
      { id: 'c7', name: 'Security Fundamentals', skills: ['Risk assessment', 'Security policy'] },
    ],
    occupation: {
      name: 'Security Analyst',
      requiredSkills: [
        { skill: 'Network protocols', demandPct: 76, trend: 'stable', history: [73, 74, 75, 75, 76, 76] },
        { skill: 'Firewalls', demandPct: 68, trend: 'stable', history: [65, 66, 67, 67, 68, 68] },
        { skill: 'Risk assessment', demandPct: 55, trend: 'stable', history: [52, 53, 54, 54, 55, 55] },
        { skill: 'Cloud security', demandPct: 66, trend: 'rising', history: [30, 38, 46, 54, 60, 66] },
        { skill: 'SIEM tools', demandPct: 58, trend: 'rising', history: [28, 34, 41, 47, 53, 58] },
        { skill: 'Incident response', demandPct: 61, trend: 'rising', history: [37, 43, 48, 53, 57, 61] },
        { skill: 'Penetration testing', demandPct: 49, trend: 'rising', history: [26, 31, 36, 41, 45, 49] },
      ],
    },
  },
  {
    id: 'data',
    name: 'Data Science',
    courses: [
      { id: 'c8', name: 'Statistical Methods', skills: ['Statistics', 'Python'] },
      { id: 'c9', name: 'Machine Learning', skills: ['Machine learning', 'Python', 'Data modeling'] },
      { id: 'c10', name: 'Data Engineering Basics', skills: ['SQL', 'Data pipelines'] },
    ],
    occupation: {
      name: 'Data Scientist',
      requiredSkills: [
        { skill: 'Statistics', demandPct: 79, trend: 'stable', history: [76, 77, 78, 78, 79, 79] },
        { skill: 'Python', demandPct: 82, trend: 'stable', history: [79, 80, 81, 81, 82, 82] },
        { skill: 'Machine learning', demandPct: 75, trend: 'stable', history: [70, 72, 73, 74, 75, 75] },
        { skill: 'SQL', demandPct: 70, trend: 'stable', history: [67, 68, 69, 69, 70, 70] },
        { skill: 'Data visualization', demandPct: 52, trend: 'rising', history: [30, 35, 40, 45, 49, 52] },
        { skill: 'Cloud data platforms', demandPct: 57, trend: 'rising', history: [26, 33, 39, 46, 52, 57] },
      ],
    },
  },
]

function norm(s: string) {
  return s.trim().toLowerCase()
}

export function getTaughtSkills(c: Concentration): string[] {
  const set = new Set<string>()
  c.courses.forEach((course) => course.skills.forEach((s) => set.add(s)))
  return Array.from(set)
}

export function getGapAnalysis(c: Concentration) {
  const taught = getTaughtSkills(c)
  const taughtNorm = new Set(taught.map(norm))
  const matched = c.occupation.requiredSkills.filter((r) => taughtNorm.has(norm(r.skill)))
  const gap = c.occupation.requiredSkills.filter((r) => !taughtNorm.has(norm(r.skill)))
  const matchPct = c.occupation.requiredSkills.length
    ? Math.round((matched.length / c.occupation.requiredSkills.length) * 100)
    : 0
  return { taught, matched, gap, matchPct }
}

export function courseTeaches(course: Course, skill: string): boolean {
  return course.skills.some((s) => norm(s) === norm(skill))
}
