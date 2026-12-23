import { logos } from '../data/skills'

function TechLogos({ names }: { names: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-4">
      {names.map((name) => {
        const Icon = logos[name]
        return (
          Icon && (
            <li key={name} title={name}>
              <Icon className="size-7" aria-hidden="true" />
              <span className="sr-only">{name}</span>
            </li>
          )
        )
      })}
    </ul>
  )
}

export default TechLogos
