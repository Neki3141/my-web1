import { profile } from '../../profile'
import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <div className='about-bg'>

      <div className='about-card'>
        <p className="about-role">{profile.role}</p>
        <h1>{profile.name}</h1>
        <blockquote><mark>{profile.quote}</mark></blockquote>
      </div>
      <figure className="photo">
        <img src={profile.photo} alt={`Photo of ${profile.name}`} width="320" height="380" />
      </figure>
      </div>
    </section>
  )
}
