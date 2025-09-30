import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-teal-100">
      <div className="max-w-7xl mx-auto flex items-center gap-4 p-6">
        <h1 className="text-3xl font-extrabold">Payroll</h1>
        <nav className="ml-auto flex gap-3">
          <Link href="/" className="px-3 py-2 rounded hover:bg-white">Inicio</Link>
          <Link href="/leave" className="px-3 py-2 rounded hover:bg-white">Documentación</Link>
          <Link href="/tasks" className="px-3 py-2 rounded hover:bg-white">Mis tareas</Link>
        </nav>
      </div>
    </header>
  )
}