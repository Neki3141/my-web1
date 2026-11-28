// Technologies shown in the Skills section, grouped.
// `icon` is a Devicon name: search at https://devicon.dev (e.g. 'javascript', 'nodejs').
// Own icon: put the file in public/icons/ and write icon: '/icons/my-icon.svg'.
// Leave `icon` out to show the name without a logo.

export const skills = [
  {
    group: 'Languages',
    items: [
      { name: 'C', icon: 'c' },
      { name: 'C++', icon: 'cplusplus' },
      { name: 'Python', icon: 'python' },
      { name: 'TypeScript', icon: 'typescript' },
    ],
  },
  {
    group: 'Frontend',
    items: [
      { name: 'HTML', icon: 'html5' },
      { name: 'CSS', icon: 'css3' },
      { name: 'React', icon: 'react' },
    ],
  },
  {
    group: 'Tools',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'Linux', icon: 'linux' },
      { name: 'Vite', icon: 'vitejs' },
      { name: 'Arduino', icon: '/icons/arduino.svg'}
    ],
  },
]

export type Skill = { name: string; icon?: string }
