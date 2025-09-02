"use client"
import Link from "next/link"
import { Suspense } from "react"
import { Button } from "@/components/ui/button"
import Spinner from "@/components/ui/Spinner"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save, Eye, BookOpen, Sparkles, User } from 'lucide-react'
import dynamic from 'next/dynamic';
import { CategoryService } from "@/service/categoryServices"
import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import {  ICategory } from "@/interface/ICategories"
import { PostsService } from "@/service/postsService"
import { DraftService } from "@/service/draftService"
import useMessage from "@/hooks/useMessage"
import Image from "next/image"
import { useAuth } from "@/context/useAuth"

const PostPreview = dynamic(() => import('./preview'), { ssr: false });

export default function CreatePostPage() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <CreatePostContent />
    </Suspense>
  );

function CreatePostContent() {
  const { user } = useAuth();
  const [category, setCategory] = useState<ICategory[]>([]);
  const [showPreview, setShowPreview] = useState(false);
  const [form, setForm] = useState({ title: "", tags: "", summary: "", content: "", category: "" });
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [postId, setPostId] = useState<string | null>(null);
  const [isDraft, setIsDraft] = useState(false);
  const [draftId, setDraftId] = useState<string | null>(null);
  const { showSuccess, showError } = useMessage();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [params, setParams] = useState<{ id: string | null, isDraft: boolean }>({ id: null, isDraft: false });

  // Cargar categorías
  const getCategories = async () => {
    try {
      const response = await CategoryService.getCategories();
      setCategory(response.data.category);
    } catch (error) {
      console.error("Error fetching categories", error);
    }
  };

  // Cargar datos si es edición
  useEffect(() => {
    getCategories();
  }, []);

  useEffect(() => {
    const id = searchParams.get("id");
    const isDraftParam = searchParams.get("draft") === "true";
    setParams((prev) => {
      if (prev.id !== id || prev.isDraft !== isDraftParam) {
        return { id, isDraft: isDraftParam };
      }
      return prev;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.toString()]);

  useEffect(() => {
    if (params.id && category.length > 0) {
      setIsEdit(true);
      setLoading(true);
      if (params.isDraft) {
        setDraftId(params.id);
        DraftService.getDraftById(params.id)
          .then((res) => {
            const draft = res.data.draft;
            setForm({
              title: draft.title || "",
              tags: draft.tags || "",
              summary: draft.summary || "",
              content: draft.content || "",
              category: draft.categoryId ? draft.categoryId.toString() : "",
            });
            setImageUrl(draft.image || null);
          })
          .catch(() => showError("Error", "No se pudo cargar el borrador"))
          .finally(() => setLoading(false));
      } else {
        setPostId(params.id);
        PostsService.getPostById(params.id)
          .then((res) => {
            const post = res.data.post;
            setForm({
              title: post.title || "",
              tags: post.tags || "",
              summary: post.summary || "",
              content: post.content || "",
              category: post.categoryId ? post.categoryId.toString() : "",
            });
            setImageUrl(post.image || null);
          })
          .catch(() => showError("Error", "No se pudo cargar el post"))
          .finally(() => setLoading(false));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id, params.isDraft, category.length]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (e.target.name === "summary") {
      setForm({ ...form, summary: e.target.value.length >= 100 ? e.target.value.slice(0, 100) : e.target.value });
      return;
    }
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Auto-guardar borrador cuando se activa el checkbox
  const handleDraftChange = async (checked: boolean) => {
    setIsDraft(checked);
    if (checked && form.title && form.category) {
      try {
        // Utilidad para convertir archivo a base64
        const fileToBase64 = (file: File): Promise<string> => {
          return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
        };
        let imageBase64: string | null = null;
        if (file) {
          imageBase64 = await fileToBase64(file);
          if (!imageBase64.startsWith('data:image')) {
            showError("Error", "La imagen seleccionada no es válida.");
            setIsDraft(false);
            return;
          }
        }
  const data: Record<string, unknown> = {
          title: form.title,
          tags: form.tags,
          summary: form.summary,
          content: form.content,
          categoryId: Number(form.category),
          author: `${user?.name ?? ''} ${user?.lastname ?? ''}`.trim(),
        };
        if (imageBase64) data.imageBase64 = imageBase64;
        if (draftId) {
          // Actualizar borrador existente
          await DraftService.updateDraft(draftId, data);
          showSuccess("Borrador actualizado", "");
        } else {
          // Crear nuevo borrador
          const response = await DraftService.createDraft(data);
          if (response.data.draft && response.data.draft.id) {
            setDraftId(response.data.draft.id.toString());
          }
          showSuccess("Borrador guardado", "");
        }
      } catch (error) {
        console.error("Error saving draft", error);
        showError("Error", "No se pudo guardar el borrador");
        setIsDraft(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Utilidad para convertir archivo a base64
      const fileToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      };

      let imageBase64: string | null = null;
      if (file) {
        imageBase64 = await fileToBase64(file);
        // Validar que sea base64 válido
        if (!imageBase64.startsWith('data:image')) {
          showError("Error", "La imagen seleccionada no es válida.");
          setLoading(false);
          return;
        }
      }

      if (isEdit && (postId || draftId)) {
        // Edición de post o borrador
        if (draftId) {
          // Si es un borrador, publicarlo (mover a posts)
          const formData = new FormData();
          formData.append("title", form.title);
          formData.append("tags", form.tags);
          formData.append("summary", form.summary);
          formData.append("content", form.content);
          formData.append("categoryId", form.category);
          formData.append("author", `${user?.name ?? ''} ${user?.lastname ?? ''}`.trim());
          if (imageBase64) formData.append("imageBase64", imageBase64);
          await DraftService.publishDraft(draftId);
          showSuccess("¡Publicado!", "Borrador publicado correctamente");
        } else if (postId) {
          // Actualizar post existente
          // Si hay un archivo nuevo, envíalo como base64
          if (imageBase64) {
            const data = {
              title: form.title,
              tags: form.tags,
              summary: form.summary,
              content: form.content,
              categoryId: form.category,
              author: `${user?.name ?? ''} ${user?.lastname ?? ''}`.trim(),
              imageBase64,
            };
            await PostsService.updatePost(postId, data);
          } else {
            // Si no hay archivo nuevo, envía solo los datos y la URL original (si existe y no es blob:)
            const data: Partial<import("@/interface/IPost").IPost> = {
              title: form.title,
              tags: form.tags,
              summary: form.summary,
              content: form.content,
              categoryId: form.category,
              author: `${user?.name ?? ''} ${user?.lastname ?? ''}`.trim(),
              image: imageUrl && !imageUrl.startsWith("blob:") ? imageUrl : undefined
            };
            await PostsService.updatePost(postId, data);
          }
          showSuccess("¡Actualizado!", "Post actualizado correctamente");
        }
        router.push("/dashboard");
      } else {
        // Creación nueva
        if (isDraft && draftId) {
          // Si hay borrador guardado, publicarlo
          await DraftService.publishDraft(draftId);
          showSuccess("¡Publicado!", "Borrador publicado correctamente");
        } else {
          // Crear post directamente
          const data: Record<string, unknown> = {
            title: form.title,
            tags: form.tags,
            summary: form.summary,
            content: form.content,
            categoryId: Number(form.category),
            author: `${user?.name ?? ''} ${user?.lastname ?? ''}`.trim(),
          };
          if (imageBase64) data.imageBase64 = imageBase64;
          await PostsService.createPost(data);
          showSuccess("¡Publicado!", "Post creado correctamente");
        }
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Error creating post", error);
      showError("Error", "No se pudo completar la operación");
    } finally {
      setLoading(false);
    }
  };

  if (showPreview) {
    return (
      <PostPreview form={form} categoryList={category} file={file} />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <Spinner />
        </div>
      )}
      {/* Header */}
      <form onSubmit={handleSubmit} className={loading ? 'pointer-events-none opacity-60' : ''}>
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button variant="ghost" className="text-slate-600 hover:text-slate-900" type="button" onClick={() => router.back()}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Volver
                </Button>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-white" />
                  </div>
                  <h1 className="text-xl font-bold text-slate-900">{isEdit ? "Editar Post" : "Crear Nuevo Post"}</h1>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button type="button" variant="outline" className="border-slate-300 cursor-pointer text-slate-700 hover:bg-slate-100" onClick={() => setShowPreview(true)}>
                  <Eye className="w-4 h-4 mr-2" />
                  Vista previa
                </Button>
                <Button type="submit" className="bg-orange-600 cursor-pointer hover:bg-orange-700 text-white shadow-lg" disabled={loading}>
                  <Save className="w-4 h-4 mr-2" />
                  {isEdit ? (loading ? "Guardando..." : "Guardar Cambios") : (loading ? "Publicando..." : "Publicar")}
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto p-6">
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="w-5 h-5 text-orange-600" />
              <h2 className="text-2xl font-bold text-slate-900">Comparte tu conocimiento</h2>
            </div>
            <p className="text-slate-600">
              Crea un post que inspire y ayude a otros desarrolladores en su aprendizaje
            </p>
          </div>

          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-6">
              <CardTitle className="text-slate-900">Detalles del Post</CardTitle>
              <CardDescription className="text-slate-600">
                Completa la información para crear tu artículo
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-slate-700 font-medium">Título del Post</Label>
                <Input
                  id="title"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Escribe un título atractivo y descriptivo..."
                  className="text-lg border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="category" className="text-slate-700 font-medium">Categoría</Label>
                  <Select
                    name="category"
                    value={form.category ? String(form.category) : ""}
                    onValueChange={(value: string) => handleChange({ target: { name: "category", value } } as React.ChangeEvent<HTMLInputElement>)}
                  >
                    <SelectTrigger className="border-slate-200 focus:border-blue-500 focus:ring-blue-500">
                      <SelectValue placeholder="Selecciona una categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      {category.map((c: ICategory) => (
                        <SelectItem key={c.id} value={String(c.id)}>
                          📚{c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="tags" className="text-slate-700 font-medium">Tags</Label>
                  <Input
                    id="tags"
                    name="tags"
                    value={form.tags}
                    onChange={handleChange}
                    placeholder="nodejs, javascript, tutorial"
                    className="border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                  />
                  <p className="text-xs text-slate-500">Separa los tags con comas</p>
                </div>
              </div>

              <div className="space-y-2">
             <div className="flex">
                 <Label htmlFor="excerpt" className="text-slate-700 font-medium mr-2">Resumen</Label>
                <span className={`${form.summary.length >= 100 ? "text-red-500" : "text-slate-500"}`}>{form.summary.length}</span>/100
             </div>
                <Textarea
                  id="excerpt"
                  name="summary"
                  value={form.summary}
                  onChange={handleChange}
                  placeholder="Escribe un breve resumen que capture la atención de los lectores..."
                  rows={3}
                  className="border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="content" className="text-slate-700 font-medium">Contenido</Label>
                <Textarea
                  id="content"
                  name="content"
                  value={form.content}
                  onChange={handleChange}
                  placeholder={
                    "Escribe el contenido completo de tu post aquí...\n" +
                    "\nPuedes usar Markdown para formatear:" +
                    "\n- **Texto en negrita**" +
                    "\n- *Texto en cursiva*" +
                    "\n- `Código inline`" +
                    "\n- ## Títulos" +
                    "\n- [Enlaces](https://ejemplo.com)" +
                    "\n\n```javascript\n// Bloques de código\nconsole.log('¡Hola mundo!');\n```"
                  }
                  rows={20}
                  className="font-mono text-sm border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                />
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Markdown soportado</span>
                  <span>0 palabras</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image" className="text-slate-700 font-medium">Imagen destacada (opcional)</Label>
                {/* Contenedor de preview de imagen */}
                {imageUrl && (
                  <div className="mb-2">
                    <Image
                      src={imageUrl}
                      alt="Imagen actual"
                      style={{ maxWidth: 300, maxHeight: 200, borderRadius: 8, objectFit: "cover" }}
                      width={300}
                      height={200}
                    />
                  </div>
                )}
                <Input 
                  onChange={(e) => {
                    const file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
                    setFile(file);
                    if (file) {
                      setImageUrl(URL.createObjectURL(file));
                    }
                  }}
                  id="image"
                  name="image"
                  type="file"
                  placeholder="https://ejemplo.com/imagen.jpg" 
                  className="border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                />
                <p className="text-xs text-slate-500">URL de una imagen que represente tu post</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="draft" 
                    checked={isDraft}
                    onChange={(e) => handleDraftChange(e.target.checked)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" 
                  />
                  <Label htmlFor="draft" className="text-sm text-slate-600">
                    Guardar como borrador
                  </Label>
                </div>
                {/* <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="notifications" 
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" 
                    defaultChecked
                  />
                  <Label htmlFor="notifications" className="text-sm text-slate-600">
                    Notificar comentarios
                  </Label>
                </div> */}
              </div>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  );
}
}
