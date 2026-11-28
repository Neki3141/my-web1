// Projects shown as cards. Leave `link` or `code` empty to hide that link.
// `image`: put a screenshot in public/projects/ (e.g. public/projects/portfolio.png)
// and write '/projects/portfolio.png'. Leave it empty to show a placeholder.

export const projects = [
  {
    name: 'Portfolio website',
    image: '/projects/portfolio.png',
    description: 'This site. A one-page introduction built with React and Vite.',
    tech: ['React', 'TypeScript', 'CSS'],
    link: '',
    code: 'https://github.com/your-username/profile',
  },
  {
    name: 'Project two',
    image: '',
    description: 'One or two sentences about what it does and why you built it.',
    tech: ['Python'],
    link: '',
    code: '',
  },
  {
    name: 'Project three',
    image: '',
    description: 'One or two sentences about what it does and why you built it.',
    tech: ['C++'],
    link: '',
    code: '',
  },
]

export type Project = (typeof projects)[number]
