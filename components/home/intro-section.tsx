import Link from 'next/link'

export function IntroSection() {
  return (
    <section aria-labelledby="intro-title" className="container-page py-20 md:py-28">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <p className="eyebrow">Welcome</p>
        <h2 id="intro-title" className="text-balance text-3xl text-primary md:text-[2.75rem]">
          One breed, and everything that comes with it
        </h2>
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          We only work with American Pit Bull Terriers. You can get to know the puppies currently looking for homes,
          and shop collars, harnesses, beds and everyday kit for the dogs they become.
        </p>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-primary">
          <Link href="/puppies" className="link-underline">
            Available puppies
          </Link>
          <Link href="/adopt" className="link-underline">
            How adoption works
          </Link>
          <Link href="/about" className="link-underline">
            About us
          </Link>
        </div>
      </div>
    </section>
  )
}
