import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageHeader } from '@/components/layout/page-header'
import { SectionHeading } from '@/components/layout/section-heading'
import { CategoryNav } from '@/components/shop/category-nav'
import { CategoryCard } from '@/components/shop/category-card'
import { ProductBrowser } from '@/components/shop/product-browser'
import { buttonVariants } from '@/components/ui/button'
import { getCategories, getProducts } from '@/lib/api'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Shop Dog Accessories',
  description:
    'Shop collars, leashes, harnesses, toys, beds, feeding, grooming, clothing, training and travel accessories chosen for American Pit Bull Terriers.',
  alternates: { canonical: '/shop' },
  openGraph: { title: 'Shop Dog Accessories', url: '/shop', images: ['/images/shop-banner.jpg'] },
}

export default async function ShopPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()])

  return (
    <>
      <PageHeader
        eyebrow="The shop"
        title="Accessories for strong, happy dogs"
        description="Durable, comfortable essentials for American Pit Bull Terriers, from a puppy’s first harness to a well-earned bed."
        crumbs={[{ label: 'Shop' }]}
        image={{ src: '/images/shop-banner.jpg', alt: 'Dog accessories arranged on a light surface: collar, leash, rope toy, bowl and brush' }}
      />
      <CategoryNav categories={categories} />

      <section aria-labelledby="shop-categories" className="container-page flex flex-col gap-10 py-16 md:py-20">
        <SectionHeading id="shop-categories" eyebrow="Browse" title="Shop by category" />
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:gap-x-6 lg:grid-cols-5">
          {categories.map((c) => (
            <li key={c.slug}>
              <CategoryCard category={c} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="shop-promo" className="container-page">
        <div className="grid overflow-hidden rounded-xl bg-primary text-primary-foreground md:grid-cols-2">
          <div className="flex flex-col justify-center gap-5 p-8 md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">New puppy?</p>
            <h2 id="shop-promo" className="text-balance text-3xl font-bold">
              Get ready before your puppy comes home
            </h2>
            <p className="leading-relaxed text-primary-foreground/80">
              A soft harness, a cozy blanket, a durable chew toy and a pair of bowls cover the essentials for the first
              few weeks.
            </p>
            <Link href="/shop/harnesses" className={cn(buttonVariants({ variant: 'accent', size: 'xl' }), 'self-start')}>
              Shop puppy harnesses
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="relative min-h-64">
            <Image
              src="/images/puppies/tank-2.jpg"
              alt="A red brindle puppy walking on a leash in a slate blue harness"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="all-products" className="container-page flex flex-col gap-10 py-16 md:py-20">
        <SectionHeading id="all-products" eyebrow="All products" title="Browse the full range" />
        <ProductBrowser products={products} categories={categories} />
      </section>
    </>
  )
}
