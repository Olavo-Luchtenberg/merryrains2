'use client';

import { useEffect, useRef, useState } from 'react';

export default function MerryRains() {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const sectionsRef = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('data-section');
          if (id) {
            setVisibleSections((prev) => {
              const next = new Set(prev);
              if (entry.isIntersecting) {
                next.add(id);
              }
              return next;
            });
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
    );

    Object.values(sectionsRef.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const isVisible = (id: string) => visibleSections.has(id);

  return (
    <div className="bg-black text-white antialiased">
      {/* NAVIGATION - Apple Style */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-[980px] mx-auto px-6 h-12 flex items-center justify-between">
          <span className="text-sm font-semibold tracking-tight">Merry Rains</span>
          <div className="flex items-center gap-6">
            <a href="#sobre" className="text-xs text-neutral-400 hover:text-white transition-colors">Visao Geral</a>
            <a href="#autora" className="text-xs text-neutral-400 hover:text-white transition-colors">A Autora</a>
            <a href="#comprar" className="text-xs text-neutral-400 hover:text-white transition-colors">Comprar</a>
            <a 
              href="#comprar" 
              className="text-xs bg-[#0071e3] hover:bg-[#0077ed] text-white px-4 py-1.5 rounded-full transition-colors"
            >
              Comprar
            </a>
          </div>
        </div>
      </nav>

      {/* HERO - Apple Marquee Style */}
      <section 
        ref={(el) => { sectionsRef.current['hero'] = el; }}
        data-section="hero"
        className="relative min-h-screen flex flex-col items-center justify-center pt-12 overflow-hidden"
      >
        <div className="text-center px-6 max-w-[980px] mx-auto">
          {/* Eyebrow */}
          <p 
            className={`text-[#f5a623] text-lg font-semibold mb-4 transition-all duration-700 ${
              isVisible('hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Novo
          </p>
          
          {/* Main Headline */}
          <h1 
            className={`text-[56px] md:text-[80px] font-semibold leading-[1.05] tracking-tight mb-4 transition-all duration-700 delay-100 ${
              isVisible('hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Merry Rains
          </h1>
          
          {/* Subheadline */}
          <h2 
            className={`text-[28px] md:text-[40px] font-semibold leading-[1.1] text-neutral-400 mb-6 transition-all duration-700 delay-200 ${
              isVisible('hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            A prosa poetica que<br />toca a alma.
          </h2>

          {/* Price */}
          <p 
            className={`text-lg text-neutral-400 mb-8 transition-all duration-700 delay-300 ${
              isVisible('hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            A partir de <span className="text-white">R$49,90</span>
          </p>

          {/* CTA Buttons */}
          <div 
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-700 delay-400 ${
              isVisible('hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <a 
              href="#comprar" 
              className="bg-[#0071e3] hover:bg-[#0077ed] text-white text-lg px-8 py-3 rounded-full transition-colors font-medium"
            >
              Comprar
            </a>
            <a 
              href="#sobre" 
              className="text-[#2997ff] hover:underline text-lg font-medium"
            >
              Saiba mais &gt;
            </a>
          </div>
        </div>

        {/* Book Cover - Hero Image */}
        <div 
          className={`mt-16 relative transition-all duration-1000 delay-500 ${
            isVisible('hero') ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
          }`}
        >
          <div className="relative w-[280px] h-[400px] md:w-[320px] md:h-[460px]">
            {/* Book Shadow */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#f5a623]/20 to-transparent blur-3xl scale-150 -z-10" />
            
            {/* Book */}
            <div className="relative w-full h-full bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-lg shadow-2xl border border-white/10 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#f5a623]/10 via-transparent to-[#f5a623]/5" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                <div className="text-[80px] font-bold text-[#f5a623]/80 mb-2">M</div>
                <div className="text-3xl font-semibold text-white text-center leading-tight">
                  Merry<br />Rains
                </div>
                <div className="mt-6 text-sm text-neutral-500 text-center">
                  Uma historia de esperanca
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE SECTION 1 - Cancelamento de Ruido Style */}
      <section 
        id="sobre"
        ref={(el) => { sectionsRef.current['feature1'] = el; }}
        data-section="feature1"
        className="min-h-screen flex flex-col items-center justify-center py-32 px-6 bg-black"
      >
        <div className="max-w-[980px] mx-auto text-center">
          <h2 
            className={`text-[48px] md:text-[64px] font-semibold leading-[1.05] tracking-tight mb-6 transition-all duration-700 ${
              isVisible('feature1') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Uma prosa que<br />
            <span className="text-neutral-400">silencia o ruido do mundo.</span>
          </h2>
          
          <p 
            className={`text-xl md:text-2xl text-neutral-400 max-w-[680px] mx-auto leading-relaxed transition-all duration-700 delay-200 ${
              isVisible('feature1') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Merry Rains e mais do que um livro — e uma jornada emocional atraves dos momentos que nos definem. Com narrativa envolvente, a autora nos convida a explorar as complexidades do coracao humano.
          </p>
        </div>
      </section>

      {/* FEATURE SECTION 2 - Quote Highlight */}
      <section 
        ref={(el) => { sectionsRef.current['quote'] = el; }}
        data-section="quote"
        className="min-h-screen flex flex-col items-center justify-center py-32 px-6 bg-[#0a0a0a]"
      >
        <div className="max-w-[800px] mx-auto text-center">
          <p 
            className={`text-[32px] md:text-[48px] font-semibold leading-[1.2] tracking-tight text-white/90 transition-all duration-700 ${
              isVisible('quote') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            &ldquo;As chuvas nos caem quando menos esperamos, mas sao elas que fazem nossas raizes crescerem mais profundas.&rdquo;
          </p>
          
          <p 
            className={`mt-8 text-lg text-neutral-500 transition-all duration-700 delay-200 ${
              isVisible('quote') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            — Trecho de Merry Rains
          </p>
        </div>
      </section>

      {/* FEATURE SECTION 3 - Two Column */}
      <section 
        ref={(el) => { sectionsRef.current['feature2'] = el; }}
        data-section="feature2"
        className="py-32 px-6 bg-black"
      >
        <div className="max-w-[980px] mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left - Text */}
            <div 
              className={`transition-all duration-700 ${
                isVisible('feature2') ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <h3 className="text-[40px] md:text-[48px] font-semibold leading-[1.1] tracking-tight mb-6">
                Ate duas vezes<br />
                <span className="text-neutral-400">mais emocionante.</span>
              </h3>
              <p className="text-lg text-neutral-400 leading-relaxed">
                A cada pagina, voce descobrira novas perspectivas sobre amor, perda, esperanca e renovacao. Um epico minimalista para o leitor contemplativo.
              </p>
            </div>

            {/* Right - Visual */}
            <div 
              className={`relative h-[400px] transition-all duration-700 delay-200 ${
                isVisible('feature2') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-3xl border border-white/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-[100px] mb-4 opacity-50">☔</div>
                  <p className="text-neutral-500 text-sm">Ilustracao do livro</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AUTHOR SECTION */}
      <section 
        id="autora"
        ref={(el) => { sectionsRef.current['author'] = el; }}
        data-section="author"
        className="py-32 px-6 bg-[#0a0a0a]"
      >
        <div className="max-w-[980px] mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left - Photo */}
            <div 
              className={`relative h-[400px] order-2 md:order-1 transition-all duration-700 ${
                isVisible('author') ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-3xl border border-white/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-neutral-700 to-neutral-800 rounded-full mx-auto mb-4" />
                  <p className="text-neutral-500 text-sm">Foto da autora</p>
                </div>
              </div>
            </div>

            {/* Right - Bio */}
            <div 
              className={`order-1 md:order-2 transition-all duration-700 delay-200 ${
                isVisible('author') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
            >
              <p className="text-[#f5a623] text-sm font-semibold uppercase tracking-wider mb-4">A Autora</p>
              <h3 className="text-[40px] md:text-[48px] font-semibold leading-[1.1] tracking-tight mb-6">
                Uma voz poetica<br />
                <span className="text-neutral-400">para nossa geracao.</span>
              </h3>
              <p className="text-lg text-neutral-400 leading-relaxed mb-6">
                A autora por tras de Merry Rains e uma escritora contemplativa que dedica sua carreira a explorar a profundidade das emocoes humanas atraves da prosa poetica.
              </p>
              <p className="text-lg text-neutral-500 leading-relaxed">
                Seu trabalho foi premiado internacionalmente e tocou milhoes de coracoes em todo o mundo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION - Apple Card Grid Style */}
      <section 
        ref={(el) => { sectionsRef.current['reviews'] = el; }}
        data-section="reviews"
        className="py-32 px-6 bg-black"
      >
        <div className="max-w-[980px] mx-auto">
          <h3 
            className={`text-[40px] md:text-[48px] font-semibold leading-[1.1] tracking-tight text-center mb-16 transition-all duration-700 ${
              isVisible('reviews') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            O que dizem sobre<br />
            <span className="text-neutral-400">Merry Rains.</span>
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "Uma obra-prima poetica que toca o coracao.",
                source: "Revista Nacional",
              },
              {
                quote: "Cada pagina e uma revelacao emocional.",
                source: "Goodreads",
              },
              {
                quote: "Redefinira sua compreensao da prosa contemporanea.",
                source: "Universidade de Sao Paulo",
              },
            ].map((review, i) => (
              <div
                key={i}
                className={`bg-[#1d1d1f] rounded-2xl p-8 transition-all duration-700 ${
                  isVisible('reviews') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + i * 100}ms` }}
              >
                <p className="text-xl font-medium text-white mb-6 leading-snug">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <p className="text-sm text-neutral-500">{review.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUY SECTION - Apple CTA Style */}
      <section 
        id="comprar"
        ref={(el) => { sectionsRef.current['buy'] = el; }}
        data-section="buy"
        className="py-32 px-6 bg-[#0a0a0a]"
      >
        <div className="max-w-[980px] mx-auto text-center">
          <h3 
            className={`text-[48px] md:text-[64px] font-semibold leading-[1.05] tracking-tight mb-6 transition-all duration-700 ${
              isVisible('buy') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Adquira seu exemplar.
          </h3>
          
          <p 
            className={`text-xl text-neutral-400 mb-4 transition-all duration-700 delay-100 ${
              isVisible('buy') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            A partir de <span className="text-white">R$49,90</span>
          </p>

          <div 
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center mt-8 transition-all duration-700 delay-200 ${
              isVisible('buy') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <a 
              href="#" 
              className="bg-[#0071e3] hover:bg-[#0077ed] text-white text-lg px-8 py-3 rounded-full transition-colors font-medium"
            >
              Comprar
            </a>
            <a 
              href="#" 
              className="text-[#2997ff] hover:underline text-lg font-medium"
            >
              Ver formatos disponiveis &gt;
            </a>
          </div>

          {/* Store Icons */}
          <div 
            className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-700 delay-300 ${
              isVisible('buy') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {[
              { name: 'Amazon', icon: '📚' },
              { name: 'Skoob', icon: '📖' },
              { name: 'Saraiva', icon: '🏬' },
              { name: 'Kindle', icon: '📱' },
            ].map((store, i) => (
              <a
                key={i}
                href="#"
                className="bg-[#1d1d1f] hover:bg-[#2d2d2f] rounded-2xl p-6 transition-colors group"
              >
                <div className="text-3xl mb-3 grayscale group-hover:grayscale-0 transition-all">{store.icon}</div>
                <p className="text-sm text-neutral-400 group-hover:text-white transition-colors">{store.name}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER - Apple Style */}
      <footer className="py-12 px-6 bg-black border-t border-white/10">
        <div className="max-w-[980px] mx-auto">
          {/* Footer Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-8 border-b border-white/10">
            <div>
              <h4 className="text-xs text-neutral-400 font-semibold mb-4">Explorar</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Visao Geral</a></li>
                <li><a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Trechos</a></li>
                <li><a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Especificacoes</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs text-neutral-400 font-semibold mb-4">Comprar</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Amazon</a></li>
                <li><a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Skoob</a></li>
                <li><a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Kindle</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs text-neutral-400 font-semibold mb-4">Sobre</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">A Autora</a></li>
                <li><a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Contato</a></li>
                <li><a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Imprensa</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs text-neutral-400 font-semibold mb-4">Redes Sociais</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">TikTok</a></li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-neutral-500">
              Copyright © 2024 Merry Rains. Todos os direitos reservados.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Privacidade</a>
              <a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Termos de Uso</a>
              <a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Mapa do Site</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
