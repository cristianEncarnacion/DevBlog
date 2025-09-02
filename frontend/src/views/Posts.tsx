"use client"
import Button from '@/components/Button'
import Spinner from '@/components/ui/Spinner'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import CardPosts from '@/components/Card'
import { PostsService } from '@/service/postsService'
import { CategoryService } from '@/service/categoryServices'
import { IPost, IPosts } from '@/interface/IPost'
import { ICategories } from '@/interface/ICategories'


const Posts = () => {
  const [posts,setPost]=useState<IPosts>()
  const [category,setCategory]=useState<ICategories>()
  const [loading, setLoading] = useState(true)

  const data=async()=>{
    setLoading(true)
    try {
      const [getAllPost,getCategories] = await Promise.all([
        PostsService.getTopPosts(),
        CategoryService.getCategories()
    ])
    setPost(getAllPost.data)
    setCategory(getCategories.data)
    } catch (error) {
      console.error("Error fetching posts or categories", error);
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    data()
  }, [])




    // const posts = [
    //     {
    //       id: 1,
    //       title: "Introducción a Node.js",
    //       excerpt: "Aprende los conceptos básicos de Node.js y cómo empezar tu primer proyecto...",
    //       author: "María García",
    //       date: "2024-01-15",
    //       comments: 12,
    //       category: "Tutorial",
    //       readTime: "5 min"
    //     },
    //     {
    //       id: 2,
    //       title: "Express.js para principiantes",
    //       excerpt: "Una guía completa sobre cómo usar Express.js para crear aplicaciones web...",
    //       author: "Carlos López",
    //       date: "2024-01-12",
    //       comments: 8,
    //       category: "Framework",
    //       readTime: "8 min"
    //     },
    //     {
    //       id: 3,
    //       title: "Base de datos con MongoDB",
    //       excerpt: "Conecta tu aplicación Node.js con MongoDB y aprende las operaciones básicas...",
    //       author: "Ana Martínez",
    //       date: "2024-01-10",
    //       comments: 15,
    //       category: "Database",
    //       readTime: "12 min"
    //     }
    //   ]
    
  return (
    <section className="py-20 px-4 bg-slate-50 min-h-[60vh]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold text-slate-900 mb-4">Posts Destacados</h3>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Descubre los últimos tutoriales y artículos de nuestra comunidad de desarrolladores
          </p>
        </div>
        {loading ? (
          <Spinner className="my-20" />
        ) : (
          <>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts?.posts.map((post: IPost) => (
                category ? (
                  <CardPosts key={post.id} post={post}  />
                ) : null
              ))}
            </div>
            <div className="text-center mt-12">
              <Button 
                variant="outline" 
                className="border-slate-300 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900"
              >
                <Link href="/posts">Ver todos los posts</Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default Posts