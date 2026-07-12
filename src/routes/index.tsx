import { createFileRoute } from "@tanstack/react-router";
import spaHero from "@/assets/spa-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Buddha Spa The Senses Guarulhos" },
      { name: "description", content: "Refúgio urbano de bem-estar em Guarulhos. Massagens, day spa e estética com avaliação 5.0 no Google." },
    ],
  }),
  component: Index,
});

function Star() {
  return <span className="text-spa-gold">★</span>;
}

function Index() {
  return (
    <div className="min-h-screen bg-spa-cream font-sans text-spa-dark">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="text-2xl font-serif tracking-widest uppercase">Buddha Spa</div>
        <div className="hidden md:flex gap-8 text-[10px] uppercase tracking-[0.2em] font-medium">
          <a href="#experiencias" className="hover:text-spa-clay transition-colors">Experiências</a>
          <a href="#unidade" className="hover:text-spa-clay transition-colors">Unidade Guarulhos</a>
          <a href="#avaliacoes" className="hover:text-spa-clay transition-colors">Avaliações</a>
        </div>
        <a
          href="https://wa.me/5511997179092"
          className="bg-spa-clay text-primary-foreground px-6 py-3 text-[10px] uppercase tracking-widest hover:bg-spa-dark transition-colors font-medium"
        >
          Agendar Agora
        </a>
      </nav>

      {/* Hero Section */}
      <header className="relative px-8 pt-12 pb-24 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 z-10">
          <div className="flex items-center gap-2 mb-6">
            <div className="flex">
              <Star />
              <Star />
              <Star />
              <Star />
              <Star />
            </div>
            <span className="text-[10px] uppercase tracking-widest font-semibold">5.0 (425 Avaliações)</span>
          </div>
          <h1 className="font-serif text-6xl md:text-7xl leading-[1.1] mb-8">
            O despertar dos <span className="italic text-spa-clay">sentidos</span> em Guarulhos
          </h1>
          <p className="text-lg font-light leading-relaxed mb-10 text-spa-dark/70">
            Localizado no coração da Vila Galvão, o Buddha Spa The Senses é o seu refúgio urbano para equilíbrio, relaxamento e bem-estar profundo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-spa-clay font-bold mb-1">Endereço</span>
              <span className="text-sm">R. São Joaquim, 410 - Vila Galvão</span>
            </div>
            <div className="w-px h-10 bg-spa-clay/20 hidden sm:block"></div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-spa-clay font-bold mb-1">Status</span>
              <span className="text-sm italic">Funcionamos de segunda a sexta, das 08h às 21h, e aos sábados, das 09h às 19h. Aos domingos, estamos fechados."</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 relative">
          <img
            src={spaHero}
            alt="Ambiente sereno do Buddha Spa com luz quente, pedras e velas"
            width={1200}
            height={1504}
            className="w-full aspect-[4/5] object-cover rounded-sm shadow-2xl shadow-spa-clay/10"
          />
          <div className="absolute -bottom-8 -left-8 bg-card p-8 shadow-xl hidden md:block">
            <p className="font-serif italic text-2xl text-spa-clay mb-2">&quot;Uma experiência única...&quot;</p>
            <p className="text-[10px] uppercase tracking-widest">Clarice M., Cliente VIP</p>
          </div>
        </div>
      </header>

      {/* Feature Grid */}
      <section id="experiencias" className="bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-px bg-spa-clay mb-6"></div>
              <h3 className="font-serif text-2xl mb-4 text-spa-clay uppercase tracking-wider">Massagens</h3>
              <p className="text-sm leading-relaxed text-spa-dark/60">Técnicas milenares para alívio de tensão e reconexão com seu eu interior.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-px bg-spa-clay mb-6"></div>
              <h3 className="font-serif text-2xl mb-4 text-spa-clay uppercase tracking-wider">Day Spa</h3>
              <p className="text-sm leading-relaxed text-spa-dark/60">Jornadas completas de imersão sensorial para corpo, mente e alma.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-px bg-spa-clay mb-6"></div>
              <h3 className="font-serif text-2xl mb-4 text-spa-clay uppercase tracking-wider">Estética</h3>
              <p className="text-sm leading-relaxed text-spa-dark/60">Protocolos exclusivos que realçam sua beleza natural com suavidade.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="avaliacoes" className="py-24 px-8 bg-spa-cream">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl text-center mb-16">Vozes de Bem-Estar</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card p-10 border border-spa-clay/10">
              <div className="text-spa-gold mb-6">★★★★★</div>
              <p className="text-sm italic leading-loose mb-6">&quot;As meninas são umas graças, ambiente ótimo e massagem deliciosa!!&quot;</p>
              <p className="text-[10px] uppercase tracking-widest font-bold">Marina S.</p>
            </div>
            <div className="bg-card p-10 border border-spa-clay/10">
              <div className="text-spa-gold mb-6">★★★★★</div>
              <p className="text-sm italic leading-loose mb-6">&quot;Uma experiência única, desde a recepção, sala de espera até ao atendimento!&quot;</p>
              <p className="text-[10px] uppercase tracking-widest font-bold">Ricardo A.</p>
            </div>
            <div className="bg-card p-10 border border-spa-clay/10">
              <div className="text-spa-gold mb-6">★★★★★</div>
              <p className="text-sm italic leading-loose mb-6">&quot;Ótima opção como presente de casamento que foi o meu caso. Recomendo muito.&quot;</p>
              <p className="text-[10px] uppercase tracking-widest font-bold">Juliana P.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="unidade" className="py-32 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-5xl mb-8">Reserve seu momento</h2>
          <p className="mb-12 text-spa-dark/70">WhatsApp: (11) 99717-9092 • Guarulhos, SP</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a
              href="https://www.google.com/maps/search/?api=1&query=R.+São+Joaquim,+410+-+Vila+Galvão,+Guarulhos+-+SP,+07064-190"
              target="_blank"
              rel="noreferrer"
              className="border border-spa-clay px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-spa-clay hover:text-primary-foreground transition-all"
            >
              Como Chegar
            </a>
            <a
              href="https://wa.me/5511997179092"
              className="bg-spa-clay text-primary-foreground px-10 py-4 text-[11px] uppercase tracking-[0.2em] shadow-lg shadow-spa-clay/20 hover:scale-105 transition-all"
            >
              Enviar Mensagem
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-spa-dark text-spa-cream/40 py-12 px-8 text-center">
        <p className="text-[10px] uppercase tracking-[0.3em]">© Buddha Spa The Senses Guarulhos • Vila Galvão</p>
      </footer>
    </div>
  );
}
