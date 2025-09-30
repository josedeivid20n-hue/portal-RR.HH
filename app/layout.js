import './globals.css'
import Header from '../components/Header'

export const metadata = {
  title: 'Payroll Portal',
  description: 'Portal de documentación y tareas',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Header />
        <main className="max-w-7xl mx-auto p-6">{children}</main>
      </body>
    </html>
  )
}