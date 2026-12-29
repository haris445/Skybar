import { site } from './site.config.js'
import { ic } from './icons.js'

export const Icon = ({ n }) => <i className="ic" aria-hidden="true">{ic[n]}</i>
const Arrow = () => <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 3 10.5 8l-5 5" /></svg>

export const GetButton = ({ small }) => (
  <a className={`btn main ${small ? 'small' : ''}`} href={small || !site.download ? './#get' : site.download}>
    {small ? 'Get Skybar' : site.download ? <>Download for Windows<Arrow /></> : 'Coming soon'}
  </a>
)

export const Header = ({ plain }) => (
  <header className={`head ${plain ? 'plain' : ''}`}>
    <a href="./"><img src="./skybar-logo-light-background.svg" alt="Skybar" width="146" height="38" /></a>
    <nav aria-label="Main"><a href="./#features">Features</a><a href="./#keyboard">Keyboard</a><a href="./#looks">Looks</a><a href="./#private">Privacy</a><a href="./#questions">Questions</a></nav>
    <GetButton small />
  </header>
)

export const Footer = () => (
  <footer>
    <div className="wrap">
      <img src="./skybar-logo-dark-background.svg" alt="Skybar" width="146" height="38" />
      <nav aria-label="Skybar"><strong>Skybar</strong><a href="./#features">Features</a><a href="./#keyboard">Keyboard</a><a href="./#looks">Looks</a><a href="./#get">Download</a></nav>
      <nav aria-label="Help"><strong>Help</strong><a href="./#questions">Questions</a><a href="./privacy.html">Privacy</a>{site.email && <a href={`mailto:${site.email}`}>Contact</a>}</nav>
      <p>Windows is a trademark of Microsoft. Skybar is not connected to Microsoft.</p>
    </div>
  </footer>
)
