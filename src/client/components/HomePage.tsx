import { lazy } from 'react'
import { useIntro } from './IntroContext.tsx'

const IntroPage = lazy(() =>
  import('./IntroPage.tsx').then(module => ({ default: module.IntroPage })),
)

const ProjectsPage = lazy(() =>
  import('./ProjectsPage.tsx').then(module => ({ default: module.ProjectsPage })),
)

export const HomePage = () => {
  const [showIntro] = useIntro()

  return showIntro ? <IntroPage /> : <ProjectsPage />
}
