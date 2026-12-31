import Image from 'next/image'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="bg-secondary">
      <div className="container-page grid items-center gap-10 py-16 md:grid-cols-2 md:py-20 lg:gap-20">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-muted">
          <Image
            src="/images/puppies-banner.jpg"
            alt="American Pit Bull Terrier puppies resting together"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-6">
          <h2 id="cta-title" className="text-balance text-3xl text-primary md:text-[2.75rem]">
            Found a puppy you like?
          </h2>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            Send us an enquiry and tell us a little about your home. We’ll reply with next steps and answer any
            questions.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/adopt" className={cn(buttonVariants({ size: 'xl' }))}>
              Make an enquiry
            </Link>
            <Link href="/puppies" className={cn(buttonVariants({ size: 'xl', variant: 'outline' }))}>
              See all puppies
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
