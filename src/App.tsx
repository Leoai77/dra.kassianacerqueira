/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Smile, 
  Sparkles, 
  Scissors, 
  Stethoscope, 
  ShieldCheck, 
  Instagram, 
  MapPin, 
  Clock, 
  MessageCircle,
  ChevronRight,
  CheckCircle2,
  Phone
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

const WHATSAPP_LINK = "https://wa.me/5500000000000"; // Placeholder, user can update

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="font-serif text-xl md:text-2xl font-semibold tracking-tight text-primary-dark">Dra. Kassiana Cerqueira</span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-medium">Cirurgiã Dentista • CRO 6616</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-wider text-stone-600">
          <a href="#sobre" className="hover:text-primary transition-colors">Sobre</a>
          <a href="#servicos" className="hover:text-primary transition-colors">Especialidades</a>
          <a href="#contato" className="hover:text-primary transition-colors">Contato</a>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-white px-6 py-2.5 rounded-full hover:bg-primary-dark transition-all shadow-md hover:shadow-lg"
          >
            Agendar Consulta
          </a>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-neutral-light">
    <div className="absolute inset-0 bg-pattern" />
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex flex-wrap gap-3 mb-6">
          {["CRO 6616", "Atendimento humanizado", "Resultados naturais"].map((badge, i) => (
            <span key={i} className="text-[10px] uppercase tracking-widest bg-white border border-primary/20 text-primary-dark px-3 py-1 rounded-full shadow-sm">
              {badge}
            </span>
          ))}
        </div>
        <h1 className="text-5xl md:text-7xl font-serif text-stone-900 leading-[1.1] mb-6">
          Seu sorriso mais <span className="italic text-primary">bonito</span> começa aqui
        </h1>
        <p className="text-lg text-stone-600 mb-10 max-w-lg leading-relaxed">
          Ortodontia, Estética Facial e Procedimentos Odontológicos com excelência e sofisticação.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <motion.a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-primary-dark transition-all shadow-xl hover:-translate-y-1"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          >
            Agende sua avaliação
            <ChevronRight size={20} />
          </motion.a>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative"
      >
        <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-[12px] border-white relative group">
          <img 
            src="https://iili.io/B2IjYsn.png" 
            alt="Dra. Kassiana Cerqueira" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl max-w-[200px] hidden lg:block">
          <p className="text-sm font-serif italic text-stone-800">"A odontologia moderna une saúde e harmonia facial."</p>
        </div>
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section id="sobre" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8">Sobre a Dra. Kassiana Cerqueira</h2>
          <p className="text-lg text-stone-600 mb-8 leading-relaxed">
            Cirurgiã-Dentista com atuação em ortodontia e estética facial, oferecendo tratamentos modernos, seguros e personalizados. Foco em devolver autoestima, saúde e harmonia ao sorriso.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Atendimento personalizado",
              "Ambiente confortável",
              "Tecnologia atual",
              "Foco em estética e naturalidade"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="text-primary" size={20} />
                <span className="text-stone-700 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="order-1 md:order-2">
          <div className="relative">
            <div className="aspect-square rounded-full overflow-hidden border-4 border-neutral-medium p-4">
              <img 
                src="https://iili.io/B2To4wP.png" 
                alt="Dra. Kassiana Cerqueira" 
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute top-0 right-0 bg-primary-dark text-white w-24 h-24 rounded-full flex items-center justify-center text-center p-2 shadow-lg">
              <span className="text-[10px] font-bold uppercase leading-tight">Excelência Clínica</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    { name: "Aparelho Ortodôntico", desc: "Correção e alinhamento dos dentes com técnicas modernas.", icon: <Smile className="w-8 h-8" /> },
    { name: "Estética Facial", desc: "Harmonização facial para equilíbrio e rejuvenescimento.", icon: <Sparkles className="w-8 h-8" /> },
    { name: "Cirurgia", desc: "Procedimentos cirúrgicos odontológicos com segurança.", icon: <Scissors className="w-8 h-8" /> },
    { name: "Restauração", desc: "Recuperação estética e funcional dos dentes.", icon: <Stethoscope className="w-8 h-8" /> },
    { name: "Prótese", desc: "Reposição de dentes com soluções personalizadas.", icon: <ShieldCheck className="w-8 h-8" /> },
    { name: "Canal", desc: "Tratamento de canal com conforto e precisão.", icon: <MessageCircle className="w-8 h-8" /> },
  ];

  return (
    <section id="servicos" className="py-24 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4">Especialidades</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 hover:shadow-xl transition-all group"
            >
              <div className="w-16 h-16 bg-neutral-light rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                {s.icon}
              </div>
              <h3 className="text-xl font-serif text-stone-900 mb-3">{s.name}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Authority = () => (
  <section className="py-20 bg-stone-900 text-white overflow-hidden relative">
    <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 blur-3xl rounded-full translate-x-1/2" />
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-serif mb-8">Confiança e Profissionalismo</h2>
          <div className="space-y-6">
            {[
              "Registro profissional ativo (CRO 6616)",
              "Atendimento ético e qualificado",
              "Procedimentos seguros",
              "Foco na satisfação do paciente"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-stone-300 text-lg">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10">
          <div className="text-center">
            <div className="text-5xl font-serif text-primary mb-2">CRO 6616</div>
            <p className="text-stone-400 uppercase tracking-widest text-xs">Registro Profissional Ativo</p>
            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="italic text-stone-300">"Compromisso com a ética e a excelência em cada procedimento realizado."</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const VisualProof = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4">Resultados que Falam por Si</h2>
        <p className="text-stone-500">Veja na prática como nossos tratamentos transformam sorrisos.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          "https://iili.io/B2TknkJ.png",
          "https://iili.io/B2TkBdg.png",
          "https://iili.io/B2Tkomv.png",
          "https://iili.io/B2TkC7a.png",
          "https://iili.io/B2Tk5rX.png",
          "https://iili.io/B2TkY2n.png"
        ].map((url, i) => (
          <div key={i} className="group relative aspect-square overflow-hidden rounded-2xl shadow-md">
            <img 
              src={url} 
              alt={`Resultado ${i + 1}`} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-sm font-medium uppercase tracking-widest">Ver Detalhes</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FinalCTA = () => (
  <section className="py-24 bg-neutral-medium relative overflow-hidden">
    <div className="absolute inset-0 bg-pattern" />
    <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
      <h2 className="text-4xl md:text-6xl font-serif text-stone-900 mb-6">Agende sua consulta agora</h2>
      <p className="text-xl text-stone-600 mb-10">Transforme seu sorriso com quem entende de estética e saúde.</p>
      <motion.a 
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 bg-primary-dark text-white px-10 py-5 rounded-full text-xl font-medium hover:bg-stone-900 transition-all shadow-2xl hover:-translate-y-1"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ 
          duration: 2, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      >
        <Phone size={24} />
        Falar no WhatsApp
      </motion.a>
      <p className="mt-6 text-primary-dark font-medium uppercase tracking-widest text-xs animate-pulse">
        Vagas limitadas por semana
      </p>
    </div>
  </section>
);

const Contact = () => (
  <footer id="contato" className="py-20 bg-stone-50 border-t border-stone-200">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="mb-6">
            <span className="font-serif text-2xl font-semibold text-primary-dark">Dra. Kassiana Cerqueira</span>
            <p className="text-stone-500 mt-2">Cirurgiã Dentista • CRO 6616</p>
          </div>
          <p className="text-stone-500 max-w-sm mb-8">
            Especialista em devolver a harmonia e a saúde do seu sorriso com tratamentos personalizados e tecnologia de ponta.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-primary hover:text-white hover:border-primary transition-all">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-primary hover:text-white hover:border-primary transition-all">
              <MessageCircle size={20} />
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-serif text-lg text-stone-900 mb-6">Contato</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-stone-600">
              <Phone size={18} className="text-primary mt-1 shrink-0" />
              <span>(00) 00000-0000</span>
            </li>
            <li className="flex items-start gap-3 text-stone-600">
              <MapPin size={18} className="text-primary mt-1 shrink-0" />
              <span>Localização do consultório, Cidade - UF</span>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-lg text-stone-900 mb-6">Horários</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-stone-600">
              <Clock size={18} className="text-primary mt-1 shrink-0" />
              <div>
                <p className="font-medium">Segunda a Sexta</p>
                <p className="text-sm">08:00 - 18:00</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-20 pt-8 border-t border-stone-200 text-center text-stone-400 text-sm">
        © {new Date().getFullYear()} Dra. Kassiana Cerqueira. Todos os direitos reservados.
      </div>
    </div>
  </footer>
);

const FloatingWA = () => (
  <motion.a 
    href={WHATSAPP_LINK}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
    aria-label="WhatsApp"
    animate={{ scale: [1, 1.1, 1] }}
    transition={{ 
      duration: 2, 
      repeat: Infinity, 
      ease: "easeInOut" 
    }}
  >
    <MessageCircle size={32} />
  </motion.a>
);

export default function App() {
  return (
    <div className="antialiased">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Authority />
      <VisualProof />
      <FinalCTA />
      <Contact />
      <FloatingWA />
    </div>
  );
}
