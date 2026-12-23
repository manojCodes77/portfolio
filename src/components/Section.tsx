import type { ReactNode } from 'react'

type Props = { id?: string; title: string; children: ReactNode }

function Section({ id, title, children }: Props) {
  return (
    <section id={id} className="shell">
      <div className="grid gap-x-10 gap-y-8 border-t border-black py-14 md:grid-cols-[13rem_minmax(0,1fr)] md:py-20">
        <h2 className="text-2xl">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  )
}

export default Section
