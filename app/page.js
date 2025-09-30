import Hero from '../components/Hero'
import Card from '../components/Card'

const items = [
  { title: 'Payroll - Question Regarding PaySlip', description: 'You can raise your questions regarding PaySlip', href: '/hr' },
  { title: 'Leave Related Queries', description: 'You can raise your request for leave-related queries.', href: '/leave' },
  { title: 'Sick Leave - Colombia', description: 'Submit your Medical Leave', href: '/leave' },
]

export default function Home() {
  return (
    <div>
      <Hero title="Requerimientos Documentación" subtitle="Soporte y recursos para empleados" />
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(i => <Card key={i.title} {...i} />)}
      </section>
    </div>
  )
}