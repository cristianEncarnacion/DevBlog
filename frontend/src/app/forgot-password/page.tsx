"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { BookOpen, ArrowLeft } from 'lucide-react'
import { UserService } from "@/service/userService"
import useMessage from "@/hooks/useMessage"
import { AxiosError } from "axios"
import { useRouter } from "next/navigation"
import Header from "@/views/Header"
import {  useState } from "react"

export default function ForgetPasswordPage() {
  const { showSuccess, showError } = useMessage();
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { email, password } = form;
      // Llama al backend para cambiar la contraseña
      const response = await UserService.changePassword({ email, password });
      if (response.status === 200) {
        showSuccess("¡Contraseña actualizada!", "Ahora puedes iniciar sesión con tu nueva contraseña.");
        setTimeout(() => {
          router.push("/login");
        }, 1500);
      } else {
        showError("Error", response.data?.error || "No se pudo cambiar la contraseña");
      }
    } catch (error) {
      const err = error as AxiosError<{ error: string }>;
      showError("Error", err.response?.data?.error || "No se pudo cambiar la contraseña");
    } finally {
      setLoading(false);
    }
  };

  const onChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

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
  <form onSubmit={handleChangePassword}>
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl text-slate-900">Restablecer contraseña</CardTitle>
            <CardDescription className="text-slate-600">
              Ingresa tu correo y la nueva contraseña para actualizarla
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
              <Label htmlFor="password" className="text-slate-700 font-medium">Nueva contraseña</Label>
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
          </CardContent>
          <CardFooter className="flex flex-col space-y-4 pt-6">
            <Button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg" disabled={loading}>
              {loading ? "Actualizando..." : "Actualizar contraseña"}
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
