import Image from 'next/image'
import Link from 'next/link'
import type { Category } from '@/lib/types'

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link href={`/shop/${category.slug}`} className="group flex flex-col items-center gap-4 text-center">
      <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-muted">
        <Image
          src={category.image.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <span className="font-display text-lg text-primary group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 sm:text-xl">
        {category.shortName}
      </span>
    </Link>
  )
}
