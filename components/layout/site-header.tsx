'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { Menu, Search, ShoppingBag } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Logo } from '@/components/layout/logo'
import { useCart } from '@/components/cart/cart-provider'
import { mainNav } from '@/data/navigation'
import { siteConfig } from '@/data/site'
import { cn } from '@/lib/utils'

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  if (href === '/shop') return pathname.startsWith('/shop') || pathname.startsWith('/products')
  return pathname.startsWith(href)
}

const iconBtn =
  'relative inline-flex size-11 items-center justify-center rounded-sm text-primary transition-colors hover:bg-muted'

export function SiteHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const { itemCount, hydrated, setDrawerOpen } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')

  function submitSearch(e: React.FormEvent) {
    e.preventDefault()
    const q = query.trim()
    setSearchOpen(false)
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : '/search')
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="container-page grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4 lg:h-20 lg:grid-cols-[auto_1fr_auto]">
          <div className="flex items-center lg:hidden">
            <button type="button" className={iconBtn} aria-label="Open menu" onClick={() => setMenuOpen(true)}>
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>

          <Logo className="justify-self-center lg:justify-self-start" />

          <nav aria-label="Main" className="hidden justify-self-center lg:block">
            <ul className="flex items-center gap-2 xl:gap-4">
              {mainNav.map((link) => {
                const active = isActive(pathname, link.href)
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'relative inline-flex h-11 items-center px-3 text-[0.8rem] font-medium uppercase tracking-[0.12em] text-primary transition-colors hover:text-accent-ink',
                      )}
                    >
                      {link.label}
                      <span
                        className={cn(
                          'absolute inset-x-3 bottom-1.5 h-px bg-primary transition-transform',
                          active ? 'scale-x-100' : 'scale-x-0',
                        )}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center justify-self-end">
            <button type="button" className={iconBtn} aria-label="Search" onClick={() => setSearchOpen(true)}>
              <Search className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={iconBtn}
              aria-label={`Open cart, ${hydrated ? itemCount : 0} items`}
              onClick={() => setDrawerOpen(true)}
            >
              <ShoppingBag className="size-5" strokeWidth={1.5} aria-hidden="true" />
              {hydrated && itemCount > 0 && (
                <span className="absolute right-1 top-1 flex min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[0.65rem] font-semibold leading-5 text-primary-foreground">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetContent side="left" className="w-[85%] max-w-sm gap-0 bg-background p-0">
            <SheetHeader className="border-b border-border px-6 py-5">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <Logo onClick={() => setMenuOpen(false)} />
            </SheetHeader>
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="flex flex-col divide-y divide-border">
                {[{ label: 'Home', href: '/' }, ...mainNav, { label: 'Your cart', href: '/cart' }].map((link) => {
                  const active = isActive(pathname, link.href)
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex min-h-14 items-center font-display text-xl transition-colors hover:text-accent-ink',
                          active ? 'text-primary underline underline-offset-8 decoration-1' : 'text-primary',
                        )}
                      >
                        {link.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
            <div className="border-t border-border px-6 py-5">
              <Link
                href="/adopt"
                onClick={() => setMenuOpen(false)}
                className="flex h-12 items-center justify-center rounded-sm bg-primary text-[0.8rem] font-medium uppercase tracking-[0.12em] text-primary-foreground"
              >
                Make an enquiry
              </Link>
            </div>
          </SheetContent>
        </Sheet>

        <Sheet open={searchOpen} onOpenChange={setSearchOpen}>
          <SheetContent side="top" className="gap-0 bg-background p-0">
            <SheetHeader className="container-page py-8">
              <SheetTitle className="font-display text-2xl font-normal text-primary">Search</SheetTitle>
              <SheetDescription>Puppies and products, all in one place.</SheetDescription>
              <form role="search" onSubmit={submitSearch} className="mt-4 flex gap-2">
                <label htmlFor="site-search" className="sr-only">
                  Search puppies and products
                </label>
                <input
                  id="site-search"
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try “harness”, “Nala” or “blue”"
                  className="h-12 min-w-0 flex-1 rounded-sm border border-input bg-card px-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <button
                  type="submit"
                  className="h-12 rounded-sm bg-primary px-6 text-[0.8rem] font-medium uppercase tracking-[0.12em] text-primary-foreground hover:bg-accent-ink"
                >
                  Search
                </button>
              </form>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </header>

      <div className="hidden bg-secondary sm:block">
        <ul className="container-page flex items-center justify-center gap-8 py-2.5 text-xs tracking-[0.06em] text-primary">
          {siteConfig.infoLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:underline hover:underline-offset-4">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
