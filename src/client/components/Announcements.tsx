import { type Dispatch, type SetStateAction } from 'react'
import Alert from 'react-bootstrap/Alert'
import Container from 'react-bootstrap/esm/Container'
import { ChangelogIcon, HighresIcon } from './Icons.tsx'

interface AlertProps {
  displayAnnouncements: boolean,
  showAnnouncements: boolean,
  setShowAnnouncements: Dispatch<SetStateAction<boolean>>
}
export const Announcements = ({ displayAnnouncements, showAnnouncements, setShowAnnouncements }: AlertProps) => {

  if (showAnnouncements && displayAnnouncements) {
    return (
      <Container>
        <Alert className='announcements' onClose={() => setShowAnnouncements(false)} dismissible>
          <h2>What’s New</h2>
          <div className={'alert-content'}>
            <div className={'alert-item'}>
              <h3>Recently added: </h3>
              <p>The Turning Gear (from Arkham Con ’26) • The Scarlet Keys Un-[REDACTED] • Masque of the Red Death • Arkham Irregulars</p>
            </div>
            <div className={'alert-item'}>
              <h3>Newly updated: </h3>
              <p>High res (600ppi) cards with non-mirrored template bleed are finally here! Huge thanks to Tokeeto of Shoggoth and Christopher of Strange Eons for implementing the new templates. Change your sort to “Last Updated” and look for the <HighresIcon/> <strong>High Res</strong> tag to see which projects have been reissued. More coming soon!</p>
            </div>
            <div className={'alert-item'}>
              <h3>Tip: </h3>
              <p>Want to get involved? Proofreaders, folks willing to do QA, React coders, people with Strange Eons, Shoggoth, and/or Regex experience, and general nitpickers are all welcome! Hit us up in the <a href='https://discord.com/channels/1541795571856183367/1542175293916192890'>Library of Celaeno</a>, on the <a href='https://discord.com/channels/225349059689447425/1192620482168635523'>Mythos Busters Discord</a>, or in the <a href='https://github.com/Inexorable-Fate/mpc_projects/issues'>issue queue</a>.</p>
            </div>
            <div className={'alert-item'}>
              <h3>Project errata: </h3>
              <p>Click the changelog icons <ChangelogIcon/> to see if you need to reprint errata for The Matter of Britain, Taboo 2.5, Alice in Wonderland, Ages Unwound, Bloodborne, Parallel Lola, When the World Screamed, Night of Vespers, or any other projects.</p>
            </div>
          </div>
        </Alert>
      </Container>
    )
  }
  return;
}
