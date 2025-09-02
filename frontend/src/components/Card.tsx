import React from 'react'
import {Card, CardHeader,CardTitle,CardDescription,CardContent } from './ui/card'
import { Badge } from './ui/badge'
import { CalendarDays, MessageCircle, User } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import Button from './Button'
import Link from 'next/link'
import { IPost } from '@/interface/IPost'




type Props = {
  post: IPost;
  showImage?: boolean;
  showActions?: boolean;
  onDelete?: () => void;
  onEdit?: () => void;
};

const CardPosts = ({ post, showImage = false, showActions = false, onDelete, onEdit }: Props) => {

  return (
    <Card key={post.id} className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg bg-white/90 hover:-translate-y-1">
      <CardHeader className="pb-4">
        {showImage && post.image && (
          <div className="mb-3 rounded-lg overflow-hidden aspect-video bg-slate-100 flex items-center justify-center">
            <img
              src={post.image}
              alt={post.title}
              className="object-cover w-full h-40"
              loading="lazy"
            />
          </div>
        )}
        <div className="flex items-center justify-between mb-3">
          <Badge
            variant="secondary"
            className="bg-slate-100 text-slate-700 hover:bg-slate-200 font-medium"
          >
            {post.category}
          </Badge>
          {showActions && (
            <div className="flex space-x-2">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1" onClick={onEdit}>
                Editar
              </Button>
              <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white px-2 py-1" onClick={onDelete}>
                Eliminar
              </Button>
            </div>
          )}
        </div>
        <CardTitle className="text-xl group-hover:text-blue-600 transition-colors line-clamp-2">
          {post.title}
        </CardTitle>
        <CardDescription className="text-slate-600 line-clamp-3 leading-relaxed">
          {post.summary.slice(0, 100)}...
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Avatar className="w-8 h-8 ring-2 ring-slate-100">
              <AvatarImage src="/placeholder-user.jpg" />
              <AvatarFallback className="bg-slate-200 text-slate-700">
                <User className="w-4 h-4" />
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium text-slate-900">{post.author}</p>
              <div className="flex items-center text-xs text-slate-500">
                <CalendarDays className="w-3 h-3 mr-1" />
                {post.created_in?.split("T")[0]}
              </div>
            </div>
          </div>
          <div className="flex items-center text-sm text-slate-500 space-x-4">
            <div className="flex items-center">
              <MessageCircle className="w-4 h-4 mr-1" />
              {post.comments_count || 0}
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-slate-300 rounded-full mr-2"></span>
              <span>{post.views_count || 0} vistas</span>
            </div>
          </div>
        </div>
        <Link href={`/post/${post.id}`} className="block w-full">
          <Button
            size={"lg"}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white shadow-md"
          >
            Leer artículo
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

export default CardPosts