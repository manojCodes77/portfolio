import { useState } from 'react'
import { groups, skills, type Group } from '../data/skills'

function SkillsGrid() {
  const [active, setActive] = useState<Group | null>(null)

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Highlight skills by type">
        {groups.map((group) => (
          <button
            key={group}
            type="button"
            aria-pressed={active === group}
            onClick={() => setActive(active === group ? null : group)}
            className={`border border-black px-4 py-2 font-medium ${
              active === group ? 'bg-black text-white' : 'hover:bg-tint'
            }`}
          >
            {group}
          </button>
        ))}
      </div>
      <ul className="mt-8 grid grid-cols-4 gap-px border border-line bg-line lg:grid-cols-7">
        {skills.map(({ name, icon: Icon, group }) => {
          const on = active === group
          return (
            <li
              key={name}
              className={`flex aspect-square flex-col items-center justify-center gap-2.5 text-center transition-colors sm:gap-4 ${
                on ? 'bg-orange' : 'bg-white hover:bg-orange'
              }`}
            >
              <Icon className="size-8 sm:size-12" aria-hidden="true" />
              <span className="px-1 text-[clamp(0.62rem,3vw,0.8rem)] leading-tight font-medium sm:text-base">{name}</span>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export default SkillsGrid
