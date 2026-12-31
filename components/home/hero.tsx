import Image from 'next/image'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-primary">
      <div className="relative h-[68svh] min-h-[26rem] w-full md:h-[78vh] md:max-h-[52rem]">
        <Image
          src="/images/hero.jpg"
          alt="A blue-coated American Pit Bull Terrier puppy sitting on a wooden floor in a sunlit living room"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[65%_center]"
        />
        <div className="absolute inset-0 bg-primary/30 md:bg-transparent md:bg-[linear-gradient(90deg,rgb(0_59_92/0.55)_0%,rgb(0_59_92/0.15)_55%,transparent_80%)]" aria-hidden="true" />
        <div className="container-page relative flex h-full items-end pb-12 md:items-center md:pb-0">
          <div className="flex max-w-lg flex-col gap-6 text-primary-foreground">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground/85">American Pit Bull Terrier</p>
            <h1 id="hero-title" className="text-balance text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
              Puppies looking for homes, and the things they’ll need.
            </h1>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/puppies" className={cn(buttonVariants({ size: 'xl', variant: 'inverse' }))}>
                Meet our puppies
              </Link>
              <Link
                href="/shop"
                className={cn(
                  buttonVariants({ size: 'xl', variant: 'outline' }),
                  'border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary',
                )}
              >
                Shop the collection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
