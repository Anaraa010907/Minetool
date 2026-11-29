import type { ReactNode } from 'react'
import { Check, Droplets, Flame, Hammer, Package, Ruler, Wrench, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { statusLabels } from '../lib/shared'
import type { ToolItem, ToolStatus } from '../lib/shared'

const categoryIcons: Record<string, LucideIcon> = {
  'Гар багаж': Hammer,
  'Цахилгаан багаж': Zap,
  'Өрөмдлөг': Wrench,
  'Гагнуур': Flame,
  'Хэмжих хэрэгсэл': Ruler,
  'Насос': Droplets,
}

export function CategoryIcon({ category, size = 16 }: { category: string; size?: number }) {
  const Icon = categoryIcons[category] ?? Package
  return <Icon size={size} aria-hidden="true" />
}

export function StatusChip({ status }: { status: ToolStatus }) {
  return <span className={`chip s-${status}`}><i aria-hidden="true" />{statusLabels[status]}</span>
}

function Photo({ tool, src, iconSize }: { tool: ToolItem; src?: string; iconSize: number }) {
  return src
    ? <img src={src} alt="" loading="lazy" draggable={false} />
    : <span className="photo-none"><CategoryIcon category={tool.category} size={iconSize} /></span>
}

type CardProps = {
  tool: ToolItem
  photo?: string
  /** Нэрийн доорх жижиг мөр. Өгөөгүй бол ангиллыг харуулна. */
  meta?: ReactNode
  selected?: boolean
  /** Сонгох жагсаалтад: checkbox эсвэл radio */
  control?: ReactNode
  onClick?: () => void
  label?: string
}

/**
 * Багажийн карт: дээд талд төлөвийн өнгөт тууз (өлгөөтэй шошгоны нүхтэй),
 * дунд нь том зураг, доор нь код, нэр, нэмэлт мэдээлэл жижгээр.
 */
export function ToolCard({ tool, photo, meta, selected, control, onClick, label }: CardProps) {
  const cls = ['card', `s-${tool.status}`, selected ? 'is-selected' : '', control || onClick ? 'is-interactive' : ''].filter(Boolean).join(' ')
  const inner = (
    <>
      <span className="card-band"><i aria-hidden="true" />{statusLabels[tool.status]}</span>
      <span className="card-photo">
        <Photo tool={tool} src={photo} iconSize={34} />
        {control && <span className="card-tick" aria-hidden="true"><Check size={18} strokeWidth={3} /></span>}
      </span>
      <span className="card-info">
        <span className="card-code">{tool.code}</span>
        <strong className="card-name">{tool.name}</strong>
        <span className="card-meta">{meta ?? <><CategoryIcon category={tool.category} size={13} />{tool.category}</>}</span>
      </span>
    </>
  )
  if (control) return <label className={cls}>{control}{inner}</label>
  if (onClick) return <button type="button" className={cls} onClick={onClick} aria-label={label ?? `${tool.code} ${tool.name}`}>{inner}</button>
  return <div className={cls}>{inner}</div>
}

type RowProps = {
  tool: ToolItem
  photo?: string
  meta?: ReactNode
  aside?: ReactNode
  showStatus?: boolean
  onClick?: () => void
  label?: string
  className?: string
}

/** Жагсаалтын мөр: жижиг зураг, код, нэр, төлөв. */
export function ToolRow({ tool, photo, meta, aside, showStatus = true, onClick, label, className }: RowProps) {
  const cls = ['row', `s-${tool.status}`, onClick ? 'is-interactive' : '', className ?? ''].filter(Boolean).join(' ')
  const inner = (
    <>
      <span className="row-photo"><Photo tool={tool} src={photo} iconSize={22} /></span>
      <span className="row-body">
        <span className="row-top">
          <span className="row-code">{tool.code}</span>
          {showStatus && <StatusChip status={tool.status} />}
        </span>
        <strong className="row-name">{tool.name}</strong>
        {meta !== null && <span className="row-meta">{meta ?? <><CategoryIcon category={tool.category} size={13} />{tool.category}</>}</span>}
      </span>
      {aside && <span className="row-aside">{aside}</span>}
    </>
  )
  if (onClick) return <button type="button" className={cls} onClick={onClick} aria-label={label}>{inner}</button>
  return <div className={cls}>{inner}</div>
}
