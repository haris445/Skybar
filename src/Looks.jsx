import { useState } from 'react'

const CHOICES = { shape: ['Shape', ['Notch', 'Soft', 'Island']], place: ['Place', ['Top', 'Left', 'Right', 'Floating']], look: ['Look', ['Skybar', 'Black', 'Glass', 'Light']] }

/** A small desktop on which the notch can be tried on. */
export default function Looks() {
  const [c, setC] = useState({ shape: 'Soft', place: 'Top', look: 'Skybar' })
  return (
    <>
      <div className="desk" role="img" aria-label={`A desktop with Skybar: ${c.shape}, ${c.place}, ${c.look}`}>
        <svg viewBox="0 0 800 260" preserveAspectRatio="none" aria-hidden="true"><path d="M0 190Q400 -150 800 190V260H0Z" fill="#58b9ff" opacity=".55" /><path d="M0 250Q400 -90 800 250V260H0Z" fill="#fff" /></svg>
        <div className="window"><i /><b /><b /><b /></div>
        <div className={`mini ${c.shape} ${c.place} ${c.look}`}><span>21°</span><span className="waves">{[0, 1, 2, 3, 4, 5].map(i => <b key={i} style={{ '--i': i }} />)}</span></div>
      </div>
      <div className="choices">
        {Object.entries(CHOICES).map(([k, [title, all]]) => (
          <fieldset key={k}><legend>{title}</legend>
            <div>{all.map(v => <label key={v}><input type="radio" name={k} checked={c[k] === v} onChange={() => setC({ ...c, [k]: v, ...(k === 'shape' && c.place === 'Floating' ? { place: 'Top' } : {}) })} /><span>{v}</span></label>)}</div>
          </fieldset>
        ))}
      </div>
    </>
  )
}
