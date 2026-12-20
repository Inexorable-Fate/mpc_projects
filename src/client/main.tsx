import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React, { lazy } from 'react'
import ReactDOM from 'react-dom/client'
import { Route } from 'wouter'
import '../scss/styles.scss'
import './array.extensions.ts'
import { IntroContext, useIntro } from './components/IntroContext'

const AboutPage = lazy(() =>
  import('./components/AboutPage.tsx').then(module => ({ default: module.AboutPage })),
)
const CookiePage = lazy(() =>
  import('./components/CookiePage.tsx').then(module => ({ default: module.CookiePage })),
)
const FaqPage = lazy(() =>
  import('./components/FaqPage.tsx').then(module => ({ default: module.FaqPage })),
)
const HelpPage = lazy(() =>
  import('./components/HelpPage.tsx').then(module => ({ default: module.HelpPage })),
)
const HomePage = lazy(() =>
  import('./components/HomePage.tsx').then(module => ({ default: module.HomePage })),
)
const IntroPage = lazy(() =>
  import('./components/IntroPage.tsx').then(module => ({ default: module.IntroPage })),
)
const ProjectsPage = lazy(() =>
  import('./components/ProjectsPage.tsx').then(module => ({ default: module.ProjectsPage })),
)

const queryClient = new QueryClient()

const Router = () => (
  <>
    <Route path="/"><HomePage /></Route>
    <Route path="/intro"><IntroPage /></Route>
    <Route path="/projects"><ProjectsPage /></Route>
    <Route path="/about"><AboutPage /></Route>
    <Route path="/help"><HelpPage /></Route>
    <Route path="/faq"><FaqPage /></Route>
    <Route path="/set_cookie"><CookiePage /></Route>
  </>
)

const App = () => {
  const [showIntro, setShowIntro] = useIntro()

  return (
    <QueryClientProvider client={queryClient}>
      <IntroContext.Provider value={[showIntro, setShowIntro]}>
        <Router />
      </IntroContext.Provider>
    </QueryClientProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
