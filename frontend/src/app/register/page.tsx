"use client"
import Link from "next/link"
import Button from "@/components/Button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { BookOpen, ArrowLeft } from 'lucide-react'
import { UserService } from "@/service/userService"
import { redirect } from 'next/navigation'

import useMessage from "@/hooks/useMessage";
import { AxiosError } from "axios"
import Header from "@/views/Header"


export default function RegisterPage() {
  const { showSuccess, showError } = useMessage();

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    
    
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      const userData = {
        name: formData.get("name") as string,
        lastname: formData.get("lastName") as string,
        username: formData.get("username") as string,
        email: formData.get("email") as string,
        password: formData.get("password") as string,
        confirmPassword:formData.get("confirmPassword") as string
      };
      
      const response=await UserService.register(userData)
      if(response.status===201){
        showSuccess("¡Success!", response.data.message);
      setTimeout(()=>{
        redirect('/login')
      },1500)

      }
  

    }
    catch (error) {
      const err = error as AxiosError<{ error: string }>;
      showError("Error", err.response?.data?.error || "Ocurrió un error");
    }
  }

  return (
    <>
    <Header/>
   
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-100/50"></div>
      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/login" className="inline-flex items-center text-slate-600 hover:text-slate-900 mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Link>
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">DevBlog</h1>
          </div>
        </div>

        <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
          <form onSubmit={handleRegister}>
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl text-slate-900">Únete a la comunidad</CardTitle>
              <CardDescription className="text-slate-600">
                Crea tu cuenta y comienza a compartir conocimiento
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-slate-700 font-medium">Nombre</Label>
                  <Input 
                    name="name"
                    id="firstName" 
                    placeholder="Juan" 
                    className="border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-slate-700 font-medium">Apellido</Label>
                  <Input 
                    name="lastName"
                    id="lastName" 
                    placeholder="Pérez" 
                    className="border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                    required 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="username" className="text-slate-700 font-medium">Nombre de usuario</Label>
                <Input 
                  name="username"
                  id="username" 
                  placeholder="juanperez" 
                  className="border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-700 font-medium">Email</Label>
                <Input 
                  name="email"
                  id="email" 
                  type="email" 
                  placeholder="juan@email.com" 
                  className="border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-slate-700 font-medium">Contraseña</Label>
                <Input 
                  name="password"
                  id="password" 
                  type="password" 
                  placeholder="••••••••" 
                  className="border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-slate-700 font-medium">Confirmar Contraseña</Label>
                <Input 
                  name="confirmPassword"
                  id="confirmPassword" 
                  type="password" 
                  placeholder="••••••••" 
                  className="border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                  required 
                />
              </div>
              <div className="flex justify-center items-center space-x-2">
                <input 
                  type="checkbox" 
                  id="terms" 
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 mt-1" 
                  required 
                />
                <Label htmlFor="terms" className="text-sm text-slate-600 leading-relaxed">
                  <span>
                    Acepto los{" "}
                    <Link href="/terms" className="text-blue-600 hover:text-blue-700 font-medium">
                      términos y condiciones
                    </Link>{" "}
                    y la{" "}
                    <Link href="/privacy" className="text-blue-600 hover:text-blue-700 font-medium">
                      política de privacidad
                    </Link>
                  </span>
                </Label>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4 pt-6">
              <Button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg">
                Crear Cuenta
              </Button>
              <Separator className="bg-slate-200" />
              <p className="text-center text-sm text-slate-600">
                ¿Ya tienes cuenta?{" "}
                <Link href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                  Inicia sesión aquí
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