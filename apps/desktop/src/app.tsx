export function App() {
  return (
    <div className="grid h-dvh grid-cols-[min(236px,25%)_minmax(0,1fr)_min(280px,30%)] grid-rows-[48px_minmax(0,1fr)] overflow-hidden">
      <header className="col-span-full grid grid-cols-subgrid items-center bg-titlebar">
        <h1 className="col-start-2 truncate text-center font-semibold">Editor</h1>
      </header>

      <nav aria-label="Navigator" className="overflow-auto bg-panel px-4 pb-4">
        <h2 className="flex h-9 items-center font-semibold">Pages</h2>
        <p className="text-caption text-muted">No pages</p>
        <h2 className="mt-3 flex h-9 items-center font-semibold">Layers</h2>
        <p className="text-caption text-muted">No layers</p>
      </nav>

      <main aria-label="Canvas" className="grid place-items-center overflow-auto p-4">
        <p className="text-muted">No project open</p>
      </main>

      <aside aria-label="Inspector" className="overflow-auto bg-panel px-4 pb-4">
        <h2 className="flex h-9 items-center font-semibold">Design</h2>
        <p className="text-caption text-muted">No layer selected</p>
      </aside>
    </div>
  )
}
