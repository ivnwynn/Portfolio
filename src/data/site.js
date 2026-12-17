// ============================================================
// EDIT THIS FILE to update your portfolio. No component edits needed.
// ============================================================

export const profile = {
  name: 'Ivan',
  initials: 'I',
  role: 'Aspiring web developer',
  email: 'sanjuanivan0522@gmail.com', // TODO: replace
  github: 'https://github.com/ivnwynn', // TODO: e.g. 'https://github.com/your-username'
  linkedin: '', // optional, e.g. 'https://www.linkedin.com/in/your-handle'
  facebook: 'https://www.facebook.com/ivn.wynnn/',
  instagram: 'https://www.instagram.com/ivn.wyn/',
  tagline: 'Learning in public, one project at a time.',
}

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export const about = [
  "I'm a Computer Engineering student from the Philippines with a strong interest in web development, software development, and workflow automation. I'm also studying cybersecurity, which shapes how I think about building things carefully.",
  "I'm still developing my skills, so I learn by building: small, practical projects that solve a real problem. I work independently and like to understand how a thing works before I ship it.",
]

export const interests = [
  'Web development',
  'Software development',
  'Workflow automation',
  'Cybersecurity',
  'Problem-solving',
]

export const skills = [
  { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
  { group: 'Programming', items: ['Python', 'C', 'C++', 'Java'] },
  { group: 'Database', items: ['SQL'] },
  { group: 'Tools and environment', items: ['Git', 'GitHub', 'Linux', 'VS Code'] },
]

// TODO: Fill in each project after you share the repository links.
// - repo: GitHub repository URL (button is disabled until set)
// - demo: live demo URL (leave '' and the button is hidden)
// - image: optional screenshot, e.g. '/projects/my-project.png' (put file in /public/projects)
export const projects = [
  { title: 'Project One', description: 'Describe what this project does.', tech: [], features: [], repo: '', demo: '', image: '' },
  { title: 'Project Two', description: 'Describe what this project does.', tech: [], features: [], repo: '', demo: '', image: '' },
  { title: 'Project Three', description: 'Describe what this project does.', tech: [], features: [], repo: '', demo: '', image: '' },
  { title: 'Project Four', description: 'Describe what this project does.', tech: [], features: [], repo: '', demo: '', image: '' },
]

export const services = [
  {
    icon: 'Globe',
    title: 'Business website development',
    points: ['Responsive websites for small businesses', 'Landing pages', 'Company and service websites'],
  },
  {
    icon: 'Wrench',
    title: 'Website improvement',
    points: ['Responsive design fixes', 'UI cleanup', 'Basic website maintenance'],
  },
  {
    icon: 'LayoutDashboard',
    title: 'Basic web applications',
    points: ['Simple applications', 'Database-connected projects', 'Practical tools for everyday tasks'],
  },
  {
    icon: 'Workflow',
    title: 'Workflow automation',
    points: ['Simple repetitive-task automation', 'Python-based solutions', 'Basic workflow improvements'],
  },
]
