import { FaGithub } from 'react-icons/fa6'
import { LuExternalLink } from 'react-icons/lu'
import type { Project } from '../data/projects'

function ProjectLinks({ project }: { project: Project }) {
  const style = 'inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline'
  return (
    <>
      <a className={style} href={project.liveUrl} target="_blank" rel="noreferrer">
        <LuExternalLink className="size-5" aria-hidden="true" />
        Live site
      </a>
      {project.source.map((item) => (
        <a key={item.url} className={style} href={item.url} target="_blank" rel="noreferrer">
          <FaGithub className="size-5" aria-hidden="true" />
          {item.label}
        </a>
      ))}
    </>
  )
}

export default ProjectLinks
