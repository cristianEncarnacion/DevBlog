"use client"
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MessageCircle, User, Heart, Share2, CalendarDays, BookOpen } from 'lucide-react';
import Image from "next/image";
import { useAuth } from "@/context/useAuth";
import { ICategory } from "@/interface/ICategories";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function PostPreview({ form, categoryList, file }: {
  form: { title: string; tags: string; summary: string; content: string; category: string };
  categoryList: ICategory[];
  file?: File | null;
}) {
  const { user } = useAuth();
  const router = useRouter();
  const categoryName = categoryList.find((c) => String(c.id) === String(form.category))?.name || "Sin categoría";
  const imageUrl = file ? URL.createObjectURL(file) : undefined;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" className="text-slate-600 hover:text-slate-900" onClick={() => router.push("/create-post")}>
              Volver a editar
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
        <article className="mb-12">
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between mb-6">
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200 font-medium px-3 py-1">
                  {categoryName}
                </Badge>
                <div className="flex items-center space-x-4">
                  <Button variant="ghost" size="sm" className="text-slate-600 hover:text-red-600" disabled>
                    <Heart className="w-4 h-4 mr-1" />0
                  </Button>
                  <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900" disabled>
                    <Share2 className="w-4 h-4 mr-1" />Compartir
                  </Button>
                </div>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
                {form.title || <span className="text-slate-400">(Sin título)</span>}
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
                    <p className="font-semibold text-slate-900">{user?.name || "Autor"}</p>
                    <div className="flex items-center space-x-4 text-sm text-slate-600">
                      <div className="flex items-center">
                        <CalendarDays className="w-4 h-4 mr-1" />
                        Vista previa
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center text-sm text-slate-600">
                    <MessageCircle className="w-4 h-4 mr-1" />0
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-6">
                {form.tags.split(",").filter(Boolean).map((tag) => (
                  <Badge key={tag} variant="outline" className="border-slate-300 text-slate-600 hover:bg-slate-100">
                    #{tag.trim()}
                  </Badge>
                ))}
              </div>
            </CardHeader>
            <CardContent className="pb-8">
              <div className="mb-8">
                {imageUrl && (
                  <Image src={imageUrl} alt="Imagen destacada" width={800} height={400} className="w-full rounded-xl shadow-lg" />
                )}
              </div>
              <div className="prose prose-slate max-w-none prose-lg">
                <div className="whitespace-pre-line text-slate-700 leading-relaxed space-y-6">
                  {form.summary?.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-slate-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <Separator className="my-6" />
                <div className="whitespace-pre-line text-slate-700 leading-relaxed space-y-6">
                  {form.content?.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-slate-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </article>
      </div>
    </div>
  );
}
