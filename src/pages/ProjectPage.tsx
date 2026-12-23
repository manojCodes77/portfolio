import { useEffect } from 'react'
import { LuArrowLeft } from 'react-icons/lu'
import { Link, useParams } from 'react-router-dom'
import { BrowserFrame, PhoneFrame } from '../components/Frames'
import ProjectLinks from '../components/ProjectLinks'
import ScoreExplorer from '../components/ScoreExplorer'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { logos } from '../data/skills'
import NotFound from './NotFound'

function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]

  useEffect(() => {
    if (project) document.title = `${project.name}, ${profile.name}`
  }, [project])

  if (!project) return <NotFound />
  const next = projects[(index + 1) % projects.length]

  return (
    <article>
      <div className="bg-orange">
        <div className="shell pt-10 pb-28 sm:pb-52">
          <Link to="/#projects" className="inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline">
            <LuArrowLeft className="size-5" aria-hidden="true" />
            All projects
          </Link>
          <h1 className="mt-10 text-[clamp(2.2rem,11vw,8.5rem)] leading-[0.9] tracking-[-0.045em]">{project.name}</h1>
          <p className="mt-6 text-2xl font-semibold sm:text-3xl">{project.kind}</p>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4 text-lg">
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
      <div className="shell relative -mt-20 sm:-mt-44">
        <div className="relative pr-[7%] pb-10">
          <BrowserFrame {...project.cover} />
          <PhoneFrame {...project.phone} className="absolute right-0 bottom-0 w-[22%]" />
        </div>
      </div>

      <div className="shell grid gap-12 py-20 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-2xl leading-relaxed text-pretty">{project.overview}</p>
          <p className="mt-6 text-lg text-soft">{project.date}</p>
        </div>
        <ul className="grid grid-cols-3 gap-px self-start border border-line bg-line">
          {project.stack.map((name) => {
            const Icon = logos[name]
            return (
              <li key={name} className="flex flex-col items-center gap-3 bg-white px-2 py-6 text-center text-sm font-medium">
                {Icon && <Icon className="size-9" aria-hidden="true" />}
                {name}
              </li>
            )
          })}
          {/* Fills the last row when the stack is not a multiple of three. */}
          {Array.from({ length: (3 - (project.stack.length % 3)) % 3 }, (_, i) => (
            <li key={i} className="bg-tint" aria-hidden="true" />
          ))}
        </ul>
      </div>

      <section className="bg-black text-white">
        <div className="shell py-20 lg:py-24">
          <h2 className="display">{project.flowTitle}</h2>
          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {project.flow.map(({ title, text, icon: Icon }) => (
              <li key={title}>
                <span className="flex size-16 items-center justify-center bg-orange text-black">
                  <Icon className="size-8" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-2xl">{title}</h3>
                <p className="mt-2 leading-relaxed text-neutral-300">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {project.slug === 'pramaan' && (
        <section className="shell pt-20 lg:pt-28">
          <h2 className="display">Try the scoring</h2>
          <p className="mt-6 mb-10 max-w-[60ch] text-lg leading-relaxed">
            The score is 40% model confidence and 60% weighted checks. Change the inputs to see how a PAN card is
            decided. A failed format check always rejects the document.
          </p>
          <ScoreExplorer />
        </section>
      )}

      <section className="shell py-20 lg:py-28">
        <h2 className="display">Behind the build</h2>
        <div className={`mt-12 grid gap-12 ${project.detail ? 'lg:grid-cols-2 lg:gap-16' : ''}`}>
          <dl className={`grid gap-9 ${project.detail ? '' : 'sm:grid-cols-2 sm:gap-x-16 sm:gap-y-12'}`}>
            {project.decisions.map((item) => (
              <div key={item.title}>
                <dt className="text-xl font-semibold">{item.title}</dt>
                <dd className="mt-2 max-w-[60ch] leading-relaxed text-soft">{item.text}</dd>
              </div>
            ))}
          </dl>
          {project.detail && (
            <figure className="self-start bg-tint p-6 sm:p-10">
              <BrowserFrame src={project.detail.src} alt={project.detail.alt} />
              <figcaption className="mt-5 text-soft">{project.detail.caption}</figcaption>
            </figure>
          )}
        </div>
      </section>

      <Link to={`/projects/${next.slug}`} className="group block bg-tint hover:bg-orange">
        <div className="shell grid items-center gap-8 py-14 sm:grid-cols-2">
          <div>
            <p className="text-lg">Next project</p>
            <p className="display mt-2 font-semibold">{next.name}</p>
          </div>
          <BrowserFrame src={next.cover.src} alt="" className="w-full max-w-md sm:justify-self-end" />
        </div>
      </Link>
    </article>
  )
}

export default ProjectPage
