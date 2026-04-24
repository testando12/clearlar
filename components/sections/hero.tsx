"use client"

import { Button } from "@/components/ui/button"
import { MapPin, MessageCircle, ShieldCheck, Clock, ChevronDown } from "lucide-react"

export function HeroSection() {
  const whatsappNumber = "5513976033731"
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de fazer um orçamento para lavagem de estofado na Baixada Santista.")
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />

      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-8">
          <MapPin className="w-4 h-4" />
          <span className="text-sm font-medium">Atendimento na Baixada Santista</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance">
          Lavagem e higienização de <span className="text-primary">sofás e estofados</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed text-pretty">
          A CleanLar CLE atende em domicílio com produtos profissionais para deixar sofá, colchão, poltrona e cadeiras mais limpos, cheirosos e bem cuidados.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button
            size="lg"
            className="gap-2 px-8 py-6 text-lg bg-[#25D366] hover:bg-[#128C7E] text-white shadow-lg hover:shadow-xl transition-all"
            asChild
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5" />
              Solicitar Orçamento
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="gap-2 px-8 py-6 text-lg"
            asChild
          >
            <a href="#servicos">
              Ver Serviços
            </a>
          </Button>
        </div>

        <div className="flex flex-wrap justify-center gap-5 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-sm">Orçamento rápido pelo WhatsApp</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm">Santos, São Vicente, Praia Grande e região</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span className="text-sm">Produtos profissionais</span>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  )
}
