import { profile, contact } from '../../profile'
import './Footer.css'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <h2>Get in touch</h2>
      <ul className="contact">
        <li>Email <a href={`mailto:${contact.email}`}>{contact.email}</a></li>
        <li>GitHub <a href={contact.github}>{contact.github.replace('https://', '')}</a></li>
        <li>LinkedIn <a href={contact.linkedin}>{contact.linkedin.replace('https://www.', '')}</a></li>
        <li>Based in <span>{contact.location}</span></li>
      </ul>
      <p className="copy">© {year} {profile.name}</p>
    </footer>
  )
}
