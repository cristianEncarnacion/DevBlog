"use client"
import React, { useEffect, useState } from "react";
import Header from "@/views/Header";
import Spinner from "@/components/ui/Spinner";
import { PostsService } from "@/service/postsService";
import { IPost } from "@/interface/IPost";
import CardPosts from "@/components/Card";
import Button from "@/components/Button";

const PostsPage = () => {
  const [posts, setPosts] = useState<IPost[]>([]);
  const [myPosts, setMyPosts] = useState<IPost[]>([]);
  const [showMyPosts, setShowMyPosts] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const res = await PostsService.getPosts();
        setPosts(res.data.posts || []);
      } catch (e) {
        console.error(e);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  useEffect(() => {
    if (showMyPosts) {
      setLoading(true);
      PostsService.getMyPosts()
        .then((res) => setMyPosts(res.data.posts || []))
        .catch(() => setMyPosts([]))
        .finally(() => setLoading(false));
    }
  }, [showMyPosts]);

  const handleToggle = () => {
    setShowMyPosts((prev) => !prev);
  };

  const postsToShow = showMyPosts ? myPosts : posts;

  return (
    <>
      <Header />
      <div className="min-h-screen bg-white/90">
        {loading && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
            <Spinner />
          </div>
        )}
        <div className={loading ? "pointer-events-none opacity-60" : "max-w-7xl mx-auto px-4 py-8"}>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-slate-900">{showMyPosts ? "Mis Posts" : "Todos los Posts"}</h2>
            <Button onClick={handleToggle} customVariant="blue">
              {showMyPosts ? "Ver todos" : "Ver mis posts"}
            </Button>
          </div>
          {loading ? (
            <div className="text-center text-slate-500 py-12">Cargando posts...</div>
          ) : postsToShow.length === 0 ? (
            <div className="text-center text-slate-500 py-12">No hay posts para mostrar.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {postsToShow
                .sort((a, b) => (b.id || 0) - (a.id || 0))
                .map((post) => (
                  <CardPosts key={post.id} post={post} showImage={false} />
                ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default PostsPage;
