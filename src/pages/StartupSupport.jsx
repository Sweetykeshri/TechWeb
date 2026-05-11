import React from 'react';
import { ArrowRight, Calendar, Lightbulb, ClipboardList, Laptop, Rocket, LineChart, Target, Users, Cpu, BadgeCheck, ShieldCheck, Handshake } from 'lucide-react';

const StartupSupportPage = () => {
  const supportCards = [
    {
      title: 'IDEA\nVALIDATION',
      description:
        'We help you validate your idea, analyze the market and find the right product direction.',
      icon: <Lightbulb size={28} />
    },
    {
      title: 'MVP\nSTRATEGY',
      description:
        'We create the right MVP strategy to test your idea and attract early users & investors.',
      icon: <ClipboardList size={28} />
    },
    {
      title: 'PRODUCT\nDEVELOPMENT',
      description:
        'From design to development, we build scalable and high-performance products.',
      icon: <Laptop size={28} />
    },
    {
      title: 'LAUNCH\nSUPPORT',
      description:
        'We assist in product launch, marketing tech setup and go-to-market strategy.',
      icon: <Rocket size={28} />
    },
    {
      title: 'GROWTH &\nSCALING',
      description:
        'We help you scale your product, optimize performance and drive long-term growth.',
      icon: <LineChart size={28} />
    }
  ];

  return (
    <div className="bg-black min-h-screen">
      <section className="relative min-h-screen pt-32 pb-16 px-8 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_last,_#d4ff00_0.8px,_transparent_0.8px)] bg-[size:40px_40px]"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="flex items-center gap-2 mb-10">
            <span className="text-[#d4ff00] text-xs font-bold uppercase tracking-[0.2em]">STARTUP SUPPORT</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-black text-white leading-[1.05] uppercase tracking-tight mb-8">
                WE HELP STARTUPS
                <br />
                BUILD. LAUNCH.
                <br />
                <span className="text-[#d4ff00]">AND SCALE.</span>
              </h1>
              <p className="text-gray-400 text-lg md:text-xl max-w-xl mb-10">
                From idea validation to product launch and growth - we are your technology partner
                in every step.
              </p>

              <div className="flex flex-wrap gap-4">
                <button className="bg-[#d4ff00] text-black px-6 py-4 rounded-xl font-black uppercase tracking-widest flex items-center gap-3 hover:bg-white transition-all">
                  START YOUR STARTUP <ArrowRight size={18} />
                </button>
                <button className="border border-[#d4ff00]/50 text-[#d4ff00] px-6 py-4 rounded-xl font-black uppercase tracking-widest flex items-center gap-3 hover:bg-[#d4ff00]/10 transition-all">
                  <Calendar size={18} /> BOOK FREE CONSULTATION
                </button>
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-24 bg-[#d4ff00]/20 blur-[90px] rounded-full"></div>
              <img
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600&auto=format&fit=crop"
                alt="Startup Launch"
                className="w-full max-w-[560px] rounded-2xl border border-white/10 shadow-2xl brightness-75"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 pt-0 bg-black px-8 -mt-32">
        <div className="container mx-auto">
          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="h-[1px] w-12 bg-[#d4ff00]/30"></div>
            <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-widest text-center">
              HOW WE <span className="text-[#d4ff00]">SUPPORT STARTUPS</span>
            </h2>
            <div className="h-[1px] w-12 bg-[#d4ff00]/30"></div>
          </div>
          <p className="text-center text-gray-500 text-sm mb-12">
            Everything a startup needs to build, launch and grow successfully.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {supportCards.map((card, idx) => (
              <div key={idx} className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 text-center hover:border-[#d4ff00]/30 transition-all group">
                <div className="mx-auto mb-4 w-14 h-14 rounded-2xl border border-white/10 flex items-center justify-center text-[#d4ff00] bg-white/[0.02] group-hover:bg-[#d4ff00]/10 transition-colors">
                  {card.icon}
                </div>
                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-3 whitespace-pre-line">
                  {card.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 pt-0 bg-black px-8">
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-sm font-black uppercase tracking-[0.3em] text-white/80">
              FROM IDEA TO SCALE - WE'VE GOT YOU COVERED
            </h3>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-5 gap-6 text-center">
            <div className="hidden md:block absolute top-6 left-10 right-10 h-[1px] bg-white/10"></div>
            {[
              { num: '01', title: 'DISCOVER', desc: 'We understand your idea, vision & goals.', icon: <Lightbulb size={20} /> },
              { num: '02', title: 'PLAN', desc: 'We create a strategy and roadmap.', icon: <Target size={20} /> },
              { num: '03', title: 'BUILD', desc: 'We design, develop & test your product.', icon: <Laptop size={20} /> },
              { num: '04', title: 'LAUNCH', desc: 'We launch your product successfully.', icon: <Rocket size={20} /> },
              { num: '05', title: 'SCALE', desc: 'We help you grow, optimize & scale.', icon: <LineChart size={20} /> }
            ].map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full border border-[#d4ff00]/60 text-[#d4ff00] flex items-center justify-center bg-black">
                  {step.icon}
                </div>
                <div className="text-[#d4ff00] text-xs font-black tracking-widest">{step.num}</div>
                <div className="text-white text-xs font-black uppercase tracking-wider">{step.title}</div>
                <p className="text-gray-500 text-[11px] leading-relaxed max-w-[160px]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#0a0a0a] border border-white/10 rounded-2xl p-8">
            <h3 className="text-center text-sm font-black uppercase tracking-[0.3em] text-white mb-8">
              WHY CHOOSE <span className="text-[#d4ff00]">KREED TECH?</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                { title: 'Startup Focused', desc: 'We understand startups better.', icon: <Users size={20} /> },
                { title: 'Tech Expertise', desc: 'Modern tech stack for future-ready products.', icon: <Cpu size={20} /> },
                { title: 'Cost Effective', desc: 'High quality solutions within your budget.', icon: <BadgeCheck size={20} /> },
                { title: 'Transparent Process', desc: 'Clear communication and agile approach.', icon: <ShieldCheck size={20} /> },
                { title: 'Long-term Partner', desc: 'We grow when you grow.', icon: <Handshake size={20} /> }
              ].map((item, idx) => (
                <div key={idx} className="text-center px-2">
                  <div className="mx-auto mb-3 w-10 h-10 rounded-full border border-[#d4ff00]/40 text-[#d4ff00] flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div className="text-white text-xs font-black uppercase tracking-wider mb-2">{item.title}</div>
                  <p className="text-gray-500 text-[11px] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StartupSupportPage;
