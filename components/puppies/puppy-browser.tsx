'use client'

import { useMemo, useState } from 'react'
import { PawPrint, SlidersHorizontal } from 'lucide-react'
import { PuppyCard } from '@/components/puppies/puppy-card'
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
import type { Puppy, PuppyAvailability, PuppySex } from '@/lib/types'

type AgeBand = 'under-10' | '10-13' | '14-plus'
type PriceBand = 'under-1700' | '1700-1850' | 'over-1850' | 'on-request'
type SortKey = 'newest' | 'price-asc' | 'price-desc'

const availabilityOptions: ChipOption<PuppyAvailability>[] = [
  { value: 'Available', label: 'Available' },
  { value: 'Reserved', label: 'Reserved' },
  { value: 'Adopted', label: 'Adopted' },
]
const sexOptions: ChipOption<PuppySex>[] = [
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
]
const ageOptions: ChipOption<AgeBand>[] = [
  { value: 'under-10', label: 'Under 10 weeks' },
  { value: '10-13', label: '10 to 13 weeks' },
  { value: '14-plus', label: '14 weeks and over' },
]
const priceOptions: ChipOption<PriceBand>[] = [
  { value: 'under-1700', label: 'Under $1,700' },
  { value: '1700-1850', label: '$1,700 to $1,850' },
  { value: 'over-1850', label: 'Over $1,850' },
  { value: 'on-request', label: 'Fee on request' },
]

function matchesAge(p: Puppy, bands: AgeBand[]) {
  if (!bands.length) return true
  if (p.ageWeeks === undefined) return false
  return bands.some((b) =>
    b === 'under-10' ? p.ageWeeks! < 10 : b === '10-13' ? p.ageWeeks! >= 10 && p.ageWeeks! <= 13 : p.ageWeeks! >= 14,
  )
}

function matchesPrice(p: Puppy, bands: PriceBand[]) {
  if (!bands.length) return true
  return bands.some((b) => {
    if (b === 'on-request') return p.adoptionFee === undefined
    if (p.adoptionFee === undefined) return false
    if (b === 'under-1700') return p.adoptionFee < 1700
    if (b === '1700-1850') return p.adoptionFee >= 1700 && p.adoptionFee <= 1850
    return p.adoptionFee > 1850
  })
}

export function PuppyBrowser({ puppies }: { puppies: Puppy[] }) {
  const [query, setQuery] = useState('')
  const [availability, setAvailability] = useState<PuppyAvailability[]>([])
  const [sex, setSex] = useState<PuppySex[]>([])
  const [age, setAge] = useState<AgeBand[]>([])
  const [price, setPrice] = useState<PriceBand[]>([])
  const [sort, setSort] = useState<SortKey>('newest')
  const [drawerOpen, setDrawerOpen] = useState(false)

  const hasPrices = puppies.some((p) => p.adoptionFee !== undefined)
  const sortOptions: ChipOption<SortKey>[] = [
    { value: 'newest', label: 'Newest' },
    ...(hasPrices
      ? [
          { value: 'price-asc' as const, label: 'Fee: low to high' },
          { value: 'price-desc' as const, label: 'Fee: high to low' },
        ]
      : []),
  ]

  const groups: FilterGroup[] = [
    { key: 'availability', legend: 'Availability', options: availabilityOptions, selected: availability, onToggle: (v) => setAvailability((s) => toggleValue(s, v as PuppyAvailability)), onClear: () => setAvailability([]) },
    { key: 'sex', legend: 'Sex', options: sexOptions, selected: sex, onToggle: (v) => setSex((s) => toggleValue(s, v as PuppySex)), onClear: () => setSex([]) },
    { key: 'age', legend: 'Age', options: ageOptions, selected: age, onToggle: (v) => setAge((s) => toggleValue(s, v as AgeBand)), onClear: () => setAge([]) },
    ...(hasPrices
      ? [{ key: 'price', legend: 'Adoption fee', options: priceOptions, selected: price, onToggle: (v: string) => setPrice((s) => toggleValue(s, v as PriceBand)), onClear: () => setPrice([]) }]
      : []),
  ]

  const filterCount = availability.length + sex.length + age.length + price.length
  const isFiltering = filterCount > 0
  const isSearching = query.trim().length > 0

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = puppies.filter((p) => {
      if (q) {
        const haystack = [p.name, p.description, p.coatColor, p.sex, ...(p.personality ?? [])].join(' ').toLowerCase()
        if (!haystack.includes(q)) return false
      }
      if (availability.length && !availability.includes(p.availability)) return false
      if (sex.length && (!p.sex || !sex.includes(p.sex))) return false
      return matchesAge(p, age) && matchesPrice(p, price)
    })
    const byFee = (p: Puppy, fallback: number) => p.adoptionFee ?? fallback
    return [...list].sort((a, b) => {
      if (sort === 'price-asc') return byFee(a, Infinity) - byFee(b, Infinity)
      if (sort === 'price-desc') return byFee(b, -Infinity) - byFee(a, -Infinity)
      return b.listedAt.localeCompare(a.listedAt)
    })
  }, [puppies, query, availability, sex, age, price, sort])

  function clearFilters() {
    setAvailability([])
    setSex([])
    setAge([])
    setPrice([])
  }
  function clearAll() {
    setQuery('')
    clearFilters()
  }

  const countLabel = `${results.length} ${results.length === 1 ? 'puppy' : 'puppies'}`

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 border-b border-border pb-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="flex items-center gap-6">
            <SearchInput id="puppy-search" label="Search puppies" value={query} onChange={setQuery} placeholder="Search by name, colour or trait" className="w-full lg:w-64" />
          </div>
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
            <SortSelect id="puppy-sort" value={sort} onChange={setSort} options={sortOptions} />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            Showing {results.length} of {puppies.length} {puppies.length === 1 ? 'puppy' : 'puppies'}
          </p>
          <ActiveFilters groups={groups} onClearAll={clearFilters} />
        </div>
      </div>

      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-sm">
          <SheetHeader className="border-b border-border px-5 py-4">
            <SheetTitle className="font-display text-2xl font-normal text-primary">Filter puppies</SheetTitle>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto px-5">
            {groups.map((g) => (
              <CheckboxGroup key={g.key} group={g} />
            ))}
          </div>
          <SheetFooter className="grid grid-cols-2 gap-3 border-t border-border p-4">
            <Button type="button" variant="outline" size="xl" onClick={clearFilters} disabled={!isFiltering} className="px-3">
              Clear all
            </Button>
            <Button type="button" size="xl" onClick={() => setDrawerOpen(false)} className="px-3">
              Show {countLabel}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {puppies.length === 0 ? (
        <EmptyState
          icon={PawPrint}
          title="No puppies listed right now"
          description="There are no puppies to show at the moment. Check back soon, or get in touch and we’ll let you know when a litter is listed."
        />
      ) : results.length === 0 ? (
        <EmptyState
          title={isSearching && !isFiltering ? `Nothing matches “${query.trim()}”` : 'No puppies match these filters'}
          description={isSearching && !isFiltering ? 'Try a name, a coat colour or a personality trait.' : 'Try removing a filter to see more puppies.'}
          action={
            <Button type="button" variant="outline" size="xl" onClick={clearAll}>
              Clear search and filters
            </Button>
          }
        />
      ) : (
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p, i) => (
            <li key={p.id}>
              <PuppyCard puppy={p} priority={i < 3} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
