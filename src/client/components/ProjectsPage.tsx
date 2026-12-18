import { useProjects } from '../projects.ts'
import { AppContainer } from './AppContainer.tsx'
import { CircularProgressIndicator } from './CircularProgressIndicator.tsx'
import { FilteredProjectListContainer } from './FilteredProjectList.tsx'

export const ProjectsPage = () => {
  const { isLoading, data } = useProjects()
  if (isLoading) {
    return (
      <AppContainer>
        <CircularProgressIndicator />
      </AppContainer>
    )
  }

  return (
    <>
      <AppContainer displayAnnouncements={true}>
        <FilteredProjectListContainer projects={data ?? []} />
      </AppContainer>
    </>
  )
}
