import { journey } from './journey.data'
import JourneyItem from './JourneyItem'
import './Journey.css'

export default function Journey() {
  return (
    <section id="journey">
      <h2>Learning journey</h2>
      <ol className="journey">
        {journey.map((c) => <JourneyItem key={c.title} course={c} />)}
      </ol>
    </section>
  )
}
