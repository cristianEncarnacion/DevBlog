// Server Component
import Link from "next/link"
import Header from "@/views/Header"

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-2xl bg-white/90 rounded-xl shadow-xl p-8 mt-8">
          <h1 className="text-3xl font-bold mb-4 text-slate-900">Política de Privacidad de DevBlog</h1>
          <p className="mb-4 text-slate-700">En DevBlog, nos comprometemos a proteger tu privacidad. Esta política explica cómo recopilamos, usamos y protegemos tu información personal:</p>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700">
            <li><b>Recopilación de datos:</b> Recopilamos información como nombre, correo electrónico y contenido publicado para ofrecerte una mejor experiencia en la plataforma.</li>
            <li><b>Uso de la información:</b> Utilizamos tus datos para gestionar tu cuenta, mostrar tu contenido y mejorar nuestros servicios. No compartimos tu información con terceros sin tu consentimiento.</li>
            <li><b>Cookies:</b> Usamos cookies para personalizar tu experiencia y analizar el uso de la plataforma.</li>
            <li><b>Seguridad:</b> Implementamos medidas de seguridad para proteger tu información, pero no podemos garantizar la seguridad absoluta de los datos transmitidos por Internet.</li>
            <li><b>Acceso y control:</b> Puedes acceder, modificar o eliminar tu información personal desde tu perfil o contactándonos.</li>
            <li><b>Cambios en la política:</b> DevBlog puede actualizar esta política en cualquier momento. Notificaremos cambios importantes a los usuarios.</li>
          </ol>
          <p className="mt-6 text-slate-600">Si tienes preguntas sobre tu privacidad, escríbenos a <a href="mailto:privacidad@devblog.com" className="text-blue-600 underline">privacidad@devblog.com</a>.</p>
          <div className="mt-8 text-center">
            <Link href="/register" className="text-blue-600 hover:text-blue-700 font-medium">Volver al registro</Link>
          </div>
        </div>
      </div>
    </>
  )
}
