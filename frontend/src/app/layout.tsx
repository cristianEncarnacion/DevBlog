import type { Metadata } from "next";
import {Roboto } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/useAuth";

const roboto=Roboto({
  subsets:['latin']
})

export const metadata: Metadata = {
  title: "DevBlog",
  description: "DevBlog es un blog para desarrolladores donde puedes compartir noticias, recursos, tutoriales y novedades del mundo tech. Comparte tus experiencias, mantente informado y conecta con la comunidad.",
  icons: {
    icon: "/blogicon.png"
  },
  openGraph: {
    title: "DevBlog",
    description: "DevBlog es un blog para desarrolladores donde puedes compartir noticias, recursos, tutoriales y novedades del mundo tech.",
    images: [
      {
        url: "/blogicon.png",
        width: 256,
        height: 256,
        alt: "DevBlog Icon"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary",
    title: "DevBlog",
    description: "DevBlog: blog para desarrolladores, noticias, recursos y comunidad tech.",
    images: ["/blogicon.png"]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.className} antialiased bg-black`}
      >
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}

//bg-slate-50