"use client"
import { BookOpen, User, LogOut, EllipsisVertical,Bell } from 'lucide-react'
import { Menu } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import React, { useState } from 'react'
import { NotificationService, INotification } from '@/service/notificationService'
import Button from '@/components/Button'
import Link from 'next/link'
import { useAuth } from '@/context/useAuth'
import { usePathname } from 'next/navigation'


const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const [openNotif, setOpenNotif] = useState(false)
  const [loadingNotif, setLoadingNotif] = useState(false)
  const [notifications, setNotifications] = useState<INotification[]>([])
  const [unread, setUnread] = useState<number>(0)
  const pathname=usePathname()
  const handleLogout = () => {
    logout();
    // Opcional: redirigir a home después del logout
    window.location.href = '/login';
  };

  const toggleNotifications = async () => {
    const next = !openNotif
    setOpenNotif(next)
    if (next && notifications.length === 0) {
      try {
        setLoadingNotif(true)
        const res = await NotificationService.getNotifications()
        setNotifications(res.data.notifications)
      } catch (e) {
        console.error(e)
      } finally {
        setLoadingNotif(false)
      }
    }
  }

  React.useEffect(()=>{
    if(isAuthenticated){
      NotificationService.getUnreadCount().then(res=> setUnread(res.data.unread)).catch(()=>{})
    }
  },[isAuthenticated])

  const handleMarkAllRead = async ()=>{
    try{
      await NotificationService.markAllRead()
      setUnread(0)
  setNotifications(prev=> prev.map(n=> ({...n, is_read: 1} as typeof n)))
    }catch(e){ console.error(e) }
  }

  // Estado para el color del header
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${scrolled ? 'bg-white border-b border-slate-200' : 'bg-slate-900'} transition-colors duration-300 sticky top-0 z-50`}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <h1 className={`text-2xl font-bold ${scrolled ? 'text-slate-900' : 'text-white'}`}>DevBlog</h1>
            </div>
            {/* Desktop nav */}
            <nav className="hidden md:flex space-x-8">
              {isAuthenticated && (
                <>
                  <Link href="/" className={`font-medium transition-colors ${scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-slate-200 hover:text-white'}`}>Inicio</Link>
                  <Link href="/posts" className={`font-medium transition-colors ${scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-slate-200 hover:text-white'}`}>Posts</Link>
                  <Link href="/dashboard" className={`font-medium transition-colors ${scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-slate-200 hover:text-white'}`}>Dashboard</Link>
                </>
              )}
            </nav>
            {/* Mobile menu icon */}
            <button className="md:hidden ml-2 p-2 rounded-lg focus:outline-none" onClick={() => setMobileMenuOpen(true)}>
              <Menu className={scrolled ? 'text-slate-900' : 'text-white'} />
            </button>
          </div>
          <div className="flex items-center space-x-3">
            {isAuthenticated && pathname!=="/login" && pathname!=="/register" ? (
              <>
                <div className="flex items-center space-x-2 relative">
                  <button onClick={toggleNotifications} className="relative">
                    <Bell className={scrolled ? 'text-slate-900' : 'text-white'} />
                    {unread > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] px-1.5 py-0.5 rounded-full">{unread}</span>
                    )}
                  </button>
                  {openNotif && (
                    <>
                      {/* Modal para mobile */}
                      <div className="fixed inset-0 z-[200] bg-black bg-opacity-40 flex items-center justify-center md:hidden" onClick={()=>setOpenNotif(false)}>
                        <div className="bg-white rounded-xl shadow-lg border border-slate-200 w-[90vw] max-w-xs mx-auto p-4 relative" onClick={e => e.stopPropagation()}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold text-slate-800">Notificaciones</span>
                            <button onClick={handleMarkAllRead} className="text-xs text-blue-600 hover:underline">Marcar todas</button>
                          </div>
                          <div className="max-h-64 overflow-auto">
                            {loadingNotif && (
                              <div className="p-4 text-sm text-slate-500">Cargando...</div>
                            )}
                            {!loadingNotif && notifications.length === 0 && (
                              <div className="p-4 text-sm text-slate-500">No tienes notificaciones</div>
                            )}
                            {!loadingNotif && notifications.map((n)=> (
                              <div key={n.id} className={`p-3 border-b border-slate-100 ${n.is_read ? 'bg-white' : 'bg-slate-50'}`}>
                                <div className="text-sm text-slate-800">
                                  <span className="font-medium">{n.actor_name} {n.actor_lastname}</span> {n.description || n.type}
                                </div>
                                <div className="text-xs text-slate-500">{n.created_at}</div>
                              </div>
                            ))}
                          </div>
                          <button className="absolute top-2 right-2 text-slate-400 hover:text-slate-700" onClick={()=>setOpenNotif(false)}>&#10005;</button>
                        </div>
                      </div>
                      {/* Panel normal en desktop */}
                      <div className="absolute right-0 top-8 w-80 md:block hidden bg-white border border-slate-200 rounded-lg shadow-lg z-50">
                        <div className="p-3 border-b border-slate-100 font-semibold text-slate-800 flex items-center justify-between">
                          <span>Notificaciones</span>
                          <button onClick={handleMarkAllRead} className="text-xs text-blue-600 hover:underline">Marcar todas como leídas</button>
                        </div>
                        <div className="max-h-80 overflow-auto">
                          {loadingNotif && (
                            <div className="p-4 text-sm text-slate-500">Cargando...</div>
                          )}
                          {!loadingNotif && notifications.length === 0 && (
                            <div className="p-4 text-sm text-slate-500">No tienes notificaciones</div>
                          )}
                          {!loadingNotif && notifications.map((n)=> (
                            <div key={n.id} className={`p-3 border-b border-slate-100 ${n.is_read ? 'bg-white' : 'bg-slate-50'}`}>
                              <div className="text-sm text-slate-800">
                                <span className="font-medium">{n.actor_name} {n.actor_lastname}</span> {n.description || n.type}
                              </div>
                              <div className="text-xs text-slate-500">{n.created_at.split("T")[0]}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                  {/* Usuario solo en desktop */}
                  <div className="hidden md:flex items-center gap-1">
                    <User className={`w-4 h-4 ${scrolled ? 'text-slate-700' : 'text-white'}`} />
                    <span className={`text-sm font-medium ${scrolled ? 'text-slate-700' : 'text-white'}`}>
                      {user?.username || 'Usuario'}
                    </span>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger> <EllipsisVertical className={scrolled ? 'text-slate-700' : 'text-white'} /></DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <Link href="/perfil" className="block px-4 py-2 text-slate-700 hover:bg-slate-100 flex items-center gap-2">
                      <User className="w-4 h-4 mr-1 text-blue-500" /> Perfil
                    </Link>
                    <Button 
                      onClick={handleLogout}
                      className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white w-full mt-2"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Cerrar Sesión</span>
                    </Button>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                {/* Solo mostrar en desktop, ocultar en mobile */}
                <div className="hidden md:flex items-center space-x-2">
                  <Button variant="secondary">
                    <Link href="/login">Iniciar Sesión</Link>
                  </Button>
                  <Button customVariant={"blue"}>
                    <Link href="/register">Registrarse</Link>
                  </Button>
                </div>
              </>
            )}
          </div>
        {/* Mobile menu drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[100] bg-black bg-opacity-40 flex">
            <div className="w-64 bg-white h-full shadow-lg p-6 flex flex-col space-y-6 animate-slide-in">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900">Menú</h2>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-slate-100">
                  <Menu className="w-6 h-6 text-slate-700" />
                </button>
              </div>
              {isAuthenticated ? (
                <>
                  <Link href="/" className="block py-2 px-3 rounded-lg text-slate-700 hover:bg-slate-100 font-medium" onClick={()=>setMobileMenuOpen(false)}>Inicio</Link>
                  <Link href="/posts" className="block py-2 px-3 rounded-lg text-slate-700 hover:bg-slate-100 font-medium" onClick={()=>setMobileMenuOpen(false)}>Posts</Link>
                  <Link href="/dashboard" className="block py-2 px-3 rounded-lg text-slate-700 hover:bg-slate-100 font-medium" onClick={()=>setMobileMenuOpen(false)}>Dashboard</Link>
                  <Link href="/perfil" className="block py-2 px-3 rounded-lg text-slate-700 hover:bg-slate-100 font-medium" onClick={()=>setMobileMenuOpen(false)}>Perfil</Link>
                  <button onClick={handleLogout} className="block py-2 px-3 rounded-lg text-red-600 hover:bg-red-100 font-medium text-left">Cerrar Sesión</button>
                </>
              ) : null}
              {!isAuthenticated && (
                <>
                  <Link href="/login" className="block py-2 px-3 rounded-lg text-slate-700 hover:bg-slate-100 font-medium" onClick={()=>setMobileMenuOpen(false)}>Iniciar Sesión</Link>
                  <Link href="/register" className="block py-2 px-3 rounded-lg text-slate-700 hover:bg-slate-100 font-medium" onClick={()=>setMobileMenuOpen(false)}>Registrarse</Link>
                </>
              )}
            </div>
            {/* Click outside to close */}
            <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
          </div>
        )}
      </div>
    </div>
  </header>
  )
}

export default Header