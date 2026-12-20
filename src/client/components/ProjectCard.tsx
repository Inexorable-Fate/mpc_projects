import { lazy, Suspense, useState } from 'react'
import { BoxArrowUpRight, CloudArrowDown, InfoCircleFill } from 'react-bootstrap-icons'
import Button from 'react-bootstrap/esm/Button'
import Card from 'react-bootstrap/esm/Card'
import OverlayTrigger from 'react-bootstrap/esm/OverlayTrigger'
import Tooltip from 'react-bootstrap/esm/Tooltip'
import { useSizes } from '../projects.ts'
import { WebsiteProjects } from '../types/index.ts'
import { ChangelogIcon } from './Icons.tsx'
import { ProjectAuthors } from './ProjectAuthors.tsx'
import { ProjectLangs } from './ProjectLangs.tsx'
import { ProjectStatuses } from './ProjectStatuses.tsx'
import { ProjectTags } from './ProjectTags.tsx'

const ProjectChangelogModal = lazy(
  () => import('./ProjectChangelogModal.tsx').then(module => ({
    default: module.ProjectChangelogModal,
  })),
)

const ProjectDownloadModal = lazy(
  () => import('./ProjectDownloadModal.tsx').then(module => ({
    default: module.ProjectDownloadModal,
  })),
)

const sizeIcons: {
  [key: string]: [number, number]
} = {
  'Blank Micro Cards (32 x 45mm)': [32, 45],
  'Blank Mini American Cards (41 x 63mm)': [41, 63],
  'Blank Mini European Cards (44 x 67mm)': [44, 67],
  'Blank Square Cards (70 x 70mm)': [70, 70],
  'Blank Game Cards (63 x 88mm)': [63, 88],
  'Blank Poker Cards (63.5 x 88.9mm)': [63.5, 88.9],
  'Blank Bridge Cards (57 x 89mm)': [57, 89],
  'Blank Square Cards (89 x 89mm)': [89, 89],
  'Blank Tarot Cards (70 x 121mm)': [70, 121],
  'Blank Jumbo Cards (89 x 127mm)': [89, 127],
}

interface ProjectCardSizesProps {
  project: WebsiteProjects.Info
}

export const ProjectPills = ({ project }: ProjectCardSizesProps) => {
  return (
    <div className='pills'>
      <ProjectLangs lang={project.lang} />
      <ProjectStatuses statuses={project.statuses} />
      <ProjectTags tags={project.tags} />
    </div>
  )
}

const listSizeIcons = (
  project: WebsiteProjects.Info,
  showSizes: string[],
): [string, number, number, boolean][] => {
  const sizes = project.options
    .flatMap(e => e.parts)
    .flatMap(e => e.size)

  return Object.entries(sizeIcons)
    .filter(([key]) => showSizes.includes(key))
    .map(([key, [width, height]]) => [
      key,
      width,
      height,
      sizes.includes(key),
    ])
}

const ProjectCardSizes = ({ project }: ProjectCardSizesProps) => {
  const showSizes = useSizes()

  return (
    <div className='size-icons hstack gap-1'>
      {listSizeIcons(project, showSizes).map(([name, width, height, found]) => (
        <OverlayTrigger
          key={name}
          overlay={<Tooltip id={name}>{name}</Tooltip>}
        >
          <div
            className={found ? 'size-icon found' : 'size-icon not-found'}
            style={{
              width: width / 3,
              height: height / 3,
            }}
          />
        </OverlayTrigger>
      ))}
    </div>
  )
}

interface ProjectTooltipProps {
  name: string
  info: string
}

export const ProjectTooltip = ({ name, info }: ProjectTooltipProps) => (
  <OverlayTrigger overlay={<Tooltip id={name}>{info}</Tooltip>}>
    <InfoCircleFill
      size={16}
      className='info-tooltip mx-3 mt-3 position-absolute top-0 end-0'
    />
  </OverlayTrigger>
)

interface ProjectCardProps {
  project: WebsiteProjects.Info
}

export const ProjectImage = ({ name, info }: ProjectTooltipProps) => {
  if (info) {
    return (
      <OverlayTrigger
        placement='bottom-end'
        overlay={
          <Tooltip className='illustrator-tooltip' id={name || 'core.jpg'}>
            Illus. {info}
          </Tooltip>
        }
      >
        <img
          id={name || 'core.jpg'}
          className='card-img-top'
          alt=''
          src={name ? `/projects/${name}` : '/assets/images/core.jpg'}
        />
      </OverlayTrigger>
    )
  }

  return (
    <img
      className='card-img-top'
      alt=''
      src={name ? `/projects/${name}` : '/assets/images/core.jpg'}
    />
  )
}

enum ProjectShow {
  download,
  changelog,
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const [show, setShow] = useState<ProjectShow | null>(null)

  const onShowDownload = () => setShow(ProjectShow.download)
  const onShowChangelog = () => setShow(ProjectShow.changelog)
  const onClose = () => setShow(null)

  const count = project.options
    .flatMap(option => option.parts)
    .filter(part => part.enabled)
    .reduce((count, card) => count + card.count, 0)

  return (
    <>
      <Card className='h-100'>
        <ProjectImage
          name={project.image ?? ''}
          info={project.artist ?? ''}
        />

        <Card.Header as='div'>
          <h2 className='card-title d-flex align-items-top'>
            <Card.Title className='flex-fill align-self-center'>
              {project.name}
            </Card.Title>

            {project.changelog && (
              <Button
                className='changelog'
                variant='outline-primary'
                size='sm'
                aria-label={`${project.name} changelog`}
                onClick={onShowChangelog}
              >
                <ChangelogIcon />
              </Button>
            )}

            <Button
              className='download'
              variant='outline-primary'
              size='sm'
              aria-label={`download ${project.name}`}
              onClick={onShowDownload}
            >
              <CloudArrowDown
                className='icon-dl'
                focusable='false'
                aria-hidden='true'
              />
            </Button>
          </h2>

          <Card.Subtitle as='h3' className='h6'>
            <ProjectAuthors authors={project.authors} />
          </Card.Subtitle>
        </Card.Header>

        <Card.Body className='card-text position-relative d-flex flex-column align-items-start justify-content-start'>
          <small className='project-count'>Cards: {count}</small>

          {project.scenarioCount && project.scenarioCount > 0 ? (
            <small className='scenario-count'>
              Scenarios: {project.scenarioCount}
            </small>
          ) : ''}

          {project.investigatorCount && project.investigatorCount > 0 ? (
            <small className='scenario-count'>
              Investigators: {project.investigatorCount}
            </small>
          ) : ''}

          {project.info && (
            <ProjectTooltip
              name={project.name}
              info={project.info}
            />
          )}

          <Card.Text className='my-2'>
            {project.description}
          </Card.Text>

          {project.website && (
            <Card.Link className='icon-link mt-auto' href={project.website}>
              Learn more
              <BoxArrowUpRight />
            </Card.Link>
          )}

          {project.cardsLink && (
            <Card.Link className='icon-link mt-auto' href={project.cardsLink}>
              View the cards
              <BoxArrowUpRight />
            </Card.Link>
          )}
        </Card.Body>

        <Card.Footer>
          <ProjectPills project={project} />
          <ProjectCardSizes project={project} />
        </Card.Footer>
      </Card>

      {show === ProjectShow.download && (
        <Suspense fallback={null}>
          <ProjectDownloadModal
            project={project}
            onClose={onClose}
          />
        </Suspense>
      )}

      {show === ProjectShow.changelog && (
        <Suspense fallback={null}>
          <ProjectChangelogModal
            project={project}
            onClose={onClose}
          />
        </Suspense>
      )}
    </>
  )
}
