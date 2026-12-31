import Image from 'next/image'
import { Breadcrumbs, type Crumb } from '@/components/layout/breadcrumbs'
import type { ImageAsset } from '@/lib/types'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  crumbs: Crumb[]
  image?: ImageAsset
  children?: React.ReactNode
}

export function PageHeader({ eyebrow, title, description, crumbs, image, children }: PageHeaderProps) {
  if (image) {
    return (
      <section className="relative isolate overflow-hidden bg-primary">
        <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-primary/55" aria-hidden="true" />
        <div className="container-page flex min-h-80 flex-col justify-end gap-4 py-12 text-primary-foreground md:min-h-[26rem] md:py-16">
          <Breadcrumbs items={crumbs} inverted />
          {eyebrow && <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary-foreground/80">{eyebrow}</p>}
          <h1 className="max-w-3xl text-balance text-4xl md:text-6xl">{title}</h1>
          {description && <p className="max-w-xl text-pretty leading-relaxed text-primary-foreground/85">{description}</p>}
          {children}
        </div>
      </section>
    )
  }

  return (
    <section className="border-b border-border">
      <div className="container-page flex flex-col items-center gap-4 py-12 text-center md:py-16">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="max-w-3xl text-balance text-4xl text-primary md:text-6xl">{title}</h1>
        {description && <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">{description}</p>}
        {children}
      </div>
    </section>
  )
}
