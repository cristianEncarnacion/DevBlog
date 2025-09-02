// Server Component
import Link from "next/link"
import Header from "@/views/Header"

export default function TermsPage() {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-2xl bg-white/90 rounded-xl shadow-xl p-8 mt-8">
          <h1 className="text-3xl font-bold mb-4 text-slate-900">Términos y Condiciones de DevBlog</h1>
          <p className="mb-4 text-slate-700">Bienvenido a DevBlog, una red social de blogs para desarrolladores. Al registrarte y usar nuestra plataforma, aceptas los siguientes términos y condiciones:</p>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700">
            <li><b>Uso de la plataforma:</b> DevBlog es un espacio para compartir, aprender y debatir sobre desarrollo de software. El contenido debe ser relevante, respetuoso y original.</li>
            <li><b>Propiedad intelectual:</b> Los usuarios conservan los derechos de autor de sus publicaciones, pero otorgan a DevBlog una licencia para mostrar y distribuir el contenido dentro de la plataforma.</li>
            <li><b>Comportamiento:</b> No se permite el acoso, spam, ni la publicación de contenido ofensivo, ilegal o que infrinja derechos de terceros.</li>
            <li><b>Responsabilidad:</b> DevBlog no se responsabiliza por el contenido publicado por los usuarios. Cada usuario es responsable de sus publicaciones y comentarios.</li>
            <li><b>Modificaciones:</b> DevBlog puede actualizar estos términos en cualquier momento. Se notificará a los usuarios sobre cambios importantes.</li>
            <li><b>Eliminación de cuentas:</b> DevBlog se reserva el derecho de suspender o eliminar cuentas que incumplan estos términos.</li>
          </ol>
          <p className="mt-6 text-slate-600">Si tienes dudas, contáctanos en <a href="mailto:soporte@devblog.com" className="text-blue-600 underline">soporte@devblog.com</a>.</p>
          <div className="mt-8 text-center">
            <Link href="/register" className="text-blue-600 hover:text-blue-700 font-medium">Volver al registro</Link>
          </div>
        </div>
      </div>
    </>
  )
}
