"use client"
import React, { useEffect, useState } from "react";
import Header from "@/views/Header";
import { PostsService } from "@/service/postsService";
import { DraftService, IDraft } from "@/service/draftService";
import { IPost } from "@/interface/IPost";
import Button from "@/components/Button";
import Swal from 'sweetalert2';
import Link from "next/link";
import { BookOpen, TrendingUp, MessageCircle, FileText, Eye } from 'lucide-react';

const DashboardPage = () => {
//   const { user } = useAuth();
  const [posts, setPosts] = useState<IPost[]>([]);
  const [drafts, setDrafts] = useState<IDraft[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'posts' | 'drafts'>('posts');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [postsRes, draftsRes] = await Promise.all([
          PostsService.getMyPosts(),
          DraftService.getMyDrafts()
        ]);
        setPosts(postsRes.data.posts || []);
        setDrafts(draftsRes.data.drafts || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Estadísticas
  const totalViews = posts.reduce((acc: number, p: IPost) => acc + (p.views_count || 0), 0);
  const totalComments = posts.reduce((acc: number, p: IPost) => acc + (p.comments_count || 0), 0);
  //   const totalLikes = posts.reduce((acc: number, p: IPost) => acc + (p.likes_count || 0), 0);

  const handlePublishDraft = async (draftId: number) => {
    const result = await Swal.fire({
      title: '¿Publicar borrador?',
      text: 'El borrador se moverá a posts publicados',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, publicar',
      cancelButtonText: 'Cancelar',
    });
    
    if (result.isConfirmed) {
      try {
        await DraftService.publishDraft(draftId.toString());
        // Refrescar datos
        const [postsRes, draftsRes] = await Promise.all([
          PostsService.getMyPosts(),
          DraftService.getMyDrafts()
        ]);
        setPosts(postsRes.data.posts || []);
        setDrafts(draftsRes.data.drafts || []);
        await Swal.fire('Publicado', 'El borrador ha sido publicado.', 'success');
      } catch (e) {
        console.error(e);
        await Swal.fire('Error', 'Error al publicar el borrador', 'error');
      }
    }
  };

  const handleDeleteDraft = async (draftId: number) => {
    const result = await Swal.fire({
      title: '¿Eliminar borrador?',
      text: 'Esta acción no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    });
    
    if (result.isConfirmed) {
      try {
        await DraftService.deleteDraft(draftId.toString());
        setDrafts(prev => prev.filter(d => d.id !== draftId));
        await Swal.fire('Eliminado', 'El borrador ha sido eliminado.', 'success');
      } catch (e) {
        console.error(e);
        await Swal.fire('Error', 'Error al eliminar el borrador', 'error');
      }
    }
  };

  const handleDeletePost = async (postId: number) => {
    const result = await Swal.fire({
      title: '¿Estás seguro?',
      text: 'Esta acción no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    });
    
    if (result.isConfirmed) {
      setLoading(true);
      try {
        await PostsService.deletePost(String(postId));
        setPosts((prev) => prev.filter((p) => p.id !== postId));
        await Swal.fire('Eliminado', 'El post ha sido eliminado.', 'success');
      } catch (e) {
        console.error(e);
        await Swal.fire('Error', 'Error al eliminar el post', 'error');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <>
      <Header />
  <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
        {/* Sidebar desktop */}
        <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white h-[calc(100vh-64px)] py-8 px-6 space-y-6 shadow-lg border-r border-slate-700 fixed top-16 left-0 z-30">
          <h2 className="text-2xl font-bold mb-6 text-blue-400 tracking-tight">Dashboard</h2>
          <nav className="flex flex-col space-y-2">
            <button
              onClick={() => setActiveTab('posts')}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-colors font-medium text-left ${
                activeTab === 'posts' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              Mis Posts ({posts.length})
            </button>
            <button
              onClick={() => setActiveTab('drafts')}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-colors font-medium text-left ${
                activeTab === 'drafts' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <FileText className="w-5 h-5" />
              Borradores ({drafts.length})
            </button>
            <Button
              className="flex items-center gap-3 hover:bg-slate-800 rounded-lg px-4 py-3 transition-colors font-medium text-slate-300 hover:text-white w-full text-left"
              style={{ background: 'none', border: 'none', boxShadow: 'none' }}
              onClick={() => window.location.href = '/create-post'}
            >
              <span className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">+</span>
              Crear Post
            </Button>
          </nav>
        </aside>
        {/* Mobile tabs menu mejorado y compacto */}
        <div className="md:hidden w-full px-2 pt-3">
          <div className="flex items-center border-b border-slate-200 mb-3 overflow-x-auto scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent">
            <button
              onClick={() => setActiveTab('posts')}
              className={`flex-shrink-0 px-2 py-1 text-xs text-center font-medium transition-colors border-b-2 ${activeTab === 'posts' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-blue-500'}`}
              style={{ minWidth: '80px' }}
            >
              Posts ({posts.length})
            </button>
            <button
              onClick={() => setActiveTab('drafts')}
              className={`flex-shrink-0 px-2 py-1 text-xs text-center font-medium transition-colors border-b-2 ${activeTab === 'drafts' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-blue-500'}`}
              style={{ minWidth: '90px' }}
            >
              Borradores ({drafts.length})
            </button>
            <Button
              className="flex-shrink-0 ml-2 px-2 py-1 text-blue-600 hover:text-blue-800 flex items-center gap-1 font-medium"
              title="Crear Post"
              style={{ minWidth: '70px', background: 'none', border: 'none', boxShadow: 'none' }}
              onClick={() => window.location.href = '/create-post'}
            >
              <BookOpen className="w-4 h-4" />
              <span>Crear</span>
            </Button>
          </div>
        </div>
        
        {/* Main content */}
        <main className="flex-1 md:ml-64 px-4 sm:px-8 py-8 max-w-7xl mx-auto w-full">
          {/* Estadísticas */}
          <section id="stats" className="mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-2xl font-bold text-gray-900">{posts.length}</span>
                <span className="text-gray-600 text-sm">Posts Publicados</span>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <span className="text-2xl font-bold text-gray-900">{totalViews}</span>
                <span className="text-gray-600 text-sm">Visualizaciones</span>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
                  <MessageCircle className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-2xl font-bold text-gray-900">{totalComments}</span>
                <span className="text-gray-600 text-sm">Comentarios</span>
              </div>
            </div>
          </section>

          {/* Contenido según tab activo */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">
                {activeTab === 'posts' ? 'Mis Posts' : 'Mis Borradores'}
              </h3>
              <Button customVariant="blue" size="sm" onClick={() => window.location.href = '/create-post'}>
                + Crear Nuevo
              </Button>
            </div>
            
            {loading ? (
              <div className="text-center text-gray-500 py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-2">Cargando...</p>
              </div>
            ) : activeTab === 'posts' ? (
              // Tabla de Posts
              posts.length === 0 ? (
                <div className="text-center text-gray-500 py-12 bg-white rounded-xl border border-gray-200">
                  <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No tienes posts aún</h3>
                  <p className="text-gray-600 mb-4">Crea tu primer post para comenzar</p>
                  <Button customVariant="blue" onClick={() => window.location.href = '/create-post'}>Crear Post</Button>
                </div>
              ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoría</th>
                          <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Likes</th>
                          <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Comentarios</th>
                          <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {posts
                          .sort((a, b) => (b.id || 0) - (a.id || 0))
                          .map((post) => (
                            <tr key={post.id} className="hover:bg-gray-50">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-gray-900">{post.title}</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {post.created_in?.slice(0, 10) || '-'}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {post.categoryId || '-'}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-center">
                                {post.likes_count || 0}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-center">
                                {post.comments_count || 0}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium space-x-2">
                                <Button 
                                  size="sm" 
                                  customVariant="blue" 
                                  onClick={() => window.location.href = `/create-post?id=${post.id}`}
                                  
                                >
                                  Editar
                                </Button>
                                <Button 
                                  size="sm" 
                                  customVariant="orange" 
                                  onClick={() => handleDeletePost(post.id!)}
                                >
                                  Eliminar
                                </Button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )
            ) : (
              // Tabla de Borradores
              drafts.length === 0 ? (
                <div className="text-center text-gray-500 py-12 bg-white rounded-xl border border-gray-200">
                  <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No tienes borradores</h3>
                  <p className="text-gray-600 mb-4">Los borradores aparecerán aquí cuando los crees</p>
                  <Button customVariant="blue" onClick={() => window.location.href = '/create-post'}>Crear Post</Button>
                </div>
              ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoría</th>
                          <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {drafts
                          .sort((a, b) => (b.id || 0) - (a.id || 0))
                          .map((draft) => (
                            <tr key={draft.id} className="hover:bg-gray-50">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-gray-900">{draft.title}</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {draft.created_in?.slice(0, 10) || '-'}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {draft.categoryId || '-'}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium space-x-2">
                                <Button 
                                  size="sm" 
                                  customVariant="white" 
                                  onClick={() => window.location.href = `/create-post?id=${draft.id}&draft=true`}
                                >
                                  <Eye className="w-4 h-4 mr-1" />
                                  Ver/Editar
                                </Button>
                                <Button 
                                  size="sm" 
                                  customVariant="blue" 
                                  onClick={() => handlePublishDraft(draft.id!)}
                                >
                                  Publicar
                                </Button>
                                <Button 
                                  size="sm" 
                                  customVariant="orange" 
                                  onClick={() => handleDeleteDraft(draft.id!)}
                                >
                                  Eliminar
                                </Button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )
            )}
          </section>
        </main>
      </div>
    </>
  );
};

export default DashboardPage;
