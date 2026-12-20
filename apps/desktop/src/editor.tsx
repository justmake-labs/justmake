import { Icon } from './icon'
export function Editor({ name, onHome }: { name: string; onHome: () => void }) {
  return (
    <div className="grid h-dvh grid-cols-[min(236px,25%)_minmax(0,1fr)_min(280px,30%)] grid-rows-[48px_minmax(0,1fr)] overflow-hidden">
      <header className="col-span-full grid grid-cols-subgrid items-center bg-titlebar">
        <button
          type="button"
          className="flex items-center gap-1 justify-self-start mx-4 rounded px-2 py-1 hover:bg-field"
          onClick={onHome}
        >
          <Icon name="chevron" className="rotate-180" />
          Home
        </button>
        <h1 className="truncate text-center font-semibold" title={name}>
          {name}
        </h1>
      </header>

      <nav aria-label="Navigator" className="overflow-auto bg-panel px-4 pb-4">
        <h2 className="flex h-9 items-center font-semibold gap-2">
          <Icon name="file" />
          Pages
        </h2>
        <p className="text-caption text-muted">No pages</p>
        <h2 className="mt-3 flex h-9 items-center font-semibold gap-2">
          <Icon name="layers" />
          Layers
        </h2>
        <p className="text-caption text-muted">No layers</p>
      </nav>

      <main aria-label="Canvas" className="grid place-items-center overflow-auto p-4">
        <p className="text-muted">No pages</p>
      </main>

      <aside aria-label="Inspector" className="overflow-auto bg-panel px-4 pb-4">
        <h2 className="flex h-9 items-center font-semibold">Design</h2>
        <p className="text-caption text-muted">No layer selected</p>
      </aside>
    </div>
  )
}
