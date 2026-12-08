"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, Bot, User, Cpu, CheckCircle2 } from "lucide-react";

const mcpModules = [
  "Portfolio Optimization",
  "Monte Carlo",
  "Inflation Modeling",
  "Risk Engine (VaR)",
  "Margin Safety (LTV)",
  "Asset Allocation",
  "Z-Score & RSI Signals",
];

export function PerformanceChart() {
  return (
    <section id="evidence" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 1. Ejemplo Real de Conversación */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl mb-4">
              Así funciona en una conversación real
            </h2>
            <p className="text-lg text-muted-foreground">
              Tu agente de IA consulta el motor determinista de LAU y te responde con simulaciones reales, no con suposiciones.
            </p>
          </div>

          <Card className="bg-white shadow-xl border-none overflow-hidden">
            <CardContent className="p-6 sm:p-10 space-y-6">
              <div className="flex items-start gap-4 bg-muted/60 p-5 rounded-2xl max-w-3xl ml-auto">
                <div className="p-2.5 rounded-xl bg-primary text-primary-foreground shrink-0">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Usuario</span>
                  <p className="text-foreground font-medium mt-1">
                    Tengo $510,000 MXN invertidos, ahorro $15,000 al mes y quiero saber si es seguro usar un 20% de crédito descontando 3.5% de inflación a 5 años.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-primary/5 border border-primary/15 p-6 rounded-2xl">
                <div className="p-2.5 rounded-xl bg-accent text-accent-foreground shrink-0">
                  <Bot className="h-5 w-5" />
                </div>
                <div className="space-y-4 w-full">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">Agente IA + Motor LAU MCP</span>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-xl border shadow-sm">
                      <div className="text-xs text-muted-foreground">Supervivencia (5 años)</div>
                      <div className="text-xl font-extrabold text-accent mt-1">100.0%</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border shadow-sm">
                      <div className="text-xs text-muted-foreground">Pesimista Real (P5)</div>
                      <div className="text-xl font-extrabold text-primary mt-1">$1.19M</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border shadow-sm">
                      <div className="text-xs text-muted-foreground">Mediano Real (P50)</div>
                      <div className="text-xl font-extrabold text-primary mt-1">$2.02M</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border shadow-sm">
                      <div className="text-xs text-muted-foreground">Optimista Real (P95)</div>
                      <div className="text-xl font-extrabold text-accent mt-1">$3.41M</div>
                    </div>
                  </div>

                  <div className="text-sm text-foreground space-y-1.5 pt-1">
                    <p><strong>Riesgo principal:</strong> Exceso de concentración y precio sobreextendido en uno de tus activos.</p>
                    <p><strong>Recomendación:</strong> Mantener deuda &le; 20%, frenar compra en el activo caro guardando liquidez y reforzar Oro para mayor estabilidad.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 2. ¿Por qué no basta con ChatGPT? + Arquitectura MCP */}
        <div>
          <Card className="p-6 sm:p-10 bg-white shadow-xl border-none">
            <CardHeader className="px-0 pt-0 text-center max-w-3xl mx-auto">
              <CardTitle className="text-2xl sm:text-3xl font-bold text-primary">
                ¿Por qué no basta con ChatGPT?
              </CardTitle>
              <CardDescription className="text-base mt-3 text-muted-foreground">
                <strong className="text-primary">ChatGPT puede razonar. LAU puede calcular. Juntos pueden construir y proteger patrimonio.</strong> Pasas de una IA genérica a un motor cuantitativo conectado vía MCP.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-0 pb-0 space-y-8">
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 p-6 rounded-2xl bg-muted/50 border">
                <div className="px-5 py-3 rounded-xl bg-white border shadow-sm font-semibold text-sm text-foreground text-center">
                  Claude / ChatGPT / Cursor / Copilot
                </div>
                <ArrowRight className="h-5 w-5 text-primary rotate-90 md:rotate-0 shrink-0" />
                <div className="px-5 py-3 rounded-xl bg-primary text-primary-foreground shadow-md font-bold text-sm flex items-center gap-2">
                  <Cpu className="h-4 w-4" />
                  <span>LAU MCP Server (/mcp)</span>
                </div>
                <ArrowRight className="h-5 w-5 text-primary rotate-90 md:rotate-0 shrink-0" />
                <div className="px-5 py-3 rounded-xl bg-white border shadow-sm font-semibold text-sm text-foreground text-center">
                  Motor Cuantitativo + Dashboard
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                {mcpModules.map((mod) => (
                  <span
                    key={mod}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-primary text-xs font-semibold"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                    {mod}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
