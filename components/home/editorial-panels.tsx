import Image from 'next/image'
import Link from 'next/link'

const panels = [
  {
    href: '/shop/training',
    eyebrow: 'Training',
    title: 'Clickers, pouches and long lines',
    cta: 'Shop training',
    image: {
      src: '/images/outdoor-adult.jpg',
      alt: 'An adult American Pit Bull Terrier standing outdoors on a grassy trail',
    },
  },
  {
    href: '/adopt',
    eyebrow: 'Adoption',
    title: 'How an enquiry works',
    cta: 'Read the steps',
    image: {
      src: '/images/owner-lifestyle.jpg',
      alt: 'An adult American Pit Bull Terrier leaning against its owner on porch steps',
    },
  },
]

export function EditorialPanels() {
  return (
    <section aria-label="More from us" className="container-wide pb-20 md:pb-28">
      <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
        {panels.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="group relative block aspect-[4/5] overflow-hidden rounded-sm bg-muted sm:aspect-[4/3]">
              <Image
                src={p.image.src}
                alt={p.image.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgb(0_59_92/0.7),transparent)]" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 text-primary-foreground md:p-10">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground/85">{p.eyebrow}</p>
                <h2 className="text-balance text-2xl md:text-3xl">{p.title}</h2>
                <span className="mt-1 text-sm underline decoration-primary-foreground/50 underline-offset-4 group-hover:decoration-primary-foreground">
                  {p.cta}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
