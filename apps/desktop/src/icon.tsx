import chevron from './icons/chevron-right.svg'
import file from './icons/file.svg'
import layers from './icons/layers.svg'
import folder from './icons/section.svg'
import settings from './icons/settings.svg'
import spark from './icons/spark.svg'

const icons = { chevron, file, folder, layers, settings, spark }

export function Icon({ name, className = '' }: { name: keyof typeof icons; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`icon inline-block size-5 shrink-0 bg-current ${className}`}
      style={{ mask: `url("${icons[name]}") center / contain no-repeat` }}
    />
  )
}
