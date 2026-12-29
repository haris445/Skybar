import Looks from './Looks.jsx'
import scene from './scene.json'
import { Footer, GetButton, Header, Icon } from './Parts.jsx'
import { site } from './site.config.js'

const HOLDS = [['MUSIC', 'Music'], ['CAL', 'Calendar'], ['WIFI', 'Wi-Fi'], ['BUBBLE', 'Messages'], ['TRAY', 'Files'], ['TIMER', 'Timer'], ['SUN', 'Weather'], ['VOL2', 'Volume'], ['GAUGE', 'System']]

// Three columns of cards. The pictures are the real app.
const CARDS = [
  [{ img: 'wifi', w: 1336, h: 631, tone: 'sky', title: 'Wi-Fi and Bluetooth', text: 'Join a network, type the password or connect your headphones. No trip to Windows Settings.', alt: 'The Wi-Fi list inside the notch' },
    { img: 'timer', w: 1336, h: 367, tone: 'butter', title: 'A timer you can see', text: 'Pick a time and keep working. It counts down in the closed notch.', alt: 'A 25 minute timer in the notch' }],
  [{ img: 'n-short', w: 804, h: 136, tone: 'peach', title: 'Messages, then quiet', text: 'Each one stays about two seconds. Point at it to open the whole list.', alt: 'A message from Maya in the notch' },
    { img: 'stats', w: 1336, h: 519, tone: 'mint', title: 'Why is it slow?', text: 'Processor, memory, graphics and storage in plain words, and which apps use the most memory.', alt: 'Processor, memory, graphics and storage in the notch' }],
  [{ img: 'drop', w: 1336, h: 367, tone: 'mint', title: 'Drop it, send it', text: "Drag files onto the notch to keep them for later, or share them with nearby PCs and your apps.", alt: 'Files held over the notch, with places for Tray and Share' },
    { img: 't-volume', w: 528, h: 80, tone: 'sky', title: 'A calmer volume bar', text: 'Volume, brightness, charging and copied text each get one small, short reply.', alt: 'A small volume bar in the notch' }],
]

const PRIVATE = [
  ['Messages stay here', 'Skybar shows your notifications on your laptop and never sends them anywhere.'],
  ['No account', 'Nothing to sign up for. There is no Skybar server collecting anything.'],
  ['Camera only when you ask', 'It is on while you use the mirror, and off the moment you close it.'],
  ['Few things go online', 'The weather, song lyrics, the check for updates, and a calendar if you connect one. The first three have an off switch.'],
]

const ASK = [
  ['What does it cost?', 'Nothing. Skybar is free, with no ads and no account.'],
  ['Will it get in the way of games?', 'No. In full screen the notch hides, and so does the Alt key control. Over a maximised window it shrinks to a thin line.'],
  ['Why might Windows warn me when I install it?', 'Windows warns about any new app that has no paid certificate, and Skybar is one of those. If you see the blue box, press More info, then Run anyway. If Smart App Control is on, Windows may block Skybar completely. Only download it from this website.'],
  ['How do I update or remove it?', 'Skybar tells you when a new version is ready. Press Update, and a few seconds later it is back with your settings. To remove it, open Windows Settings, then Apps, and choose Skybar.'],
]

export default function App() {
  return (
    <>
      <div className="hero">
        <div className="scene" aria-hidden="true">
          <img src="./art/back.webp" alt="" width="2400" height="1350" fetchPriority="high" />
          {Object.entries(scene).map(([n, [x, y, w]]) => <img key={n} className={`fly ${n}`} src={`./art/${n}.webp`} alt="" style={{ left: `${x}%`, top: `${y}%`, width: `${w}%` }} />)}
        </div>
        <Header />
        <div className="hello">
          <h1>Your PC just got <em>a <span>notch.<svg viewBox="0 0 220 16" preserveAspectRatio="none" aria-hidden="true"><path d="M3 11C60 3 150 2 217 7C150 5 70 7 20 14" /></svg></span></em></h1>
          <p>Music, calendar, Wi-Fi, files and messages at the top of your screen. There when you point at it, gone when you don't.</p>
          <div className="row"><GetButton /><a className="btn" href="#features">See what it does</a></div>
        </div>
      </div>

      <main>
        <section className="wrap split">
          <div>
            <h2>All the small things, one glance up</h2>
            <p>One quiet place at the top of your screen, in place of nine windows and menus.</p>
          </div>
          <ul className="grid9">{HOLDS.map(([i, n]) => <li key={n}><Icon n={i} />{n}</li>)}</ul>
        </section>

        <section id="features" className="wrap">
          <h2 className="mid">Made for what you do all day</h2>
          <div className="cards">
            {CARDS.map((col, i) => <div key={i}>{col.map(c => (
              <article key={c.img} className={`card ${c.tone}`}>
                <div className={`pic ${c.img}`}><img src={`./img/${c.img}.webp`} width={c.w} height={c.h} alt={c.alt} loading="lazy" /></div>
                <h3>{c.title}</h3><p>{c.text}</p>
              </article>
            ))}</div>)}
          </div>
        </section>

        <section id="keyboard" className="night">
          <div className="wrap split">
            <div>
              <h2>Leave the mouse alone</h2>
              <p>Hold Alt for half a second and the notch opens. Swipe two fingers or use the arrow keys to move around, and press Enter to choose. Esc puts it away.</p>
              <p>Rather not? One switch turns it off, and it is always off in games.</p>
            </div>
            <div className="keys" aria-hidden="true">
              <kbd className="big">Alt</kbd>
              <div className="arrows"><kbd>↑</kbd><kbd>←</kbd><kbd>↓</kbd><kbd>→</kbd></div>
              <div className="pad"><i /><i /></div>
            </div>
          </div>
        </section>

        <section id="looks" className="wrap split looks">
          <div className="try"><h2>Wear it your way</h2><p>Pick a shape, a place and a look. The little desktop changes with you.</p></div>
          <Looks />
        </section>

        <section className="glow">
          <div className="wrap">
            <h2 className="mid">So light, your laptop <em>won't notice</em></h2>
            <dl><div><dd>2.5 MB</dd><dt>for the whole app</dt></div><div><dd>45 MB</dd><dt>of memory while closed</dt></div><div><dd>under 1%</dd><dt>of the processor while closed</dt></div></dl>
            <p className="fine">Memory and processor measured on one Windows 11 laptop. Yours may differ a little.</p>
          </div>
        </section>

        <section id="private" className="wrap split private">
          <div>
            <h2>Private by nature</h2>
            <p>Skybar reads things like your messages and calendar only to draw them on your screen.</p>
            <a className="more" href="./privacy.html">Read the privacy page <span aria-hidden="true">→</span></a>
            <img src="./art/lock.webp" alt="A bird asleep on a smiling padlock" width="1026" height="835" loading="lazy" />
          </div>
          <dl>{PRIVATE.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </section>

        <section id="questions" className="wrap two">
          <div className="box"><h2>Questions people ask</h2>{ASK.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
          <div className="box need"><h2>What you need</h2>
            <ul><li><Icon n="LAPTOP" /><div><strong>Windows 10 or 11</strong>64-bit. Windows 10 needs version 1903 or newer</div></li><li><Icon n="DISK" /><div><strong>A few megabytes</strong>The download is about 4 MB</div></li></ul>
          </div>
        </section>

        <section id="get" className="get">
          <h2>Look up. It's all there.</h2>
          <p>{site.download ? `Free, version ${site.version} for Windows 10 and 11.` : 'Free for Windows 10 and 11. The download will appear here soon.'}</p>
          <div className="row"><GetButton /><a className="btn" href="#features">See it again</a></div>
        </section>
      </main>
      <Footer />
    </>
  )
}
