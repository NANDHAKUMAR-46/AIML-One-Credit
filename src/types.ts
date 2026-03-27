export interface ContactInfo {
  phone: string
  email: string
  linkedin: string
  github?: string
  twitter?: string
  location?: string
}

export interface Skill {
  id: number
  name: string
  level: number // 1-100
  category: 'technical' | 'soft' | 'tools' | 'languages'
  icon?: string
}

export interface Certificate {
  id: number
  title: string
  issuer: string
  date: string
  credentialId?: string
  url?: string
}

export interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  image?: string
  featured: boolean
}

export interface Experience {
  id: number
  title: string
  company: string
  duration: string
  description: string
  achievements: string[]
  technologies?: string[]
}

export interface Education {
  id: number
  institution: string
  degree: string
  field: string
  duration: string
  gpa?: string
  achievements?: string[]
}

export interface Language {
  id: number
  language: string
  proficiency: 'Native' | 'Fluent' | 'Intermediate' | 'Basic'
  level: number // 1-100
}

export interface Testimonial {
  id: number
  name: string
  position: string
  company: string
  message: string
  avatar?: string
}

export interface BlogPost {
  id: number
  title: string
  excerpt: string
  date: string
  readTime: number
  tags: string[]
  slug: string
}

export interface PortfolioData {
  name: string
  title: string
  subtitle?: string
  summary: string
  about: string
  avatar?: string
  contact: ContactInfo
  skills: Skill[]
  education: Education[]
  certificates: Certificate[]
  projects: Project[]
  experience: Experience[]
  languages: Language[]
  testimonials: Testimonial[]
  blogPosts: BlogPost[]
  socialLinks: {
    github?: string
    linkedin?: string
    twitter?: string
    instagram?: string
    youtube?: string
  }
}
