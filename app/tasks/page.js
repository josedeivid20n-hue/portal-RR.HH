import Hero from '../../components/Hero'

export default function TasksPage() {
  return (
    <div>
      <Hero title="Vista Empleado" />
      <div className="bg-white p-6 rounded shadow text-center">
        <p>No tienes tareas en este momento ✅</p>
      </div>
    </div>
  )
}