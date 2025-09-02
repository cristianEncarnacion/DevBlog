import React from 'react'
import Button from '@/components/Button'
import Link from 'next/link'
import { PlusCircle } from 'lucide-react'


const Hero = () => {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
    <div className="absolute inset-0 bg-slate-900"></div>
    <div className="absolute inset-0 opacity-10">
      <div className="absolute inset-0 bg-slate-800"></div>
    </div>
    <div className="relative max-w-4xl mx-auto text-center">
      <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
        Comparte tu
        <span className="block text-orange-400">
          conocimiento
        </span>
      </h2>
      <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
        Una plataforma donde los desarrolladores comparten experiencias, tutoriales y aprenden juntos
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button customVariant={'orange'} icons={  <PlusCircle className="w-5 h-5 mr-2" />}>
          <Link href="/create-post">
          
            Crear Post
          </Link>
        </Button>
        <Button  variant="outline" className="text-black border-slate-300  hover:bg-white hover:text-slate-900" >
          <Link href="/posts">Explorar Posts</Link>
        </Button>
      </div>
    </div>
  </section>
  )
}

export default Hero