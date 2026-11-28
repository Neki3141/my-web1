import { profile } from '../../profile'
import ThemeToggle from './ThemeToggle'
import './Header.css'

const links = [
  ['#about', 'About'],
  ['#skills', 'Skills'],
  ['#projects', 'Projects'],
  ['#journey', 'Journey'],
  ['#contact', 'Contact'],
]

export default function Header() {
  return (
    <header className="header">
      <a href="#about" className="header-name">{profile.name}</a>
      <nav aria-label="Main">
        {links.map(([href, label]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>
      <ThemeToggle />
    </header>
  )
}
