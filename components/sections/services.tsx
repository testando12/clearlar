"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sofa, BedDouble, Armchair, Package, Truck, Sparkles, Camera } from "lucide-react"

const services = [
  {
    icon: Sofa,
    title: "Sofá 2 Lugares",
    price: "R$ 150 - R$ 220",
    description: "Lavagem profunda para remover sujeira, odores e manchas leves"
  },
  {
    icon: Sofa,
    title: "Sofá 3 Lugares",
    price: "R$ 180 - R$ 280",
    description: "Limpeza completa para sofás maiores e de uso diário"
  },
  {
    icon: Sofa,
    title: "Sofá Retrátil",
    price: "R$ 250 - R$ 400",
    description: "Cuidado especial para sofás retráteis, reclináveis e com chaise"
  },
  {
    icon: Armchair,
    title: "Poltrona e Cadeiras",
    price: "R$ 80 - R$ 150",
    description: "Higienização de poltronas, cadeiras e assentos estofados"
  },
  {
    icon: BedDouble,
    title: "Colchão Solteiro",
    price: "R$ 120 - R$ 180",
    description: "Higienização para reduzir ácaros, odores e sujeira acumulada"
  },
  {
    icon: BedDouble,
    title: "Colchão Casal",
    price: "R$ 180 - R$ 300",
    description: "Limpeza completa para deixar o colchão mais limpo e agradável"
  },
]

const benefits = [
  {
    icon: Package,
    title: "Combo com Desconto",
    description: "Condição especial para sofá + colchão"
  },
  {
    icon: Truck,
    title: "Atendimento Domiciliar",
    description: "Vamos até você na Baixada Santista"
  },
  {
    icon: Sparkles,
    title: "Produtos Profissionais",
    description: "Qualidade profissional"
  },
  {
    icon: Camera,
    title: "Orçamento por Foto",
    description: "Envie fotos e seu bairro pelo WhatsApp"
  },
]

export function ServicesSection() {
  return (
    <section id="servicos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Serviços da CleanLar
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Lavagem e higienização de estofados com atendimento em Santos, São Vicente, Praia Grande, Guarujá, Cubatão e região.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <div className="text-2xl font-bold text-primary">
                  {service.price}
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-6 rounded-xl bg-card border border-border/50"
            >
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
