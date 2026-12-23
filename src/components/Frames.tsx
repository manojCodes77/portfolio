type Props = { src: string; alt: string; className?: string }

export function BrowserFrame({ src, alt, className = '' }: Props) {
  return (
    <div className={`overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/15 ${className}`}>
      <div className="flex h-7 items-center gap-1.5 bg-neutral-200 px-3" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-neutral-400" />
        <span className="size-2.5 rounded-full bg-neutral-400" />
        <span className="size-2.5 rounded-full bg-neutral-400" />
      </div>
      <img src={src} alt={alt} width={1600} height={1000} className="block w-full" />
    </div>
  )
}

export function PhoneFrame({ src, alt, className = '' }: Props) {
  return (
    <div className={`overflow-hidden rounded-[1.75rem] border-[6px] border-neutral-900 bg-white shadow-2xl ring-1 ring-white/25 ${className}`}>
      <img src={src} alt={alt} width={780} height={1688} className="block w-full" />
    </div>
  )
}
