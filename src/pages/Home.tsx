import { useEffect } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { LuAward, LuTrophy } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { BrowserFrame, PhoneFrame } from '../components/Frames'
import ProjectLinks from '../components/ProjectLinks'
import SkillsGrid from '../components/SkillsGrid'
import TechLogos from '../components/TechLogos'
import { achievement, education, experience, profile } from '../data/profile'
import { projects, type Project } from '../data/projects'

function Hero() {
  const [lead, , third] = projects
  return (
    <section className="@container">
      <div className="grid lg:min-h-[min(46rem,calc(100svh-4rem))] lg:grid-cols-[56fr_44fr]">
        {/* Left padding lines the text up with the header, while the orange panel runs to the window edge. */}
        <div className="flex flex-col justify-center px-5 py-14 sm:px-8 lg:py-16 lg:pr-12 lg:pl-[max(2rem,calc(50cqw-38rem))]">
          <h1 className="text-[clamp(3.4rem,8.2vw,7.25rem)] leading-[0.92] tracking-[-0.045em]">
            {profile.name}
          </h1>
          <p className="mt-8 text-2xl font-semibold text-rust sm:text-3xl">{profile.role}</p>
          <p className="mt-3 max-w-[36ch] text-xl leading-relaxed">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/#projects" className="btn bg-black text-white hover:bg-orange hover:text-black">
              See my projects
            </Link>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn border border-black hover:bg-tint">
              <FaGithub className="size-5" aria-hidden="true" />
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn border border-black hover:bg-tint">
              <FaLinkedin className="size-5" aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </div>
        {profile.photoUrl ? (
          <div className="relative h-[27rem] overflow-hidden bg-orange sm:h-[34rem] lg:h-auto">
            <img
              src={profile.photoUrl}
              alt={profile.name}
              className="absolute top-[8%] left-1/2 h-full max-w-none -translate-x-1/2"
            />
          </div>
        ) : (
          <div className="flex items-center bg-orange px-5 py-12 sm:px-8">
            <div className="relative w-full pb-10 lg:-ml-20">
              <BrowserFrame {...third.cover} />
              <PhoneFrame {...lead.phone} className="absolute right-3 bottom-0 w-[27%] sm:right-6" />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

const looks = [
  { band: 'bg-black text-white', button: 'bg-orange text-black hover:bg-white' },
  { band: 'bg-tint', button: 'bg-black text-white hover:bg-orange hover:text-black' },
  { band: 'bg-orange', button: 'bg-black text-white hover:bg-white hover:text-black' },
]

function Showcase({ project, index }: { project: Project; index: number }) {
  const look = looks[index % looks.length]
  const flip = index % 2 === 1
  return (
    <article className={look.band}>
      <div className="shell grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
          <h3 className="text-[clamp(2.5rem,4.4vw,3.75rem)] leading-none tracking-[-0.035em]">{project.name}</h3>
          <p className="mt-4 text-xl font-semibold">{project.kind}</p>
          <p className="mt-3 max-w-[40ch] text-lg leading-relaxed">{project.summary}</p>
          <div className="mt-8">
            <TechLogos names={project.stack} />
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to={`/projects/${project.slug}`} className={`btn ${look.button}`}>
              Explore {project.name}
            </Link>
            <ProjectLinks project={project} />
          </div>
        </div>
        <div className={`relative pb-10 lg:col-span-7 ${flip ? 'pl-[9%]' : 'pr-[9%]'}`}>
          <BrowserFrame {...project.cover} />
          <PhoneFrame {...project.phone} className={`absolute bottom-0 w-[23%] ${flip ? 'left-0' : 'right-0'}`} />
        </div>
      </div>
    </article>
  )
}

function Home() {
  useEffect(() => {
    document.title = `${profile.name}, ${profile.role}`
  }, [])

  return (
    <>
      <Hero />

      <section id="projects">
        <h2 className="sr-only">Projects</h2>
        {projects.map((project, i) => (
          <Showcase key={project.slug} project={project} index={i} />
        ))}
      </section>

      <section id="experience" className="shell py-20 lg:py-28">
        <h2 className="display">Experience</h2>
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[5fr_7fr]">
          <div className="flex flex-col justify-between gap-12 bg-black p-7 text-white sm:p-10">
            <div>
              <h3 className="text-3xl leading-tight sm:text-4xl">{experience.company}</h3>
              <p className="mt-4 text-xl font-semibold text-orange">{experience.role}</p>
              <p className="mt-1 text-lg">{experience.period}</p>
              <p className="mt-6 max-w-[36ch] text-lg leading-relaxed">{experience.summary}</p>
            </div>
            <TechLogos names={experience.stack} />
          </div>
          <ul className="grid gap-px bg-line sm:grid-cols-2">
            {experience.highlights.map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-tint p-8 sm:p-10">
                <Icon className="size-11 text-rust" strokeWidth={1.6} aria-hidden="true" />
                <h4 className="mt-6 text-xl font-semibold">{title}</h4>
                <p className="mt-2 leading-relaxed text-soft">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="skills" className="shell pb-20 lg:pb-28">
        <div className="mb-10">
          <h2 className="display">Skills</h2>
        </div>
        <SkillsGrid />
      </section>

      <section id="achievements" className="overflow-hidden bg-orange">
        <div className="shell grid items-center gap-10 py-20 lg:grid-cols-[minmax(0,1fr)_24rem] lg:py-28">
          <div>
            <h2 className="text-[clamp(3.4rem,9vw,8rem)] leading-[0.92] tracking-[-0.045em]">{achievement.place}</h2>
            <p className="mt-8 max-w-[26ch] text-3xl leading-tight font-semibold text-balance sm:text-4xl">
              {achievement.event}
            </p>
            <p className="mt-5 text-xl">{achievement.category}</p>
            <a
              href={achievement.certificateUrl}
              target="_blank"
              rel="noreferrer"
              className="btn mt-9 bg-black text-white hover:bg-white hover:text-black"
            >
              <LuAward className="size-5" aria-hidden="true" />
              View certificate
            </a>
          </div>
          <LuTrophy className="hidden size-96 lg:block" strokeWidth={1.1} aria-hidden="true" />
        </div>
      </section>

      <section id="education" className="shell py-20 lg:py-28">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-12">
          <img src={education.logo} alt="NSUT logo" width={480} height={480} loading="lazy" className="size-36 sm:size-48" />
          <div>
            <h2 className="max-w-[20ch] text-3xl leading-tight sm:text-5xl">{education.school}</h2>
            <p className="mt-4 text-xl font-semibold text-rust">{education.course}</p>
            <p className="mt-1 text-lg">{education.period}</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
