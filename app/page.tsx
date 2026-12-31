import Link from 'next/link'
import { Hero } from '@/components/home/hero'
import { IntroSection } from '@/components/home/intro-section'
import { WhyChooseUs } from '@/components/home/why-choose-us'
import { ResponsibleOwnership } from '@/components/home/responsible-ownership'
import { EditorialPanels } from '@/components/home/editorial-panels'
import { FinalCta } from '@/components/home/final-cta'
import { SectionHeading } from '@/components/layout/section-heading'
import { PuppyCard } from '@/components/puppies/puppy-card'
import { ProductCard } from '@/components/shop/product-card'
import { CategoryCard } from '@/components/shop/category-card'
import { FaqAccordion } from '@/components/faq/faq-accordion'
import { getCategories, getFeaturedProducts, getPuppies } from '@/lib/api'
import { homeFaq } from '@/data/faq'

const homeCategorySlugs = ['collars-leashes', 'harnesses', 'toys', 'beds', 'feeding', 'grooming', 'clothing', 'training']

function ViewAll({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="link-underline text-sm text-primary">
      {children}
    </Link>
  )
}

export default async function HomePage() {
  const [puppies, featured, categories] = await Promise.all([getPuppies(), getFeaturedProducts(4), getCategories()])
  const availablePuppies = puppies.filter((p) => p.availability !== 'Adopted').slice(0, 4)
  const homeCategories = categories.filter((c) => homeCategorySlugs.includes(c.slug))

  return (
    <>
      <Hero />
      <IntroSection />

      <section aria-labelledby="puppies-title" className="container-page flex flex-col gap-12 pb-20 md:pb-28">
        <SectionHeading
          id="puppies-title"
          eyebrow="Available now"
          title="Meet the puppies"
          description="Each one has their own personality. Have a look, then send us an enquiry."
          action={<ViewAll href="/puppies">View all puppies</ViewAll>}
        />
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {availablePuppies.map((puppy) => (
            <li key={puppy.id}>
              <PuppyCard puppy={puppy} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="categories-title" className="border-t border-border">
        <div className="container-page flex flex-col gap-12 py-20 md:py-28">
          <SectionHeading id="categories-title" eyebrow="The shop" title="Shop by category" align="center" />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {homeCategories.map((c) => (
              <li key={c.slug}>
                <CategoryCard category={c} />
              </li>
            ))}
          </ul>
          <div className="flex justify-center">
            <ViewAll href="/shop">See every category</ViewAll>
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-title" className="container-page flex flex-col gap-12 pb-20 md:pb-28">
        <SectionHeading
          id="featured-title"
          eyebrow="Popular"
          title="Featured products"
          action={<ViewAll href="/shop">Shop all</ViewAll>}
        />
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {featured.map((product) => (
            <li key={product.id} className="flex">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </section>

      <WhyChooseUs />
      <ResponsibleOwnership />
      <EditorialPanels />

      <section aria-labelledby="faq-title" className="border-t border-border">
        <div className="container-page grid gap-10 py-20 md:py-28 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <p className="eyebrow">Questions</p>
            <h2 id="faq-title" className="text-balance text-3xl text-primary md:text-[2.5rem]">
              Things people often ask
            </h2>
            <ViewAll href="/faq">Read all questions</ViewAll>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={homeFaq} />
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  )
}
