import { NavLink } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    no: '01',
    name: 'Form & Function',
    type: 'Digital experience · 2025',
    image: 'photo-1494438639946-1ebd1d20bf85',
    tone: 'clay',
  },
  {
    no: '02',
    name: 'Slow Objects',
    type: 'Art direction · 2024',
    image: 'photo-1490312278390-ab64016e0aa9',
    tone: 'sage',
  },
  {
    no: '03',
    name: 'Open House',
    type: 'Brand platform · 2024',
    image: 'photo-1600210492486-724fe5c67fb0',
    tone: 'sand',
  },
]

export function ProjectCard({ project }) {
  const p = project
  return (
    <NavLink to="/projects" className="project-card" key={p.no}>
      <div className={`project-image ${p.tone}`}>
        <img
          loading="lazy"
          src={`https://images.unsplash.com/${p.image}?auto=format&fit=crop&w=1000&q=80`}
          alt={`${p.name} creative project`}
        />
        <span className="image-arrow">
          <ArrowUpRight size={19} />
        </span>
      </div>
      <div className="project-meta">
        <div>
          <span>{p.type}</span>
          <h3>{p.name}</h3>
        </div>
        <span className="project-no">{p.no}</span>
      </div>
    </NavLink>
  )
}

export function ProjectGrid({ limit }) {
  return (
    <div className="project-grid" data-stagger>
      {projects.slice(0, limit || 3).map((project) => (
        <ProjectCard project={project} key={project.no} />
      ))}
    </div>
  )
}
export default ProjectGrid
