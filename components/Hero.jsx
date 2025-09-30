export default function Hero({ title, subtitle }) {
  return (
    <section className="rounded-md bg-gradient-to-r from-teal-50 to-white p-10 mb-8">
      <h2 className="text-5xl font-extrabold">{title}</h2>
      {subtitle && <p className="mt-2 text-gray-600">{subtitle}</p>}
    </section>
  )
}