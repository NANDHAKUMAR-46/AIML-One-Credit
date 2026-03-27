export interface ContactInfo {
  phone: string
  email: string
  linkedin: string
}

export interface Skill {
  id: number
  name: string
}

export interface Certificate {
  id: number
  title: string
}

export interface Experience {
  id: number
  description: string
}

export interface Language {
  id: number
  language: string
  proficiency: string
}

export interface PortfolioData {
  name: string
  title: string
  summary: string
  contact: ContactInfo
  skills: Skill[]
  education: {
    school: string
    degree: string
  }
  certificates: Certificate[]
  internship: {
    title: string
    courseTitle: string
    duration: string
    organization: string
    certificateId: string
    studentId: string
  }
  experience: Experience[]
  languages: Language[]
}
