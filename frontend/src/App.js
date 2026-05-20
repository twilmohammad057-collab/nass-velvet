import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { LangProvider } from "@/context/LangContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PromoCard from "@/components/PromoCard";
import Tarifs from "@/components/Tarifs";
import Blog from "@/components/Blog";
import Services from "@/components/Services";
import Atelier from "@/components/Atelier";
import Gallery from "@/components/Gallery";
import Reservation from "@/components/Reservation";
import SmartReview from "@/components/SmartReview";
import Footer from "@/components/Footer";
import ArticlePage from "@/pages/ArticlePage";

const Home = () => {
  useEffect(() => {
    document.title = "By Nass Beauty Lounge — Marrakech";
  }, []);

  return (
    <div className="App grain" data-testid="home-page">
      <Navbar />
      <Hero />
      <PromoCard />
      <Tarifs />
      <Blog />
      <Services />
      <Atelier />
      <Gallery />
      <Reservation />
      <SmartReview />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <LangProvider>
        <Toaster
          position="bottom-right"
          theme="dark"
          toastOptions={{
            style: {
              background: "#0A0A0A",
              border: "1px solid rgba(212, 178, 167, 0.2)",
              color: "#FDFBF7",
              borderRadius: 0,
              fontFamily: "'Inter', sans-serif",
            },
          }}
        />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/journal/:slug" element={<ArticlePage />} />
        </Routes>
      </LangProvider>
    </BrowserRouter>
  );
}

export default App;
