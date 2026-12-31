import Link from 'next/link'
import { Logo } from '@/components/layout/logo'
import { adoptionNav, legalNav, supportNav } from '@/data/navigation'
import { categories } from '@/data/categories'
import { siteConfig } from '@/data/site'
import type { NavLink } from '@/lib/types'

function FooterColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-primary-foreground">{title}</h2>
      <ul className="flex flex-col gap-2.5">
        {links.map((l) => (
          <li key={`${title}-${l.href}`}>
            <Link href={l.href} className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteFooter() {
  const shopLinks: NavLink[] = categories.slice(0, 5).map((c) => ({ label: c.shortName, href: `/shop/${c.slug}` }))
  shopLinks.push({ label: 'All products', href: '/shop' })
  const aboutLinks: NavLink[] = [
    { label: 'About us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'FAQ', href: '/faq' },
  ]

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Logo inverted />
          <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            American Pit Bull Terrier puppies, and the things they need as they grow.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Social media (links coming soon)">
            {siteConfig.social.map((s) => (
              <li key={s.label} className="text-xs uppercase tracking-[0.14em] text-primary-foreground/60">
                {s.label} <span className="sr-only">(link coming soon)</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
          <FooterColumn title="Puppies" links={adoptionNav} />
          <FooterColumn title="Shop" links={shopLinks} />
          <FooterColumn title="About" links={aboutLinks} />
          <FooterColumn title="Help" links={supportNav} />
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-primary-foreground/60 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-primary-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
