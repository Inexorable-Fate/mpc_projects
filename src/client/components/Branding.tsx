const Logo = () => (
  <img
    src='/assets/logo.svg'
    height={65}
    width={50}
    className='siteLogo d-none d-md-inline'
    alt=''
  />
)

const Logotype = () => (
  <img
    src='/assets/logotype.svg'
    height={50}
    className='siteTitle'
    alt='Inexorable Fate'
  />
)

export const Branding = () => (
  <>
    <Logo />
    <div className='branding'>
      <Logotype />
      <div className='tagline'>
        Your AHLCG destiny, professionally printed
      </div>
    </div>
  </>
)
