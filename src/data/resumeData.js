// Resume PDF served from public/resume/
export const RESUME_URL = '/resume/Ramesh%20Soni%20-%20Resume.pdf'
export const RESUME_DOWNLOAD_NAME = 'Ramesh_Soni_Resume.pdf'

export const PROFILE = {
  name: 'Ramesh Soni',
  fullName: 'Ramesh Sadashiv Soni',
  role: '· Computer Science student learning DevOps, React, ML and Data analyst',
  status: 'Available for internships',
  email: 'rameshsoni2349@gmail.com',
  phone: '+91 7304091901',
  phoneHref: 'tel:+917304091901',
  githubUrl: 'https://github.com/rameshsoni2349-sys',
  linkedinUrl: 'https://www.linkedin.com/in/ramesh701b/',
  tagline:
    'I ramesh soni build and deploy ML apps like a Heart Disease Prediction app on Streamlit, containerized with Docker. Currently exploring DevOps and React',
  about: [
    'Computer Science undergraduate (5th semester, B.Sc. CS at Dolat Usha Institute, VNSGU) focused on DevOps engineering, containerization, and practical cloud deployment. I care about turning code that works locally into repeatable, version-controlled builds that ship cleanly.',
    'Recently shipped a Heart Disease Prediction web app end-to-end — from training the Scikit-learn model and wrapping it in Streamlit to containerizing with Docker and deploying on Streamlit Cloud. Outside project work, I practice CI/CD automation across GitHub Actions, GitLab CI, and Jenkins alongside AWS (EC2, S3, IAM), Terraform, Ansible, and Grafana monitoring.',
  ],
  location:'Gujarat, Valsad'
}

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Technical Stack' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const PROJECTS = [
  {
    name: 'Heart Disease Prediction',
    type: 'ML Web Application · Containerized Deployment',
    summary:
      'End-to-end machine learning web application predicting heart disease probability from clinical inputs, packaged with Docker for consistent environments and hosted publicly on Streamlit Cloud.',
    meta: [
      { label: 'Model', value: 'Scikit-learn' },
      { label: 'Interface', value: 'Streamlit' },
      { label: 'Runtime', value: 'Docker' },
      { label: 'Hosting', value: 'Streamlit Cloud' },
    ],
    highlights: [
      'Trained a classification model and integrated it into a full-stack Streamlit web app accepting clinical feature inputs.',
      'Containerized the application with Docker to guarantee reproducible builds and consistent behavior across environments.',
      'Deployed the live application on Streamlit Cloud for direct end-user testing.',
      'Managed source code with Git and GitHub using structured branching, commits, and version-controlled releases.',
    ],
    tags: ['Python', 'Streamlit', 'Scikit-learn', 'Docker', 'GitHub'],
    liveUrl: 'https://heart-disease-prediction2499.streamlit.app/',
    sourceUrl: 'https://github.com/rameshsoni2349-sys/Heart-Disease-Prediction.git',
  },
]

export const SKILL_GROUPS = [
  {
    heading: 'Infrastructure & Delivery',
    rows: [
      {
        label: 'DevOps & CI/CD',
        items: ['Docker', 'Docker Compose', 'GitHub Actions', 'GitLab CI', 'Jenkins'],
      },
      {
        label: 'Cloud & IaC',
        items: ['AWS (EC2, S3, IAM)', 'Terraform', 'Ansible'],
      },
      {
        label: 'Monitoring',
        items: ['Grafana'],
      },
      {
        label: 'Version Control',
        items: ['Git', 'GitHub', 'GitLab'],
      },
    ],
  },
  {
    heading: 'Application & Systems',
    rows: [
      {
        label: 'Languages & Frameworks',
        items: ['Python', 'JavaScript', 'React', 'Node.js', 'Express.js', 'SQL'],
      },
      {
        label: 'Databases',
        items: ['MongoDB', 'MySQL', 'PostgreSQL (RDBMS)'],
      },
      {
        label: 'Operating Systems',
        items: ['Linux (Ubuntu)', 'Windows'],
      },
    ],
  },
]

export const SOFT_SKILLS = [
  'Communication',
  'Teamwork',
  'Adaptability',
  'Problem Solving',
  'Time Management',
  'Self-Motivated Learner',
]

export const LANGUAGES = [
  { name: 'Hindi', level: 'Native' },
  { name: 'Gujarati', level: 'Native' },
  { name: 'English', level: 'Fluent' },
]

export const EDUCATION = [
  {
    school: 'Dolat Usha Institute, VNSGU',
    location: 'Gujarat, India',
    degree: 'Bachelor of Science in Computer Science (B.Sc. CS)',
    period: '5th Semester · Ongoing',
    score: 'SGPA 8.64 / 10',
  },
  {
    school: 'R.M and V.M Desai Vidyadham Senior Secondary School',
    location: 'Gujarat, India',
    degree: 'Higher Secondary (12th Standard)',
    period: 'Completed',
    score: null,
  },
]
