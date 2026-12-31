'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown, Search, X } from 'lucide-react'
import { selectClass } from '@/components/forms/form-field'
import { cn } from '@/lib/utils'

export interface ChipOption<T extends string> {
  value: T
  label: string
}

export interface FilterGroup<T extends string = string> {
  key: string
  legend: string
  options: ChipOption<T>[]
  selected: T[]
  onToggle: (value: T) => void
  onClear: () => void
}

export function toggleValue<T>(list: T[], value: T) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
}

function CheckOption<T extends string>({
  option,
  checked,
  onToggle,
}: {
  option: ChipOption<T>
  checked: boolean
  onToggle: (value: T) => void
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-foreground">
      <input type="checkbox" checked={checked} onChange={() => onToggle(option.value)} className="peer sr-only" />
      <span
        className={cn(
          'flex size-[18px] shrink-0 items-center justify-center rounded-[3px] border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-ring/40',
          checked ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-card',
        )}
        aria-hidden="true"
      >
        {checked && <Check className="size-3" strokeWidth={3} />}
      </span>
      {option.label}
    </label>
  )
}

/** Checkbox list used inside the mobile filter drawer. */
export function CheckboxGroup<T extends string>({ group }: { group: FilterGroup<T> }) {
  return (
    <fieldset className="flex flex-col border-b border-border py-5">
      <legend className="float-left mb-2 w-full font-display text-lg text-primary">{group.legend}</legend>
      <div className="clear-both flex flex-col">
        {group.options.map((o) => (
          <CheckOption key={o.value} option={o} checked={group.selected.includes(o.value)} onToggle={group.onToggle} />
        ))}
      </div>
    </fieldset>
  )
}

/** Compact desktop dropdown with a checkbox list. */
export function FilterDropdown<T extends string>({ group }: { group: FilterGroup<T> }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const count = group.selected.length

  useEffect(() => {
    if (!open) return
    function onPointer(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'flex h-10 items-center gap-2 border-b px-1 text-sm transition-colors',
          open || count ? 'border-primary text-primary' : 'border-transparent text-foreground hover:text-primary',
        )}
      >
        {group.legend}
        {count > 0 && (
          <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[0.65rem] font-medium text-primary-foreground">
            {count}
          </span>
        )}
        <ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')} aria-hidden="true" />
      </button>
      {open && (
        <div
          id={panelId}
          className="absolute left-0 top-full z-30 mt-2 flex w-60 flex-col rounded-sm border border-border bg-popover px-4 pb-3 pt-2 shadow-[0_8px_24px_rgb(0_59_92/0.08)]"
        >
          <fieldset>
            <legend className="sr-only">{group.legend}</legend>
            {group.options.map((o) => (
              <CheckOption key={o.value} option={o} checked={group.selected.includes(o.value)} onToggle={group.onToggle} />
            ))}
          </fieldset>
          {count > 0 && (
            <button type="button" onClick={group.onClear} className="mt-1 self-start text-xs text-muted-foreground underline underline-offset-4 hover:text-primary">
              Clear {group.legend.toLowerCase()}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

/** Removable pills summarising the current selections. */
export function ActiveFilters({ groups, onClearAll }: { groups: FilterGroup[]; onClearAll: () => void }) {
  const active = groups.flatMap((g) =>
    g.selected.map((value) => ({
      key: `${g.key}-${value}`,
      label: g.options.find((o) => o.value === value)?.label ?? value,
      remove: () => g.onToggle(value),
    })),
  )
  if (!active.length) return null

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="sr-only">Active filters:</span>
      {active.map((a) => (
        <button
          key={a.key}
          type="button"
          onClick={a.remove}
          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-secondary px-3 text-xs text-primary transition-colors hover:bg-muted"
        >
          {a.label}
          <X className="size-3" aria-hidden="true" />
          <span className="sr-only">Remove filter</span>
        </button>
      ))}
      <button type="button" onClick={onClearAll} className="ml-1 text-xs text-muted-foreground underline underline-offset-4 hover:text-primary">
        Clear all
      </button>
    </div>
  )
}

export function SearchInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  className,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  placeholder: string
  className?: string
}) {
  return (
    <div className={cn('relative', className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-11 w-full border-0 border-b border-input bg-transparent pl-7 pr-9 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/80 focus-visible:border-primary sm:text-sm [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-0 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center text-muted-foreground hover:text-primary"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

export function SortSelect<T extends string>({
  id,
  value,
  onChange,
  options,
  className,
}: {
  id: string
  value: T
  onChange: (v: T) => void
  options: ChipOption<T>[]
  className?: string
}) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <label htmlFor={id} className="shrink-0 text-sm text-muted-foreground">
        Sort
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className={cn(selectClass, 'h-10 w-auto min-w-0 rounded-none border-0 border-b border-transparent bg-transparent pl-1 text-sm hover:border-primary focus-visible:ring-0')}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )
}
