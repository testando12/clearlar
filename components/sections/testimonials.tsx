"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Maria Silva",
    location: "Praia Grande",
    text: "Meu sofá estava com manchas que eu achava que nunca sairiam. Ficou impecável! Super recomendo.",
    rating: 5
  },
  {
    name: "João Santos",
    location: "Santos",
    text: "Atendimento rápido e profissional. Agendei pelo WhatsApp e o serviço ficou excelente.",
    rating: 5
  },
  {
    name: "Ana Costa",
    location: "São Vicente",
    text: "Fiz o combo sofá + colchão e valeu muito a pena. Minha família toda percebeu a diferença!",
    rating: 5
  },
  {
    name: "Carlos Oliveira",
    location: "Guarujá",
    text: "Excelente custo-benefício. O sofá ficou com cheiro de novo e as manchas melhoraram muito.",
    rating: 5
  },
]

export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            O que os clientes percebem
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-pretty">
            Depoimentos ajudam a mostrar confiança para quem está chamando pela primeira vez.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-border/50 hover:shadow-md transition-shadow"
            >
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-primary/30 mb-4" />

                <p className="text-foreground mb-6 leading-relaxed">
                  {`"${testimonial.text}"`}
                </p>

                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
