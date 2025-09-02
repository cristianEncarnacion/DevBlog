"use client";

import React, { useEffect, useState } from "react";
import Header from "@/views/Header";
import { useAuth } from "@/context/useAuth";
import { UserService } from "@/service/userService";
import Swal from "@/lib/swal";

const PerfilPage = () => {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    lastname: user?.lastname || "",
    username: user?.username || "",
    password: "",
    newPassword: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data: {
        name: string;
        lastname: string;
        username: string;
        password?: string;
        newPassword?: string;
      } = {
        name: form.name,
        lastname: form.lastname,
        username: form.username,
      };
      if (form.password && form.newPassword) {
        data.password = form.password;
        data.newPassword = form.newPassword;
      }
      const res = await UserService.updateUser(data);
      await Swal.fire("¡Actualizado!", "Tus datos han sido actualizados.", "success");
      // Asegurarse de que email y password estén presentes para cumplir con IUser
      setUser({
        email: user?.email || "",
        password: user?.password || "",
        name: data.name,
        lastname: data.lastname,
        username: data.username
      });
      setForm({ ...form, password: "", newPassword: "" });
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      await Swal.fire("Error", error?.response?.data?.error || "No se pudo actualizar", "error");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    const getDataProfile = async () => {
      try {
        const response = await UserService.getUser();
        if (response.status === 200) {
          const userData = response.data.user;
          setForm({
            name: userData.name || "",
            lastname: userData.lastname || "",
            username: userData.username || "",
            password: "",
            newPassword: "",
          });
          setUser(userData);
        }
      } catch (error) {
        console.error(error);
      }
    };
    getDataProfile();
  }, [setUser]);

  return (
    <>
      <Header />
      <div className="min-h-screen bg-white/90 flex flex-col items-center justify-center">
        <form
          className="bg-white rounded-lg shadow p-8 max-w-md w-full mt-10"
          onSubmit={handleSubmit}
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Mi Perfil</h2>
          <div className="mb-4">
            <label className="block text-slate-700 mb-1">Nombre</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-slate-700 mb-1">Apellido</label>
            <input
              type="text"
              name="lastname"
              value={form.lastname}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-slate-700 mb-1">Usuario</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-slate-700 mb-1">Contraseña actual</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900"
              autoComplete="current-password"
            />
          </div>
          <div className="mb-6">
            <label className="block text-slate-700 mb-1">Nueva contraseña</label>
            <input
              type="password"
              name="newPassword"
              value={form.newPassword}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-900"
              autoComplete="new-password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-slate-900 cursor-pointer text-white py-2 rounded font-semibold hover:bg-slate-800 transition-colors disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Guardando..." : "Actualizar"}
          </button>
        </form>
      </div>
    </>
  );
};

export default PerfilPage;
