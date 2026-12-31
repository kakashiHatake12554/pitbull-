import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { Category } from '@/lib/types'

export function CategoryNav({ categories, active }: { categories: Category[]; active?: string }) {
  const links = [{ slug: '', shortName: 'All products' }, ...categories]
  return (
    <nav aria-label="Shop categories" className="border-b border-border bg-card">
      <ul className="container-page flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
        {links.map((c) => {
          const isActive = (active ?? '') === c.slug
          return (
            <li key={c.slug || 'all'} className="shrink-0">
              <Link
                href={c.slug ? `/shop/${c.slug}` : '/shop'}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'inline-flex h-10 items-center rounded-md px-4 text-sm font-medium transition-colors',
                  isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                {c.shortName}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
