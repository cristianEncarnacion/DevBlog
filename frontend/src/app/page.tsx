"use client"
import Footer from "@/views/Footer";
import Header from "@/views/Header";
import Hero from "@/views/Hero";
import Posts from "@/views/Posts";
import Stats from "@/views/Stats";

export default function Home() {
 
  
  return (
    <div>
      <Header />

      <Hero />
      <Stats />
      <Posts />
      <Footer />
    </div>
  );
}
