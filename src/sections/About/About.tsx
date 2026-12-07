import { profile } from '../../profile'
import { useState, useEffect, type CSSProperties } from 'react'
import {aboutBackgrounds} from './about.data'
import './About.css'



export default function About() {
  const [index, setIndex] = useState(0)
  const currentBg = aboutBackgrounds[index]
  useEffect(() => {
    const timerID = setInterval(() => {
      // prev is like a snapshot of the previous state value, so we can use it to calculate the next state value.
      // paramter of setIndex is a function that takes the previous state value and returns the next state value.
      setIndex((prev) =>(prev + 1) %  aboutBackgrounds.length);
    }, 1000);
    return () => {
      clearInterval(timerID)
    }
  }, [])
  
  return (
    
    <section id="about" className="about" style={{ '--about-bg': `url(${currentBg})` }  as CSSProperties}>
      <div className='about-card'>
        <p>{index}</p>
         <button onClick={() => setIndex(index + 1)}>Next</button>
        <p className="about-role">{profile.role}</p>
        <h1>{profile.name}</h1>
        <blockquote><mark>{profile.quote}</mark></blockquote>
      </div>
      <figure className="photo">
        <img src={profile.photo} alt={`Photo of ${profile.name}`} width="320" height="380" />
      </figure>
    </section>
  )
}
