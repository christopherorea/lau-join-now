
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ShieldCheck, LineChart, Sparkles } from "lucide-react";

export function Hero() {
  const heroImage = (PlaceHolderImages && PlaceHolderImages.length > 0) 
    ? PlaceHolderImages.find((img) => img.id === "lau-hero-main") || PlaceHolderImages[0]
    : {
        id: "lau-hero-main",
        description: "LAU Financial Dashboard",
        imageUrl: "/lau-join-now/Lau.jpeg",
        imageHint: "finance dashboard"
      };

  const scrollToWaitlist = () => {
    document.getElementById('founders')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium">
              <Sparkles className="h-4 w-4" />
              <span>LAU &bull; Infraestructura MCP Patrimonial</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary leading-[1.08]">
              El sistema operativo patrimonial para la <span className="text-accent">era de la IA</span>.
            </h1>
            
            <p className="text-xl font-semibold text-primary leading-snug">
              LAU convierte cualquier LLM en un asesor patrimonial cuantitativo.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Optimización de patrimonio, control de riesgo, protección frente a inflación y simulación de escenarios — conectado a tu IA sobre tu propia infraestructura.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-12 px-8 text-lg bg-primary" onClick={scrollToWaitlist}>
                Conectar mi Agente IA
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-lg border-primary text-primary hover:bg-primary/5" asChild>
                <a href="#evidence">Ver Simulación Real</a>
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent shrink-0" />
                <span>No custodia tu dinero</span>
              </div>
              <div className="flex items-center gap-2">
                <LineChart className="h-4 w-4 text-accent shrink-0" />
                <span>No es trading ni robo-advisor</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent shrink-0" />
                <span>Corre en tu nube o en local</span>
              </div>
            </div>
          </div>
          
          <div className="relative lg:h-[500px] w-full animate-in fade-in zoom-in duration-700">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-3xl -rotate-2 scale-105" />
            <div className="relative bg-card border rounded-3xl shadow-2xl overflow-hidden h-full aspect-video lg:aspect-auto">
              <Image 
                src={heroImage.imageUrl} 
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
