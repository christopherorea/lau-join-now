import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Target, Zap, BarChart3, Activity, Scale, CheckCircle2 } from "lucide-react";

const features = [
  {
    title: "Optimización de patrimonio",
    description: "Equilibra riesgo y retorno con matemáticas financieras avanzadas usando datos reales de mercado, sin depender de corazonadas.",
    icon: BarChart3,
    color: "text-accent"
  },
  {
    title: "Simulación de escenarios",
    description: "Evalúa cómo resistiría tu patrimonio ante miles de posibles crisis futuras antes de comprometer tu capital.",
    icon: Activity,
    color: "text-primary"
  },
  {
    title: "Protección frente a inflación",
    description: "Ajusta cada proyección por inflación anual para saber cuánto valdrá realmente tu patrimonio en dinero de hoy.",
    icon: ShieldCheck,
    color: "text-accent"
  },
  {
    title: "Control de riesgo",
    description: "Mide tu peor caída histórica y escenarios de estrés extremo para saber exactamente cuánto podrías perder en un año difícil.",
    icon: Target,
    color: "text-secondary"
  },
  {
    title: "Gestión prudente de deuda",
    description: "Calcula tu límite máximo de crédito seguro y valida reglas de oro para que la deuda nunca supere tus rendimientos.",
    icon: Scale,
    color: "text-primary"
  },
  {
    title: "Ritmo de compra inteligente",
    description: "Detecta cuándo un activo está barato o caro frente a su tendencia para modular tus aportes mensuales sin vender ganadores.",
    icon: Zap,
    color: "text-yellow-500"
  }
];

const targetProfiles = [
  "Desarrolladores de agentes financieros",
  "Asesores financieros modernos",
  "Pequeñas fintechs",
  "Family offices tecnológicos",
  "Inversores particulares avanzados"
];

export function Benefits() {
  return (
    <section id="features" className="py-24 bg-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <div>
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              LAU analiza miles de escenarios futuros para construir patrimonio con riesgo controlado
            </h2>
            <p className="text-lg text-muted-foreground">
              No es un bot de trading ni una promesa de rentabilidad: es infraestructura cuantitativa privada que se conecta a tu IA para proteger y optimizar tu capital.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <Card key={idx} className="border-none shadow-md hover:shadow-xl transition-shadow bg-background">
                <CardHeader>
                  <div className="p-3 rounded-xl bg-muted w-fit mb-4">
                    <feature.icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl font-bold text-primary">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* ¿Para quién es? */}
        <div className="bg-background border rounded-3xl p-8 sm:p-10 shadow-sm">
          <div className="grid lg:grid-cols-5 gap-8 items-center">
            <div className="lg:col-span-2 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-accent">¿Para quién es LAU?</span>
              <h3 className="text-2xl font-bold text-primary">
                Diseñado para quienes ya toman decisiones patrimoniales en serio
              </h3>
              <p className="text-sm text-muted-foreground">
                Especialmente útil si ya inviertes, usas IA todos los días y no quieres entregar tu información financiera a plataformas cerradas.
              </p>
            </div>
            <div className="lg:col-span-3 grid sm:grid-cols-2 gap-3">
              {targetProfiles.map((profile) => (
                <div key={profile} className="flex items-center gap-3 p-3.5 rounded-xl bg-muted/50 border">
                  <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                  <span className="font-semibold text-sm text-foreground">{profile}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
