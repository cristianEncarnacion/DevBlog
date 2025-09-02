import { BookOpen } from 'lucide-react'
import React from 'react'
import Link from 'next/link'


const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white">DevBlog</h3>
          </div>
          <p className="text-slate-400 mb-4 max-w-md">
            La plataforma donde los desarrolladores comparten conocimiento y crecen juntos.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-4">Enlaces</h4>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-white transition-colors">Inicio</Link></li>
            <li><Link href="/posts" className="hover:text-white transition-colors">Posts</Link></li>
            {/* <li><Link href="/about" className="hover:text-white transition-colors">Acerca de</Link></li> */}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-4">Comunidad</h4>
          <ul className="space-y-2">
            <li><a href="https://roadweb.netlify.app/" className="hover:text-white transition-colors" target='_blank' rel='noopener noreferrer'>Únete</a></li>
            {/* <li><Link href="/create-post" className="hover:text-white transition-colors">Escribir</Link></li> */}
            <li><a href="https://cristianencarnacion.netlify.app/" className="hover:text-white transition-colors" target='_blank' rel='noopener noreferrer'>Contacto</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 mt-12 pt-8 text-center">
        <p className="text-slate-400">&copy; {new Date().getFullYear()} DevBlog. Todos los derechos reservados.</p>
        <span>Desarrollador por <a href='https://cristianencarnacion.netlify.app/' className="text-blue-500 hover:underline">Cristian Encarnación</a></span>
      </div>
    </div>
  </footer>  )
}

export default Footer