export default function Card({ title, description, href }) {
  return (
    <article className="bg-white rounded-lg shadow-sm p-6 hover:shadow-lg transition">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-gray-500">{description}</p>
      <div className="mt-4">
        <a href={href} className="text-sm font-medium text-indigo-600 hover:underline">Abrir →</a>
      </div>
    </article>
  )
}