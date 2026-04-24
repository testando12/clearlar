"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, Clock, MapPin, Phone } from "lucide-react"

export function ContactSection() {
  const whatsappNumber = "5513976033731"
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de fazer um orçamento para lavagem de estofado na Baixada Santista. Vou enviar fotos e meu bairro.")
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  return (
    <section id="contato" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="border-0 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground overflow-hidden relative">
            <CardContent className="p-8 md:p-12 relative z-10">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Solicite seu orçamento
                </h2>
                <p className="text-primary-foreground/90 max-w-lg mx-auto text-pretty">
                  Envie fotos do estofado, informe seu bairro na Baixada Santista e receba um orçamento rápido, sem compromisso.
                </p>
              </div>

              <div className="flex justify-center mb-10">
                <Button
                  size="lg"
                  className="gap-3 px-10 py-7 text-lg bg-white text-primary hover:bg-white/90 shadow-xl hover:shadow-2xl transition-all"
                  asChild
                >
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-6 h-6" />
                    Chamar no WhatsApp
                  </a>
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                  <Clock className="w-5 h-5 shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Horário</p>
                    <p className="text-xs text-primary-foreground/80">Seg a Sáb, 8h às 18h</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                  <MapPin className="w-5 h-5 shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Atendimento</p>
                    <p className="text-xs text-primary-foreground/80">Baixada Santista</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                  <Phone className="w-5 h-5 shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Telefone</p>
                    <p className="text-xs text-primary-foreground/80">(13) 97603-3731</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
