import { lazy, Suspense, useState } from 'react'
import Container from 'react-bootstrap/esm/Container'
import Stack from 'react-bootstrap/esm/Stack'
import { useProjects } from '../projects.ts'
import { Announcements } from './Announcements.tsx'
import { CircularProgressIndicator } from './CircularProgressIndicator.tsx'
import { Header } from './Header.tsx'

const ProjectList = lazy(() =>
  import('./ProjectList.tsx').then(module => ({
    default: module.ProjectList,
  })),
)

interface SearchProjectListProps {
  search: string
}

const SearchProjectList = ({ search }: SearchProjectListProps) => {
  const { isLoading, data } = useProjects()

  if (isLoading) {
    return <CircularProgressIndicator />
  }

  return (
    <Suspense fallback={<CircularProgressIndicator />}>
      <ProjectList
        projects={data?.filter(e =>
          e.name.toLowerCase().includes(search.toLowerCase()),
        ) ?? []}
      />
    </Suspense>
  )
}

export interface AppContainerProps extends React.PropsWithChildren {
  fluid?: string
  showSearch?: boolean
  displayAnnouncements?: boolean
  showAnnouncements?: boolean
}

export const AppContainer = ({
  children,
  fluid,
  showSearch = true,
  displayAnnouncements = true,
}: AppContainerProps) => {
  const [search, setSearch] = useState('')
  const [showAnnouncements, setShowAnnouncements] = useState(true)

  return (
    <Stack gap={2} className='d-flex h-100'>
      <Header showSearch={showSearch} setSearch={setSearch} />

      <Announcements
        displayAnnouncements={displayAnnouncements}
        showAnnouncements={showAnnouncements}
        setShowAnnouncements={setShowAnnouncements}
      />

      <div className='d-flex flex-fill'>
        <Container fluid={fluid ? 'xxl' : undefined} className='main'>
          <Suspense
            fallback={
              <div className='d-flex justify-content-center align-items-center h-100'>
                <CircularProgressIndicator />
              </div>
            }
          >
            {search.trim()
              ? <SearchProjectList search={search} />
              : children}
          </Suspense>
        </Container>
      </div>

      <div />
    </Stack>
  )
}
