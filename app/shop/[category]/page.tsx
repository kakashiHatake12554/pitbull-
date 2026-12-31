import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/layout/breadcrumbs'
import { CategoryNav } from '@/components/shop/category-nav'
import { ProductBrowser } from '@/components/shop/product-browser'
import { getCategories, getCategoryBySlug, getProductsByCategory } from '@/lib/api'

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params
  const cat = getCategoryBySlug(category)
  if (!cat) return { title: 'Category not found' }
  return {
    title: `${cat.name} for American Pit Bull Terriers`,
    description: cat.description,
    alternates: { canonical: `/shop/${cat.slug}` },
    openGraph: { title: cat.name, description: cat.description, url: `/shop/${cat.slug}`, images: [cat.image.src] },
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const cat = getCategoryBySlug(category)
  if (!cat) notFound()
  const [products, categories] = await Promise.all([getProductsByCategory(cat.slug), getCategories()])

  return (
    <>
      <section className="border-b border-border">
        <div className="container-page grid items-center gap-8 py-10 md:grid-cols-[1fr_280px] md:py-14 lg:grid-cols-[1fr_360px]">
          <div className="flex flex-col gap-4">
            <Breadcrumbs items={[{ label: 'Shop', href: '/shop' }, { label: cat.name }]} />
            <p className="eyebrow">Shop category</p>
            <h1 className="text-balance text-4xl font-bold text-primary md:text-5xl">{cat.name}</h1>
            <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">{cat.description}</p>
          </div>
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-lg bg-muted md:block">
            <Image src={cat.image.src} alt={cat.image.alt} fill priority sizes="360px" className="object-cover" />
          </div>
        </div>
      </section>
      <CategoryNav categories={categories} active={cat.slug} />
      <div className="container-page py-12 md:py-16">
        <ProductBrowser products={products} idPrefix={`cat-${cat.slug}`} />
      </div>
    </>
  )
}
