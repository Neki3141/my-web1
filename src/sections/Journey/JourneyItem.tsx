import type { Course } from './journey.data'
import './JourneyItem.css'

export default function JourneyItem({ course: c }: { course: Course }) {
  return (
    <li className="journey-item">
      <span className="year">{c.year}</span>
      <div>
        <h3>{c.title}</h3>
        <p className="place">{c.place}</p>
        <p>{c.note}</p>
      </div>
    </li>
  )
}
