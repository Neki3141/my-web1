import { skills, type Skill } from './skills.data'
import './Skills.css'

// `icon` starting with '/' is your own file in public/ (e.g. '/icons/arduino.svg').
// Otherwise it's a Devicon name, loaded from a CDN pinned to one version.
const iconUrl = (icon: string) =>
  icon.startsWith('/')
    ? icon
    : `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${icon}/${icon}-original.svg`

export default function Skills() {
  return (
    <section id="skills">
      <h2>Technologies I've learned</h2>
      <dl className="skills">
        {skills.map((s) => (
          <div key={s.group}>
            <dt>{s.group}</dt>
            <dd>
              <ul>
                {s.items.map((item: Skill) => (
                  <li key={item.name}>
                    {item.icon && <img src={iconUrl(item.icon)} alt="" width="20" height="20" />}
                    {item.name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
