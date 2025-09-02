"use client"
import Link from "next/link"
import Spinner from "@/components/ui/Spinner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { CalendarDays, MessageCircle, User, Heart, Share2, ArrowLeft, BookOpen } from 'lucide-react'
import Image from "next/image"
import { useParams } from "next/navigation"
import { PostsService } from "@/service/postsService"
import { useEffect, useState } from "react"
import {  IPostById } from "@/interface/IPost"
import { useAuth } from "@/context/useAuth"
import {  ICategory } from "@/interface/ICategories"
import { CategoryService } from "@/service/categoryServices"
import { LikeService } from "@/service/likeService"
import { ILikes } from "@/interface/ILikes"
import { CommentService } from "@/service/commentService"
import { IComment } from "@/interface/IComments"
import Swal from "@/lib/swal"

export default function PostDetailPage() {
  const [post, setPost] = useState<IPostById>();
  const [category,setCategory]=useState<ICategory[]>([])
  const [like,setLike]=useState<ILikes>()
  const [likeComment,setLikeComment]=useState<{[key: number]: ILikes}>({})
  const [clickLike,setClickLike]=useState(false)
  const [clickLikeComment,setClickLikeComment]=useState<{[key: number]: boolean}>({})
  const [comments,setComments]=useState<IComment[]>([])
  const [form, setForm] = useState({ comment: ""}); 
  const [commentLoading, setCommentLoading] = useState(false);
  const [replyOpen, setReplyOpen] = useState<{[key:number]: boolean}>({})
  const [replyText, setReplyText] = useState<{[key:number]: string}>({})
  const [replies, setReplies] = useState<{[key:number]: IComment[]}>({})
  const [repliesLoading, setRepliesLoading] = useState<{[key:number]: boolean}>({})
  const [repliesOpen, setRepliesOpen] = useState<{[key:number]: boolean}>({})
  const [loading, setLoading] = useState(true);


    const {user}=useAuth()

    const { id } = useParams();

    // // Función para obtener el estado de like de un comentario específico
    // const getCommentLikeState = (commentId: number) => {
    //     return clickLikeComment[commentId] || (likeComment[commentId] && typeof likeComment[commentId].likes === "number" && likeComment[commentId].likes > 0);
    // };

    // Función para obtener el estado de like de un comentario específico usando datos del backend
    const getCommentLikeStateFromBackend = (comment: IComment) => {
        return clickLikeComment[comment.id] || comment.user_liked === 1;
    };

    // Función para actualizar el estado de like de un comentario específico
    const updateCommentLikeState = (commentId: number, newState: boolean) => {
        setClickLikeComment(prev => ({ ...prev, [commentId]: newState }));
    };

    // Función para obtener el contador de likes de un comentario (backend + optimista)
    const getCommentLikesCount = (comment: IComment) => {
        const optimisticCount = likeComment[comment.id]?.likes ?? 0;
        return optimisticCount > 0 ? optimisticCount : comment.likes_count;
    };

    // Función para actualizar el contador de likes de un comentario específico
    const updateCommentLikeCount = (commentId: number, increment: number) => {
        setLikeComment(prev => ({
            ...prev,
            [commentId]: { likes: Math.max(0, (prev[commentId]?.likes ?? 0) + increment) }
        }));
    };
    
  // getPostById moved inside useEffect below

        const getCommentsByPost=async()=>{
            try {
                const response=await CommentService.getCommentsByPost(id)
                setComments(response.data.comments)
                // Limpiar estado optimista después de recargar
                setClickLikeComment({});
                setLikeComment({});
            } catch (error) {
              console.error("Error al obtener los comentarios:", error);
            }
        }
    

    useEffect(() => {
      const getPostById = async () => {
        setLoading(true);
        try {
          const [response, responseCategory, responseLike, responseComments] = await Promise.all([
            PostsService.getPostById(id),
            CategoryService.getCategories(),
            LikeService.getLikes(id),
            CommentService.getCommentsByPost(id),
          ]);
          setCategory(responseCategory.data.category);
          setPost(response.data);
          // Forzar user_liked a booleano
          setLike({
            ...responseLike.data,
            user_liked: Boolean(responseLike.data.user_liked)
          });
          setComments(responseComments.data.comments);
        } catch (error) {
          console.error("Error al obtener el post o las categorías:", error);
        } finally {
          setLoading(false);
        }
      };
      getPostById();
      // registrar vista del post
      PostsService.registerView(id).catch(() => {});
    }, [id]);

  // Determinar si está likeado usando la información del backend
  const isLiked = clickLike || Boolean(like && like.user_liked);



  const handleLike = async () => {
    const currentlyLiked = isLiked;
    // Actualización optimista
    setClickLike(!currentlyLiked);
    setLike(prev => ({
      likes: Math.max(0, (prev?.likes ?? 0) + (currentlyLiked ? -1 : 1)),
      user_liked: !currentlyLiked
    } as ILikes));
    try {
      let response;
      if (currentlyLiked) {
        response = await LikeService.deleteLike(id);
      } else {
        response = await LikeService.postLike(id);
      }
      // Actualizar el contador y el estado de like con el valor real del backend
      if (response && typeof response.data.likes === 'number' && typeof response.data.user_liked !== 'undefined') {
        setLike({
          likes: response.data.likes,
          user_liked: Boolean(response.data.user_liked)
        });
      } else if (response && typeof response.data.likes === 'number') {
        setLike(prev => ({
          ...prev,
          likes: response.data.likes
        } as ILikes));
      }
    } catch (error) {
      // Revertir si falla
      setClickLike(!!currentlyLiked);
      setLike(prev => ({
        likes: Math.max(0, (prev?.likes ?? 0) + (currentlyLiked ? 1 : -1)),
        user_liked: !!currentlyLiked
      } as ILikes));
      console.error("Error al dar like:", error);
    }
  }
    
    const handleChange=(e:React.ChangeEvent<HTMLTextAreaElement>)=>{
        setForm({ ...form, [e.target.name]: e.target.value })
    }

  const handleComment = async () => {
    if (commentLoading) return;
    try {
      if (!form.comment.trim()) return;
      setCommentLoading(true);
      const response = await CommentService.postComment(id, form.comment);
      if (response.status === 200) {
        Swal.fire({
          icon: 'success',
          title: 'Éxito',
          text: response.data.message,
          timer: 2000,
          showConfirmButton: false
        });
        setForm({ comment: "" });
        getCommentsByPost();
      }
    } catch (error) {
      console.error("Error al comentar:", error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'No se pudo agregar el comentario'
      });
    } finally {
      setCommentLoading(false);
    }
  }

  const handleLikeComment = async (idComment: number) => {
    try {
      const comment = comments.find(c => c.id === idComment);
      if (!comment) return;
      const currentlyLiked = getCommentLikeStateFromBackend(comment);
      // Actualización optimista local
      setComments(prevComments => prevComments.map(c => {
        if (c.id === idComment) {
          return {
            ...c,
            user_liked: currentlyLiked ? 0 : 1,
            likes_count: Math.max(0, (c.likes_count || 0) + (currentlyLiked ? -1 : 1))
          };
        }
        return c;
      }));
      // Llamada al backend
      try {
        if (currentlyLiked) {
          await CommentService.deleteLikeComment(idComment);
        } else {
          await CommentService.likeComment(idComment);
        }
      } catch (error) {
        // Revertir si falla
        setComments(prevComments => prevComments.map(c => {
          if (c.id === idComment) {
            return {
              ...c,
              user_liked: currentlyLiked ? 1 : 0,
              likes_count: Math.max(0, (c.likes_count || 0) + (currentlyLiked ? 1 : -1))
            };
          }
          return c;
        }));
        console.error("Error al dar like:", error);
      }
    } catch (error) {
      console.error("Error al dar like:", error);
    }
  }

    const loadReplies = async (commentId: number) => {
        try {
            setRepliesLoading(prev => ({ ...prev, [commentId]: true }))
            const response = await CommentService.getReplies(commentId)
            setReplies(prev => ({ ...prev, [commentId]: response.data.replies as unknown as IComment[] }))
        } catch (error) {
            console.error("Error al cargar respuestas:", error)
        } finally {
            setRepliesLoading(prev => ({ ...prev, [commentId]: false }))
        }
    }

    const toggleReply = (commentId: number) => {
        setReplyOpen(prev => {
            const next = !prev[commentId]
            // si vamos a abrir y no tenemos respuestas, las cargamos
            if (next && !replies[commentId]) {
                loadReplies(commentId)
            }
            return { ...prev, [commentId]: next }
        })
    }

    const toggleReplies = (commentId: number) => {
        setRepliesOpen(prev => {
            const next = !prev[commentId]
            if (next && !replies[commentId]) {
                loadReplies(commentId)
            }
            return { ...prev, [commentId]: next }
        })
    }

    const handleReplyChange = (commentId: number, value: string) => {
        setReplyText(prev => ({ ...prev, [commentId]: value }))
    }

  const [replyLoading, setReplyLoading] = useState<{[key:number]: boolean}>({});
  const handleSubmitReply = async (commentId: number) => {
    const content = (replyText[commentId] || "").trim();
    if (!content || replyLoading[commentId]) return;
    setReplyLoading(prev => ({ ...prev, [commentId]: true }));
    try {
      const response = await CommentService.replyToComment(id, commentId, content);
      if (response.status === 201) {
        Swal.fire({
          icon: 'success',
          title: 'Éxito',
          text: response.data.message,
          timer: 2000,
          showConfirmButton: false
        });
        setReplyText(prev => ({ ...prev, [commentId]: "" }));
        setReplyOpen(prev => ({ ...prev, [commentId]: false }));
        setReplies(prev => ({
          ...prev,
          [commentId]: [
            ...(prev[commentId] || []),
            {
              ...response.data.data,
              name: user?.name || '',
              lastname: user?.lastname || '',
              created_at: new Date().toLocaleString(),
              content
            }
          ]
        }));
      }
    } catch (error) {
      console.error("Error al responder comentario:", error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'No se pudo agregar la respuesta'
      });
    } finally {
      setReplyLoading(prev => ({ ...prev, [commentId]: false }));
    }
  }


//   const post = {
//     id: 1,
//     title: "Introducción a Node.js: Tu primer servidor web",
//     content: `Node.js es un entorno de ejecución de JavaScript que te permite ejecutar código JavaScript en el servidor. En este tutorial, aprenderás los conceptos básicos y crearás tu primer servidor web.

// ## ¿Qué es Node.js?

// Node.js es una plataforma construida sobre el motor V8 de Chrome que permite ejecutar JavaScript en el servidor. Esto significa que puedes usar el mismo lenguaje tanto en el frontend como en el backend.

// ## Instalación

// Para instalar Node.js, visita el sitio oficial y descarga la versión LTS más reciente para tu sistema operativo.

// ## Tu primer servidor

// Aquí tienes un ejemplo básico de un servidor HTTP:

// \`\`\`javascript
// const http = require('http');

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { 'Content-Type': 'text/html' });
//   res.end('<h1>¡Hola desde Node.js!</h1>');
// });

// server.listen(3000, () => {
//   console.log('Servidor ejecutándose en http://localhost:3000');
// });
// \`\`\`

// Este código crea un servidor básico que responde con un mensaje HTML.`,
//     author: "María García",
//     date: "2024-01-15",
//     category: "Tutorial",
//     tags: ["nodejs", "javascript", "backend", "tutorial"],
//     likes: 24,
//     comments: 12,
//     readTime: "5 min",
//     views: 156
//   }

//   const comments = [
//     {
//       id: 1,
//       author: "Carlos López",
//       date: "2024-01-16",
//       content: "Excelente tutorial! Me ayudó mucho a entender los conceptos básicos de Node.js. ¿Podrías hacer uno sobre Express también?",
//       likes: 3
//     },
//     {
//       id: 2,
//       author: "Ana Martínez",
//       date: "2024-01-16",
//       content: "Muy claro y bien explicado. Perfecto para principiantes como yo. Gracias por compartir!",
//       likes: 5
//     },
//     {
//       id: 3,
//       author: "Luis Rodríguez",
//       date: "2024-01-17",
//       content: "El ejemplo del servidor HTTP está genial. Me funcionó a la primera. Esperando más contenido así.",
//       likes: 2
//     }
//   ]

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Spinner className="w-16 h-16" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" className="text-slate-600 hover:text-slate-900" type="button" onClick={() => window.history.back()}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-slate-900 rounded-md flex items-center justify-center">
                <BookOpen className="w-3 h-3 text-white" />
              </div>
              <span className="font-semibold text-slate-900">DevBlog</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-6">
        {/* Post Content */}
        <article className="mb-12">
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between mb-6">
                <Badge 
                  variant="secondary" 
                  className="bg-blue-100 text-blue-700 hover:bg-blue-200 font-medium px-3 py-1"
                >
                  {
                    category.find((el: ICategory) => el.id === Number(post?.post.categoryId))?.name ?? "Sin categoría"
                  }
                </Badge>
                <div className="flex items-center space-x-4">
                  <Button onClick={handleLike} variant="ghost" size="sm" className="text-slate-600 hover:text-red-600">
                    <Heart
                      fill={
                        isLiked
                          ? "red"
                          : ""
                      }
                      className="w-4 h-4 mr-1"
                    />
                    {like?.likes ?? 0}
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-slate-600 hover:text-slate-900"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(window.location.href);
                        Swal.fire({
                          icon: 'success',
                          title: '¡URL copiada!',
                          text: 'La URL del post ha sido copiada al portapapeles.',
                          timer: 1800,
                          showConfirmButton: false
                        });
                      } catch (err) {
                        Swal.fire({
                          icon: 'error',
                          title: 'Error',
                          text: 'No se pudo copiar la URL.'
                        });
                      }
                    }}
                  >
                    <Share2 className="w-4 h-4 mr-1" />
                    Compartir
                  </Button>
                </div>
              </div>
              
              <h1 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
                {post?.post.title}
              </h1>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-12 h-12 ring-2 ring-slate-100">
                    <AvatarImage src="/placeholder-user.jpg" />
                    <AvatarFallback className="bg-slate-200 text-slate-700">
                      <User className="w-6 h-6" />
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-slate-900">{post?.post.author}</p>
                    <div className="flex items-center space-x-4 text-sm text-slate-600">
                      <div className="flex items-center">
                        <CalendarDays className="w-4 h-4 mr-1" />
                        {post?.post.created_in?.split("T")[0]}
                      </div>
                      {/* <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                         {post.readTime} 
                      </div> */}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  {/* <div className="text-sm text-slate-500">{post.views} visualizaciones</div> */}
                  <div className="flex items-center text-sm text-slate-600">
                    <MessageCircle className="w-4 h-4 mr-1" />
                    {/* {post.comments} comentarios */}
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-6">
                {post?.post.tags.split(",").map((tag) => (
                  <Badge key={tag} variant="outline" className="border-slate-300 text-slate-600 hover:bg-slate-100">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </CardHeader>
            
            <CardContent className="pb-8">
              <div className="mb-8">
                {post?.post.image && (
                    <Image 
                    src={post?.post.image} 
                    alt={`Picture of ${post?.post.title}`}
                    width={800} 
                    height={400}
                    className="w-full rounded-xl shadow-lg"
                  />
                )}
              </div>
              
              <div className="prose prose-slate max-w-none prose-lg">
                <div className="whitespace-pre-line text-slate-700 leading-relaxed space-y-6">
                  {post?.post.summary?.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-slate-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </article>

        {/* Comments Section */}
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-slate-900">
                Comentarios ({comments.length})
              </h3>
              <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-100">
                Ordenar por más recientes
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Add Comment Form */}
            <div className="bg-slate-50 rounded-xl p-6">
              <h4 className="font-semibold text-slate-900 mb-4">Agregar comentario</h4>
              <Textarea 
                placeholder="Comparte tu opinión o haz una pregunta sobre este post..."
                rows={4}
                name="comment"
                value={form.comment}
                onChange={handleChange}
                className="border-slate-200 focus:border-blue-500 focus:ring-blue-500 bg-white"
              />
              <div className="flex items-center justify-between mt-4">
                <p className="text-xs text-slate-500">
                  Sé respetuoso y constructivo en tus comentarios
                </p>
                <Button 
                  onClick={handleComment} 
                  className="bg-orange-600 hover:bg-orange-700 text-white cursor-pointer flex items-center justify-center"
                  disabled={commentLoading}
                >
                  {commentLoading ? <Spinner className="w-4 h-4 mr-2" /> : null}
                  {commentLoading ? "Guardando..." : "Publicar comentario"}
                </Button>
              </div>
            </div>
            
            <Separator className="bg-slate-200" />
            
            {/* Comments List */}
            <div className="space-y-8">
              {comments.map((comment) => (
                <div key={comment.id} className="flex space-x-4">
                  <Avatar className="w-12 h-12 ring-2 ring-slate-100">
                    <AvatarImage src="/placeholder-user.jpg" />
                    <AvatarFallback className="bg-slate-200 text-slate-700">
                      <User className="w-6 h-6" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="bg-slate-50 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold text-slate-900">{`${comment.name} ${comment.lastname}`}</span>
                          <span className="text-sm text-slate-500">{comment.created_at}</span>
                        </div>
                      </div>
                      <p className="text-slate-700 leading-relaxed">{comment.content}</p>
                    </div>
                    <div className="flex items-center space-x-4 mt-3 ml-4">
                      <Button onClick={()=> handleLikeComment(comment.id)} variant="ghost" size="sm" className="text-slate-600 hover:text-red-600">
                       <Heart
                       fill={
                         getCommentLikeStateFromBackend(comment)
                           ? "red"
                           : ""
                       }
                       className="w-4 h-4 mr-1"
                     />
                
                         {getCommentLikesCount(comment)}
                        </Button>
                      <Button onClick={()=> toggleReply(comment.id)} variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900">
                        Responder
                      </Button>
                      <Button onClick={()=> toggleReplies(comment.id)} variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900">
                        {repliesOpen[comment.id] ? 'Ocultar respuestas' : 'Ver respuestas'}
                      </Button>
                    </div>
                    {replyOpen[comment.id] && (
                      <div className="ml-4 mt-3">
                        <Textarea 
                          placeholder="Escribe tu respuesta..."
                          rows={3}
                          value={replyText[comment.id] || ""}
                          onChange={(e)=> handleReplyChange(comment.id, e.target.value)}
                          className="border-slate-200 focus:border-blue-500 focus:ring-blue-500 bg-white"
                        />
                        <div className="flex justify-end mt-2 space-x-2">
                          <Button variant="outline" size="sm" onClick={()=> toggleReply(comment.id)}>Cancelar</Button>
                          <Button 
                            size="sm" 
                            className="bg-orange-600 hover:bg-orange-700 text-white cursor-pointer flex items-center justify-center"
                            onClick={()=> handleSubmitReply(comment.id)}
                            disabled={replyLoading[comment.id]}
                          >
                            {replyLoading[comment.id] ? <Spinner className="w-4 h-4 mr-2" /> : null}
                            {replyLoading[comment.id] ? "Enviando..." : "Enviar"}
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                  {/* Replies list */}
                  {repliesOpen[comment.id] && replies[comment.id] && replies[comment.id].length > 0 && (
                    <div className="mt-3 ml-8 pl-4 border-l border-slate-200 space-y-3">
                      {replies[comment.id].map((reply) => (
                        <div key={reply.id} className="bg-white rounded-xl p-3 border border-slate-100">
                          <div className="mb-2">
                            <span className="text-sm font-medium text-slate-900">{`${reply.name} ${reply.lastname}`}</span>
                            <span className="text-xs text-slate-500 ml-2">{reply.created_at}</span>
                          </div>
                          <p className="text-slate-700 text-sm leading-relaxed">{reply.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  {repliesOpen[comment.id] && repliesLoading[comment.id] && (
                    <div className="ml-12 mt-2 text-xs text-slate-500">Cargando respuestas...</div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
