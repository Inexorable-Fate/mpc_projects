import Col from 'react-bootstrap/esm/Col'
import Row from 'react-bootstrap/esm/Row'
import { WebsiteProjects } from '../types/index.ts'
import { ProjectCard } from './ProjectCard.tsx'

interface ProjectListProps {
  projects: WebsiteProjects.Info[]
}

export const ProjectList = ({ projects }: ProjectListProps) => (
  <Row xs={1} md={2} lg={3} className='projects g-4'>
    {projects.map((e, index) => (
      <Col key={index}>
        <ProjectCard project={e} />
      </Col>
    ))}
  </Row>
)
