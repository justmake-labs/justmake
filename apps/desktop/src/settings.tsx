import { useState } from 'react'
import { Button } from './button'
import { Icon } from './icon'

export function Settings({ onBack }: { onBack: () => void }) {
  const [section, setSection] = useState('Application')
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Button onClick={onBack}>
        <Icon name="chevron" className="rotate-180" />
        Back
      </Button>
      <h1 className="text-2xl font-semibold">Settings</h1>
      <nav aria-label="Settings" className="flex flex-wrap gap-2 border-b border-divider pb-3">
        {['Application', 'Account'].map((item) => (
          <button
            type="button"
            key={item}
            aria-current={section === item ? 'page' : undefined}
            className="rounded-md px-3 py-2 text-muted hover:bg-field hover:text-foreground aria-[current=page]:bg-divider aria-[current=page]:text-foreground"
            onClick={() => setSection(item)}
          >
            {item}
          </button>
        ))}
      </nav>
      <section aria-label={section} className="space-y-3">
        <h2 className="text-heading">{section}</h2>
        {section === 'Application' ? (
          <p>Appearance follows your system theme.</p>
        ) : (
          <p>Local projects are available without an account.</p>
        )}
      </section>
    </div>
  )
}
