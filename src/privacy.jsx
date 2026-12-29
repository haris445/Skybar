import { createRoot } from 'react-dom/client'
import './styles.css'
import { Footer, Header } from './Parts.jsx'
import { site } from './site.config.js'

const Privacy = () => (
  <>
    <Header plain />
    <main className="wrap paper">
      <h1>Privacy</h1>
      <p>Skybar has no account, no ads and no tracking. What it reads is used to draw the notch on your screen, and we never receive it.</p>
      <h2>What goes online</h2>
      <h3>Weather</h3>
      <p>Skybar asks open-meteo.com for the weather. It sends your location rounded to roughly 10 km, or the city you typed. Windows decides whether Skybar may know your location. You can switch the weather off.</p>
      <h3>Lyrics</h3>
      <p>To find the words of a song, Skybar sends its title, artist, album and length to lrclib.net. You can switch lyrics off.</p>
      <h3>Calendar</h3>
      <p>Only if you connect one. Skybar then reads your events from the calendar address you gave it. The address is stored on your laptop, encrypted by Windows for your user account.</p>
      <h3>Updates</h3>
      <p>When it starts and once a day, Skybar asks this website which version is the newest. Nothing about you or your laptop is added to that question. A new version is downloaded only when you press Update. You can switch the check off in Settings, under General.</p>
      <p>As with any website, these services can see your internet address when Skybar asks them something.</p>
      <h2>What stays on your laptop</h2>
      <ul>
        <li><strong>Notifications.</strong> Shown in the notch, with your permission in Windows. They are not written to a file.</li>
        <li><strong>Camera.</strong> On only while you use the mirror. The picture is not saved or sent.</li>
        <li><strong>Keyboard.</strong> Skybar notices when Alt is held on its own, and the arrow keys while the notch is open. No typing is stored.</li>
        <li><strong>Wi-Fi passwords.</strong> A password you type goes straight to Windows, which saves the network as it always does.</li>
        <li><strong>Files in the tray.</strong> Skybar remembers where they are. They leave your laptop only when you share them.</li>
        <li><strong>Settings.</strong> Saved in a small file on your laptop.</li>
      </ul>
      <h2>This website</h2>
      <p>No cookies and no visitor tracking. The company that hosts the site may keep ordinary server logs.</p>
      {site.email && <><h2>Contact</h2><p>Write to <a href={`mailto:${site.email}`}>{site.email}</a>.</p></>}
      <p className="fine">Last changed 29 December 2026</p>
    </main>
    <Footer />
  </>
)

createRoot(document.getElementById('root')).render(<Privacy />)
