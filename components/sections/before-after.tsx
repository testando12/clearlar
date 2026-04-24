"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

const transformations = [
  {
    id: 1,
    title: "Sofá 3 Lugares",
    description: "Remoção de sujeira acumulada, marcas de uso e odores"
  },
  {
    id: 2,
    title: "Colchão Casal",
    description: "Higienização para reduzir ácaros, odores e manchas"
  },
  {
    id: 3,
    title: "Poltrona",
    description: "Limpeza cuidadosa para renovar o visual do tecido"
  },
]

export function BeforeAfterSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="resultados" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Resultados que vendem por si
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Aqui entram as fotos reais dos seus atendimentos. Enquanto isso, a seção já está pronta para mostrar antes e depois com clareza.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {transformations.map((item, index) => (
            <Card
              key={item.id}
              className={`p-6 cursor-pointer transition-all duration-300 ${
                activeIndex === index
                  ? "border-primary shadow-lg ring-2 ring-primary/20"
                  : "border-border/50 hover:border-primary/30"
              }`}
              onClick={() => setActiveIndex(index)}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-primary">Resultado {item.id}</span>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 gap-4 md:gap-8">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-50" />
                <div className="relative z-10 text-center p-4">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-destructive/20 flex items-center justify-center">
                    <span className="text-3xl font-bold text-destructive">A</span>
                  </div>
                  <p className="text-muted-foreground font-medium">Antes</p>
                  <p className="text-sm text-muted-foreground/70">Foto do estofado antes da lavagem</p>
                </div>
              </div>
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-destructive/90 text-white text-xs font-medium">
                ANTES
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-50" />
                <div className="relative z-10 text-center p-4">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-3xl font-bold text-primary">D</span>
                  </div>
                  <p className="text-primary font-medium">Depois</p>
                  <p className="text-sm text-muted-foreground">Foto do estofado depois da lavagem</p>
                </div>
              </div>
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                DEPOIS
              </div>
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Envie fotos do seu estofado pelo WhatsApp para orçamento personalizado.
          </p>
        </div>
      </div>
    </section>
  )
}
