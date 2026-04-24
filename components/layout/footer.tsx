export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-8 bg-muted/50 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 text-foreground flex items-center justify-center">
              <img
                src="/cleanlar-logo.svg"
                alt="CleanLar CLE"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-semibold text-foreground">
              <span className="text-primary">Clean</span>Lar Estofados
            </span>
            <span className="text-[10px] font-bold tracking-wider text-muted-foreground border border-border rounded px-1.5 py-0.5">
              CLE
            </span>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground text-center">
            {currentYear} CleanLar Estofados. Todos os direitos reservados.
          </p>

          {/* Social/Contact */}
          <p className="text-sm text-muted-foreground">
            Lavagem de estofados na Baixada Santista
          </p>
        </div>
      </div>
    </footer>
  )
}
