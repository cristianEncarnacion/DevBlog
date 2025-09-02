"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { UserService } from "@/service/userService"
import useMessage from "@/hooks/useMessage"
import { AxiosError } from "axios"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/useAuth"
import Header from "@/views/Header"
import { useEffect, useState } from "react"

export default function LoginPage() {
  const { showSuccess, showError } = useMessage();
  const router = useRouter();
  const { setToken, setUser } = useAuth();
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [loading, setLoading] = useState(false);

  const handleLogin=async(e: React.FormEvent<HTMLFormElement>)=>{
    
    e.preventDefault()
    setLoading(true);
    try {
const email = form.email;
const password = form.password;
const user = {
  email,
  password
}

const response = await UserService.login(user)

setLoading(false);
if (response.status === 200) {
  if (form.remember) {
    localStorage.setItem('rememberMe', 'true');
    localStorage.setItem('email', email);
    localStorage.setItem('password', password);
  }
  const token = response.data?.token
  const userData = response.data?.user
        
        
        // Guardar en contexto
        setToken(token);
        if (userData) {
          setUser(userData);
          localStorage.setItem('user', JSON.stringify(userData));
        }
        
        // Guardar en localStorage y cookie
        localStorage.setItem('token', token);
        document.cookie = `token=${token}; path=/; max-age=3600; Secure; SameSite=Lax`;    
        
        showSuccess("¡Bienvenido!", "Has iniciado sesión correctamente");
        
        // Redirigir después de mostrar el mensaje
        setTimeout(() => {
          router.push('/')
        }, 1500);
      }
      
    } catch (error) {
      setLoading(false);
      const err = error as AxiosError<{ error: string }>;
      showError("Error", err.response?.data?.error || "Error al iniciar sesión");
    }

  }


  const onChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  useEffect(() => {
    const email = localStorage.getItem('email');
    const password = localStorage.getItem('password');
    const rememberMe = localStorage.getItem('rememberMe');

    if (rememberMe === 'true') {
      setForm({ email: email || "", password: password || "", remember: true });
    }

  }, []);

  return (
<>

    <Header/>

    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-100/50"></div>
      <div className="relative w-full max-w-md">
        {/* <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center text-slate-600 hover:text-slate-900 mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Link>
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">DevBlog</h1>
          </div>
        </div> */}

        <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
        <form onSubmit={handleLogin}>
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl text-slate-900">Bienvenido de vuelta</CardTitle>
            <CardDescription className="text-slate-600">
              Inicia sesión en tu cuenta para continuar
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-700 font-medium">Email</Label>
              <Input 
              name="email"
              value={form.email}
              onChange={onChangeInput}
                id="email" 
                type="email" 
                placeholder="tu@email.com" 
                className="border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                required 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-700 font-medium">Contraseña</Label>
              <Input 
              name="password"
                id="password" 
                value={form.password}
                onChange={onChangeInput}
                type="password" 
                placeholder="••••••••" 
                className="border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                required 
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <input 
                  name="remember"
                  type="checkbox" 
                  id="remember"

                  checked={form.remember}
                  onChange={(e) => { setForm({ ...form, remember: e.target.checked }); }}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" 
                />
                <Label htmlFor="remember" className="text-sm text-slate-600">
                  Recordarme
                </Label>
              </div>
              <Link href="/forgot-password" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4 pt-6">
            <Button type="submit"  className={`w-full hover:cursor-pointer bg-slate-900 hover:bg-slate-800 text-white shadow-lg ${loading ? "opacity-50 cursor-not-allowed" : ""}`} disabled={loading}>
              {loading ? "Cargando..." : "Iniciar Sesión"}
            </Button>
            <Separator className="bg-slate-200" />
            <p className="text-center text-sm text-slate-600">
              ¿No tienes cuenta?{" "}
              <Link href="/register" className="text-blue-600 hover:text-blue-700 font-medium">
                Regístrate aquí
              </Link>
            </p>
          </CardFooter>
          </form>
        </Card>
      </div>
    </div>
    </>
  )
}
