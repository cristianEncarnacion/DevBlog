import { BookOpen, TrendingUp, Users } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { PostsService } from '@/service/postsService';
import { useCountUp } from '@/lib/useCountUp';

const Stats = () => {
  const [stats, setStats] = useState({ total_posts: 0, total_users: 0, monthly_views: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    PostsService.getGlobalStats()
      .then(res => {
        setStats(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const posts = useCountUp(stats.total_posts);
  const users = useCountUp(stats.total_users);
  const views = useCountUp(stats.monthly_views);

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-2">
              {loading ? '...' : posts}
            </h3>
            <p className="text-slate-600">Posts publicados</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-2">
              {loading ? '...' : users}
            </h3>
            <p className="text-slate-600">Desarrolladores activos</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-2">
              {loading ? '...' : views}
            </h3>
            <p className="text-slate-600">Lecturas mensuales</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;