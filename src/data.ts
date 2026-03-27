import type { PortfolioData } from './types'

export const portfolioData: PortfolioData = {
  name: 'NANDHAKUMAR K',
  title: 'AI/ML Engineer & Full Stack Developer',
  subtitle: 'Building the Future with AI & Technology',
  summary: 'Passionate AI/ML Engineer and Full Stack Developer with expertise in machine learning, deep learning, and modern web technologies. Experienced in developing intelligent systems and scalable applications.',
  about: 'As a dedicated AI/ML Engineer, I specialize in creating innovative solutions that leverage cutting-edge technologies. My journey in technology began with a fascination for artificial intelligence and machine learning, leading me to pursue a degree in Artificial Intelligence and Machine Learning. I have hands-on experience with various AI frameworks, cloud platforms, and modern development practices. When I\'m not coding, you can find me exploring new technologies, contributing to open-source projects, or mentoring aspiring developers.',
  avatar: '/profile.svg',
  contact: {
    phone: '8098108721',
    email: 'nandhakumar465@gmail.com',
    linkedin: 'https://www.linkedin.com/in/nandhakumar-karupparan-bb39662a3',
    github: 'https://github.com/nandhakumar-k',
    location: 'Tiruchengode, Tamil Nadu, India'
  },
  skills: [
    // Technical Skills
    { id: 1, name: 'Python', level: 95, category: 'technical', icon: '🐍' },
    { id: 2, name: 'Machine Learning', level: 90, category: 'technical', icon: '🤖' },
    { id: 3, name: 'Deep Learning', level: 85, category: 'technical', icon: '🧠' },
    { id: 4, name: 'TensorFlow', level: 88, category: 'technical', icon: '🔶' },
    { id: 5, name: 'PyTorch', level: 82, category: 'technical', icon: '🔥' },
    { id: 6, name: 'React', level: 90, category: 'technical', icon: '⚛️' },
    { id: 7, name: 'TypeScript', level: 85, category: 'technical', icon: '📘' },
    { id: 8, name: 'Node.js', level: 80, category: 'technical', icon: '🟢' },
    { id: 9, name: 'JavaScript', level: 88, category: 'technical', icon: '🟨' },
    { id: 10, name: 'SQL', level: 75, category: 'technical', icon: '🗄️' },

    // Tools & Technologies
    { id: 11, name: 'Docker', level: 78, category: 'tools', icon: '🐳' },
    { id: 12, name: 'Kubernetes', level: 70, category: 'tools', icon: '☸️' },
    { id: 13, name: 'AWS', level: 75, category: 'tools', icon: '☁️' },
    { id: 14, name: 'Git', level: 85, category: 'tools', icon: '📚' },
    { id: 15, name: 'Linux', level: 80, category: 'tools', icon: '🐧' },

    // Soft Skills
    { id: 16, name: 'Problem Solving', level: 95, category: 'soft', icon: '🧩' },
    { id: 17, name: 'Creative Thinking', level: 90, category: 'soft', icon: '💡' },
    { id: 18, name: 'Team Leadership', level: 85, category: 'soft', icon: '👥' },
    { id: 19, name: 'Communication', level: 88, category: 'soft', icon: '💬' },
    { id: 20, name: 'Time Management', level: 90, category: 'soft', icon: '⏰' },

    // Programming Languages
    { id: 21, name: 'C++', level: 75, category: 'languages', icon: '⚡' },
    { id: 22, name: 'Java', level: 70, category: 'languages', icon: '☕' },
    { id: 23, name: 'R', level: 65, category: 'languages', icon: '📊' }
  ],
  education: [
    {
      id: 1,
      institution: 'K S. Rangasamy College of Technology',
      degree: 'Bachelor of Engineering',
      field: 'Artificial Intelligence and Machine Learning',
      duration: '2021 - 2025',
      gpa: '8.5/10',
      achievements: [
        'Deans List for Academic Excellence',
        'Active member of IEEE Student Chapter',
        'Led multiple AI/ML projects'
      ]
    }
  ],
  certificates: [
    {
      id: 1,
      title: 'AI-ML Virtual Internship',
      issuer: 'Google for Developers',
      date: 'June 2025',
      credentialId: '182dba5d9a104a1dc5f93463a3a4b664'
    },
    {
      id: 2,
      title: 'Rocket Science Project Development Course',
      issuer: 'ISRO Training Program',
      date: '2024',
      credentialId: 'RSPDC-2024-001'
    },
    {
      id: 3,
      title: 'Introduction to Responsible AI',
      issuer: 'Microsoft Learn',
      date: '2024',
      credentialId: 'MS-AI-RESP-2024'
    },
    {
      id: 4,
      title: 'VIKSIT BHARAT @2047',
      issuer: 'Government of India',
      date: '2024',
      credentialId: 'VB-2047-2024'
    },
    {
      id: 5,
      title: 'JASC 2024 E-Learning',
      issuer: 'JASC Foundation',
      date: '2024',
      credentialId: 'JASC-EL-2024'
    }
  ],
  projects: [
    {
      id: 1,
      title: 'AI-Powered Medical Diagnosis System',
      description: 'Developed a machine learning model for early disease detection using computer vision and deep learning techniques. Achieved 94% accuracy in detecting skin cancer from medical images.',
      technologies: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'React'],
      githubUrl: 'https://github.com/nandhakumar-k/medical-ai',
      liveUrl: 'https://medical-ai-demo.vercel.app',
      featured: true
    },
    {
      id: 2,
      title: 'Smart Traffic Management System',
      description: 'Built an IoT-based traffic management system using computer vision and reinforcement learning to optimize traffic flow in urban areas.',
      technologies: ['Python', 'PyTorch', 'OpenCV', 'Raspberry Pi', 'MQTT'],
      githubUrl: 'https://github.com/nandhakumar-k/smart-traffic',
      featured: true
    },
    {
      id: 3,
      title: 'Personal Finance Tracker',
      description: 'Full-stack web application for personal finance management with AI-powered expense categorization and budget recommendations.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Chart.js'],
      githubUrl: 'https://github.com/nandhakumar-k/finance-tracker',
      liveUrl: 'https://finance-tracker-demo.vercel.app',
      featured: false
    },
    {
      id: 4,
      title: 'NLP Chatbot for Customer Support',
      description: 'Intelligent chatbot using natural language processing for automated customer support with sentiment analysis and multi-language support.',
      technologies: ['Python', 'NLTK', 'TensorFlow', 'FastAPI', 'React'],
      githubUrl: 'https://github.com/nandhakumar-k/nlp-chatbot',
      featured: false
    }
  ],
  experience: [
    {
      id: 1,
      title: 'AI/ML Research Assistant',
      company: 'K.S. Rangasamy College of Technology',
      duration: '2023 - Present',
      description: 'Conducting research in artificial intelligence and machine learning, focusing on computer vision applications and deep learning models.',
      achievements: [
        'Published 2 research papers in international conferences',
        'Developed AI models with 95%+ accuracy rates',
        'Mentored 15+ junior students in AI/ML projects'
      ],
      technologies: ['Python', 'TensorFlow', 'PyTorch', 'OpenCV']
    },
    {
      id: 2,
      title: 'Rocket Science Project Developer',
      company: 'ISRO Training Program',
      duration: '2022 - 2024',
      description: 'Worked on rocket propulsion systems and space technology projects as part of the Indian Space Research Organization training program.',
      achievements: [
        'Successfully completed 4 levels of rocket science training',
        'Designed and tested miniature rocket propulsion systems',
        'Collaborated with ISRO scientists on space mission planning'
      ],
      technologies: ['CAD Software', 'Simulation Tools', 'Materials Science']
    },
    {
      id: 3,
      title: 'Tamil Nadu Science Forum Member',
      company: 'Tamil Nadu Science Forum',
      duration: '2021 - Present',
      description: 'Active member promoting scientific awareness and conducting science education programs across Tamil Nadu.',
      achievements: [
        'Organized 20+ science awareness workshops',
        'Reached 5000+ students through educational programs',
        'Coordinated inter-college science competitions'
      ],
      technologies: ['Presentation Tools', 'Educational Software']
    }
  ],
  languages: [
    { id: 1, language: 'Tamil', proficiency: 'Native', level: 100 },
    { id: 2, language: 'English', proficiency: 'Fluent', level: 90 },
    { id: 3, language: 'Hindi', proficiency: 'Intermediate', level: 60 }
  ],
  testimonials: [
    {
      id: 1,
      name: 'Dr. S. Kumar',
      position: 'Professor & HOD',
      company: 'K.S. Rangasamy College of Technology',
      message: 'Nandhakumar is an exceptional student with remarkable talent in AI/ML. His dedication to research and innovative problem-solving approach sets him apart. He has consistently demonstrated leadership in academic projects.'
    },
    {
      id: 2,
      name: 'Dr. R. Priya',
      position: 'AI Research Scientist',
      company: 'ISRO',
      message: 'Working with Nandhakumar on rocket science projects was inspiring. His technical expertise and passion for space technology are truly commendable. A promising talent in the field of aerospace engineering.'
    },
    {
      id: 3,
      name: 'M. Rajesh',
      position: 'CEO',
      company: 'TechEdu Solutions',
      message: 'Nandhakumar\'s internship work exceeded our expectations. His ability to grasp complex concepts quickly and deliver high-quality solutions makes him an asset to any technical team.'
    }
  ],
  blogPosts: [
    {
      id: 1,
      title: 'Building AI Models for Medical Diagnosis: A Complete Guide',
      excerpt: 'Learn how to develop machine learning models for medical image analysis and disease detection using TensorFlow and computer vision techniques.',
      date: '2024-03-15',
      readTime: 8,
      tags: ['AI', 'Machine Learning', 'Healthcare', 'TensorFlow'],
      slug: 'building-ai-models-medical-diagnosis'
    },
    {
      id: 2,
      title: 'The Future of Space Technology: AI and Automation',
      excerpt: 'Exploring how artificial intelligence is revolutionizing space exploration, from autonomous spacecraft to intelligent mission planning systems.',
      date: '2024-02-28',
      readTime: 6,
      tags: ['Space Technology', 'AI', 'Automation', 'ISRO'],
      slug: 'future-space-technology-ai-automation'
    },
    {
      id: 3,
      title: 'Mastering React: Advanced Patterns and Best Practices',
      excerpt: 'Deep dive into advanced React concepts including custom hooks, render props, compound components, and performance optimization techniques.',
      date: '2024-02-10',
      readTime: 12,
      tags: ['React', 'JavaScript', 'Web Development', 'Frontend'],
      slug: 'mastering-react-advanced-patterns'
    }
  ],
  socialLinks: {
    github: 'https://github.com/nandhakumar-k',
    linkedin: 'https://www.linkedin.com/in/nandhakumar-karupparan-bb39662a3',
    twitter: 'https://twitter.com/nandhakumar_k'
  }
}
