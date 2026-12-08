
import { Button } from "@/components/ui/button";
import { Check, Shield, TrendingUp, Laptop } from "lucide-react";

const plans = [
  {
    name: "Acceso MCP + Dashboard",
    price: "Suscripción",
    suffix: "Stripe",
    description: "Conecta Claude, Cursor o Copilot a LAU MCP y accede al Dashboard cuantitativo con tu API Key.",
    features: ["API Key instantánea vía Stripe", "Simulador de escenarios y riesgo", "Proyección real con inflación", "Alertas de compra o reserva"],
    cta: "Comenzar con Stripe",
    icon: Shield,
    featured: false
  },
  {
    name: "Plan Patrimonial Pro",
    price: "Gestión",
    suffix: "Cuantitativa",
    description: "Para portafolios que buscan optimizar asignación, controlar apalancamiento LTV y proteger su patrimonio.",
    features: ["Optimización eficiente de activos", "4 Reglas de Oro anti-liquidación", "Rebalanceo por umbrales", "Soporte prioritario"],
    cta: "Solicitar Acceso Pro",
    icon: TrendingUp,
    featured: true
  },
  {
    name: "Plan Soberano",
    price: "Propia",
    suffix: "Infraestructura",
    description: "Despliega LAU MCP en tu propio servidor local o nube privada con control total de tus datos.",
    features: ["Docker & FastMCP listos", "SQLite / Auth local propio", "Actualizaciones del motor", "Soberanía total de datos"],
    cta: "Desplegar Infraestructura",
    icon: Laptop,
    featured: false
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Planes y Membresías
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Elige el nivel de soberanía y acompañamiento que tu patrimonio merece.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`relative p-8 rounded-3xl border flex flex-col ${plan.featured ? 'border-primary ring-1 ring-primary shadow-xl bg-white' : 'border-border bg-background'}`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full uppercase tracking-widest">
                  Más Popular
                </div>
              )}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <plan.icon className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-bold text-primary">{plan.name}</h3>
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">{plan.suffix}</span>
                </div>
                <p className="mt-4 text-sm text-muted-foreground min-h-[40px]">{plan.description}</p>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-start gap-3 text-sm">
                    <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button 
                variant={plan.featured ? "default" : "outline"} 
                className={`w-full h-11 ${plan.featured ? 'bg-primary' : 'border-primary text-primary hover:bg-primary/5'}`}
                asChild
              >
                <a href="#founders">{plan.cta}</a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
