'use client'

import { useMemo, useState } from 'react'
import { PackageOpen, SlidersHorizontal } from 'lucide-react'
import { ProductCard } from '@/components/shop/product-card'
import { EmptyState } from '@/components/shared/empty-state'
import {
  ActiveFilters,
  CheckboxGroup,
  FilterDropdown,
  SearchInput,
  SortSelect,
  toggleValue,
  type ChipOption,
  type FilterGroup,
} from '@/components/shared/filter-controls'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import type { Category, CategorySlug, Product } from '@/lib/types'

type PriceBand = 'under-25' | '25-50' | '50-100' | 'over-100'
type Extra = 'in-stock' | 'on-sale'
type SortKey = 'newest' | 'price-asc' | 'price-desc' | 'name'

const priceOptions: ChipOption<PriceBand>[] = [
  { value: 'under-25', label: 'Under $25' },
  { value: '25-50', label: '$25 to $50' },
  { value: '50-100', label: '$50 to $100' },
  { value: 'over-100', label: 'Over $100' },
]
const extraOptions: ChipOption<Extra>[] = [
  { value: 'in-stock', label: 'In stock' },
  { value: 'on-sale', label: 'On sale' },
]
const sortOptions: ChipOption<SortKey>[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A to Z' },
]

function inBand(price: number, band: PriceBand) {
  if (band === 'under-25') return price < 25
  if (band === '25-50') return price >= 25 && price <= 50
  if (band === '50-100') return price > 50 && price <= 100
  return price > 100
}

interface ProductBrowserProps {
  products: Product[]
  categories?: Category[]
  idPrefix?: string
}

export function ProductBrowser({ products, categories, idPrefix = 'shop' }: ProductBrowserProps) {
  const [query, setQuery] = useState('')
  const [cats, setCats] = useState<CategorySlug[]>([])
  const [price, setPrice] = useState<PriceBand[]>([])
  const [extras, setExtras] = useState<Extra[]>([])
  const [sort, setSort] = useState<SortKey>('newest')
  const [drawerOpen, setDrawerOpen] = useState(false)

  const groups: FilterGroup[] = [
    ...(categories
      ? [
          {
            key: 'category',
            legend: 'Category',
            options: categories.map((c) => ({ value: c.slug, label: c.shortName })),
            selected: cats,
            onToggle: (v: string) => setCats((s) => toggleValue(s, v as CategorySlug)),
            onClear: () => setCats([]),
          },
        ]
      : []),
    { key: 'price', legend: 'Price', options: priceOptions, selected: price, onToggle: (v) => setPrice((s) => toggleValue(s, v as PriceBand)), onClear: () => setPrice([]) },
    { key: 'stock', legend: 'Availability', options: extraOptions, selected: extras, onToggle: (v) => setExtras((s) => toggleValue(s, v as Extra)), onClear: () => setExtras([]) },
  ]

  const filterCount = cats.length + price.length + extras.length
  const isSearching = query.trim().length > 0

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = products.filter((p) => {
      if (q && !`${p.name} ${p.description}`.toLowerCase().includes(q)) return false
      if (cats.length && !cats.includes(p.category)) return false
      if (price.length && !price.some((b) => inBand(p.price, b))) return false
      if (extras.includes('in-stock') && !p.inStock) return false
      if (extras.includes('on-sale') && !(p.previousPrice && p.previousPrice > p.price)) return false
      return true
    })
    return [...list].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'name') return a.name.localeCompare(b.name)
      return b.listedAt.localeCompare(a.listedAt)
    })
  }, [products, query, cats, price, extras, sort])

  function clearFilters() {
    setCats([])
    setPrice([])
    setExtras([])
  }
  function clearAll() {
    setQuery('')
    clearFilters()
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 border-b border-border pb-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <SearchInput id={`${idPrefix}-search`} label="Search products" value={query} onChange={setQuery} placeholder="Search products" className="w-full lg:w-64" />
          <div className="hidden flex-1 items-center gap-6 lg:flex">
            {groups.map((g) => (
              <FilterDropdown key={g.key} group={g} />
            ))}
          </div>
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="flex h-11 items-center gap-2 rounded-sm border border-primary px-4 text-sm text-primary lg:hidden"
            >
              <SlidersHorizontal className="size-4" aria-hidden="true" />
              Filter
              {filterCount > 0 && (
                <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[0.65rem] text-primary-foreground">{filterCount}</span>
              )}
            </button>
            <SortSelect id={`${idPrefix}-sort`} value={sort} onChange={setSort} options={sortOptions} />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            Showing {results.length} of {products.length} {products.length === 1 ? 'product' : 'products'}
          </p>
          <ActiveFilters groups={groups} onClearAll={clearFilters} />
        </div>
      </div>

      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-sm">
          <SheetHeader className="border-b border-border px-5 py-4">
            <SheetTitle className="font-display text-2xl font-normal text-primary">Filter products</SheetTitle>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto px-5">
            {groups.map((g) => (
              <CheckboxGroup key={g.key} group={g} />
            ))}
          </div>
          <SheetFooter className="grid grid-cols-2 gap-3 border-t border-border p-4">
            <Button type="button" variant="outline" size="xl" onClick={clearFilters} disabled={filterCount === 0} className="px-3">
              Clear all
            </Button>
            <Button type="button" size="xl" onClick={() => setDrawerOpen(false)} className="px-3">
              Show {results.length}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {products.length === 0 ? (
        <EmptyState icon={PackageOpen} title="Nothing here yet" description="New products are on the way. Have a look at the other categories in the meantime." />
      ) : results.length === 0 ? (
        <EmptyState
          title={isSearching && filterCount === 0 ? `Nothing matches “${query.trim()}”` : 'No products match these filters'}
          description="Try a different search, or remove a filter."
          action={
            <Button type="button" variant="outline" size="xl" onClick={clearAll}>
              Clear search and filters
            </Button>
          }
        />
      ) : (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((p) => (
            <li key={p.id} className="flex">
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
