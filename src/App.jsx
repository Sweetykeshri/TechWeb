import React from 'react';
import { Menu, ArrowRight, Rocket, TrendingUp, BarChart3, Zap, Layers, Trophy, Cpu, Mail, Calendar, Sparkles, Shield, ChevronRight, Code, Palette, Settings, Cloud, LineChart, Smartphone, Lock, Phone, MapPin, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';
import StartupSupportPage from './pages/StartupSupport';
import SportsTechPage from './pages/SportsTech';

const TechServicesGrid = () => {
  const services = [
    {
      title: "STARTUP PRODUCT DEVELOPMENT",
      icon: <Code size={32} />,
      points: ["Website & Web Apps", "Mobile Apps (Android / iOS)", "MVP Development", "Startup Tech Consulting"]
    },
    {
      title: "UI / UX DESIGN",
      icon: <Palette size={32} />,
      points: ["Mobile-first UI Design", "Startup Landing Pages", "Sports App UI", "User Experience Research"]
    },
    {
      title: "CUSTOM SOFTWARE SOLUTIONS",
      icon: <Settings size={32} />,
      points: ["CRM & Admin Panels", "Management Dashboards", "Athlete & Academy Systems", "Event & Tournament Platforms"]
    },
    {
      title: "CLOUD & DEVOPS",
      icon: <Cloud size={32} />,
      points: ["Cloud Hosting", "App Deployment", "Security & Scaling", "Performance Optimization"]
    },
    {
      title: "TECH CONSULTING & STRATEGY",
      icon: <Shield size={32} />,
      points: ["Product Strategy", "Technology Consulting", "Roadmap Planning", "Digital Transformation"]
    },
    {
      title: "DATA & ANALYTICS",
      icon: <LineChart size={32} />,
      points: ["Data Analytics Solutions", "Dashboard & Reporting", "Performance Insights", "Business Intelligence"]
    },
    {
      title: "MOBILE SOLUTIONS",
      icon: <Smartphone size={32} />,
      points: ["Native Android / iOS Apps", "Cross Platform Apps", "App Maintenance", "Feature Enhancements"]
    },
    {
      title: "SECURITY & MAINTENANCE",
      icon: <Lock size={32} />,
      points: ["App Security", "Regular Maintenance", "Bug Fixing & Updates", "System Monitoring"]
    }
  ];

  return (
    <section className="pb-24 pt-0 bg-black px-8 -mt-32 relative z-20">
      <div className="container mx-auto">
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-[1px] w-12 bg-[#d4ff00]/30"></div>
          <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-widest text-center">
            OUR <span className="text-[#d4ff00]">TECH SERVICES</span>
          </h2>
          <div className="h-[1px] w-12 bg-[#d4ff00]/30"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, idx) => (
            <div key={idx} className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 hover:border-[#d4ff00]/20 transition-all group flex flex-col md:flex-row gap-8">
              {/* Icon Container */}
              <div className="w-24 h-24 shrink-0 rounded-2xl border border-white/10 flex items-center justify-center bg-white/[0.02] text-[#d4ff00] group-hover:bg-[#d4ff00]/10 transition-colors">
                {service.icon}
              </div>

              {/* Content Container */}
              <div className="flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-white font-black text-lg mb-4 uppercase tracking-wider group-hover:text-[#d4ff00] transition-colors leading-tight">
                    {service.title}
                  </h3>
                  <ul className="space-y-2 mb-8">
                    {service.points.map((point, pIdx) => (
                      <li key={pIdx} className="text-gray-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                        <span className="text-[#d4ff00] text-lg leading-none">•</span> {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <button className="text-[#d4ff00] text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-2 hover:gap-3 transition-all">
                    LEARN MORE <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TechServicesPage = () => {
  return (
    <div className="bg-black min-h-screen">
      <section className="relative min-h-screen pt-32 pb-20 px-8 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_last,_#d4ff00_0.8px,_transparent_0.8px)] bg-[size:40px_40px]"></div>
        </div>

        <div className="container mx-auto relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-12">
            <span className="text-[#d4ff00] text-xs font-bold uppercase tracking-[0.2em]">HOME</span>
            <ChevronRight size={12} className="text-gray-600" />
            <span className="text-white text-xs font-bold uppercase tracking-[0.2em]">TECH SERVICES</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-6xl md:text-[7rem] font-black text-white leading-[0.9] mb-10 uppercase tracking-tighter"
              >
                TECH <br />
                <span className="text-[#d4ff00] italic">SERVICES</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-gray-400 text-xl md:text-2xl leading-relaxed max-w-xl mb-16 font-medium"
              >
                Powerful technology solutions to help startups, sports brands, and organizations build, grow and scale.
              </motion.p>

              {/* Feature Icons Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 border-t border-white/10 pt-12">
                {[
                  { icon: <Sparkles size={20} />, label: "Innovation Driven" },
                  { icon: <TrendingUp size={20} />, label: "High Performance" },
                  { icon: <Layers size={20} />, label: "Scalable Solutions" },
                  { icon: <Shield size={20} />, label: "Secure & Reliable" },
                  { icon: <Cpu size={20} />, label: "Future Ready" }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center lg:items-start gap-4 group">
                    <div className="text-[#d4ff00] group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <span className="text-white text-[9px] uppercase font-black tracking-widest leading-none text-center lg:text-left">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual (Mockup) */}
            <div className="relative">
              {/* Glowing Base Platform */}
              <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[90%] h-32 bg-[#d4ff00]/20 blur-[100px] rounded-full"></div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="relative z-10 flex justify-center lg:justify-end"
              >
                <div className="relative group">
                  {/* Laptop Visual */}
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl rotate-[-4deg] group-hover:rotate-0 transition-transform duration-700">
                    <img
                      src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop"
                      alt="Tech Development"
                      className="w-[450px] md:w-[550px] brightness-75 group-hover:brightness-100 transition-all"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>

                  {/* Smartphone Visual */}
                  <div className="absolute -right-6 -bottom-10 w-32 md:w-44 overflow-hidden rounded-[2.5rem] border-4 border-[#121212] shadow-2xl rotate-[8deg] group-hover:rotate-0 transition-transform duration-700">
                    <img
                      src="https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1974&auto=format&fit=crop"
                      alt="Mobile App"
                      className="w-full h-full object-cover brightness-110"
                    />
                  </div>

                  {/* Circuitry Line Overlay */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 border-r-2 border-t-2 border-[#d4ff00]/20 rounded-tr-3xl pointer-events-none"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

const Navbar = () => {
  const [currentPage, setCurrentPage] = React.useState('HOME');

  return (
    <nav className="fixed top-0 w-full z-50 flex items-center justify-between px-8 py-6 bg-black/50 backdrop-blur-md border-b border-white/5">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('HOME')}>
        <h1 className="text-2xl font-black tracking-tighter italic text-[#d4ff00]">KREED</h1>
      </div>
      <div className="hidden md:flex items-center gap-8 text-[11px] font-black tracking-widest text-gray-400">
        {[ 'HOME', 'TECH SERVICES', 'STARTUP SUPPORT', 'SPORTS TECH', 'PROJECTS', 'ABOUT US', 'CONTACT' ].map((item) => (
          <a
            key={item}
            href="#"
            onClick={(e) => { e.preventDefault(); setCurrentPage(item); }}
            className={`hover:text-white transition-colors relative py-1 ${currentPage === item ? 'text-[#d4ff00]' : ''}`}
          >
            {item}
            {currentPage === item && (
              <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d4ff00]" />
            )}
          </a>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <button className="hidden md:block px-6 py-2 border border-[#d4ff00]/50 text-[#d4ff00] rounded-md text-[10px] font-black hover:bg-[#d4ff00] hover:text-black transition-all tracking-[0.2em]">
          GET STARTED
        </button>
        <Menu className="md:hidden text-white" />
      </div>
    </nav>
  );
};

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black pb-20">
    <div className="absolute inset-0 z-0 opacity-20"
         style={{ backgroundImage: 'radial-gradient(#d4ff00 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>

    <div className="container mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center gap-2 mb-6">
          <div className="w-2 h-2 rounded-full bg-[#d4ff00] shadow-[0_0_8px_rgba(212,255,0,0.8)]"></div>
          <span className="text-[#d4ff00] text-xs font-bold tracking-widest uppercase">Kreed Tech</span>
        </div>

        <h1 className="text-5xl md:text-[5.5rem] font-black text-white leading-[1.1] mb-8 uppercase">
          TECHNOLOGY.<br />
          INNOVATION.<br />
          <span className="text-[#d4ff00] glow-text tracking-tight">IMPACT.</span>
        </h1>

        <p className="text-gray-400 text-lg max-w-sm mb-10 leading-relaxed font-medium">
          We build powerful digital solutions for startups, sports brands, athletes and organizations.
          From idea to execution - we build your future.
        </p>

        <div className="flex flex-wrap gap-4">
          <button className="btn-primary">
            BUILD WITH US <ArrowRight size={20} />
          </button>
          <button className="btn-outline">
            <Rocket size={20} className="text-[#d4ff00]" /> FOR STARTUPS
          </button>
        </div>
      </motion.div>

      <div className="relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10 flex justify-center lg:justify-end"
        >
          <div className="relative">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-[#d4ff00]/10 blur-[120px] rounded-full"></div>

             <div className="absolute -left-20 top-1/2 -translate-y-1/2 text-[15vw] font-black text-white/5 select-none z-0 pointer-events-none">KREED</div>

             <img
               src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=2067&auto=format&fit=crop"
               alt="Sports Athlete"
               className="h-[500px] md:h-[750px] object-cover rounded-[2rem] grayscale brightness-75 border-l-2 border-[#d4ff00]/30 shadow-2xl"
             />

             <motion.div
               initial={{ x: -20, opacity: 0 }}
               animate={{ x: 0, opacity: 1 }}
               transition={{ delay: 0.6 }}
               className="absolute top-40 right-[15%] glass-card w-44 hidden lg:block z-20"
             >
               <div className="flex justify-between items-start mb-2">
                 <span className="text-[9px] uppercase text-gray-400 font-bold tracking-widest">Performance</span>
                 <TrendingUp size={12} className="text-[#d4ff00]" />
               </div>
               <div className="text-4xl font-black text-white">86% <span className="text-xs font-normal text-[#d4ff00]">Ã¢â€ â€˜</span></div>
               <div className="text-[9px] text-gray-500 uppercase mt-1 tracking-wider">Improvement</div>
               <div className="mt-4 h-14 flex items-end gap-[2px]">
                 {[40, 70, 45, 90, 65, 80, 95].map((h, i) => (
                   <div key={i} className="flex-1 bg-[#d4ff00]/20 rounded-t-sm" style={{ height: `${h}%` }}>
                     {i === 6 && <div className="w-full h-full bg-[#d4ff00] rounded-t-sm animate-pulse shadow-[0_0_10px_rgba(212,255,0,0.5)]"></div>}
                   </div>
                 ))}
               </div>
             </motion.div>

             <motion.div
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.8 }}
               className="absolute bottom-24 right-[-5%] glass-card w-60 hidden lg:block z-20"
             >
               <div className="flex items-center gap-2 mb-3">
                 <BarChart3 size={16} className="text-[#d4ff00]" />
                 <span className="text-[10px] uppercase text-gray-400 font-bold tracking-widest">Live Analytics</span>
               </div>
               <div className="text-[10px] text-white/50 font-bold mb-3 tracking-widest uppercase">Real-Time Data</div>
               <div className="flex gap-[3px] items-end h-10">
                 {[30, 50, 20, 40, 60, 30, 80, 40, 50, 30, 60, 40].map((h, i) => (
                   <div key={i} className="flex-1 bg-[#d4ff00] rounded-sm opacity-80" style={{ height: `${h}%` }}></div>
                 ))}
               </div>
             </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const WhatWeDo = () => (
  <section className="py-24 bg-[#050505] border-t border-white/5">
    <div className="container mx-auto px-8">
      <div className="flex flex-col lg:flex-row gap-12 lg:items-center justify-between mb-20">
        <div className="max-w-xl">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-[#d4ff00]"></div>
            <span className="text-[#d4ff00] text-xs font-bold tracking-[0.2em] uppercase">What we do</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-[1.1] uppercase tracking-tight">
            Tech that empowers<br />
            <span className="text-[#d4ff00]">Startups & Sports</span>
          </h2>
        </div>
        <div className="max-w-lg">
          <p className="text-gray-400 text-lg leading-relaxed border-l-2 border-[#d4ff00]/50 pl-8">
            Kreed Tech is the technology and innovation arm of Kreedashala.
            We help startups build products, sports brands go digital, athletes
            and academies adopt technology and founders launch scalable platforms.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: <Zap className="text-[#d4ff00]" />, title: "Innovation Driven" },
          { icon: <Layers className="text-[#d4ff00]" />, title: "Scalable Solutions" },
          { icon: <Trophy className="text-[#d4ff00]" />, title: "Sports Focused" },
          { icon: <Cpu className="text-[#d4ff00]" />, title: "Future Ready" }
        ].map((item, idx) => (
          <motion.div
            whileHover={{ y: -5 }}
            key={idx}
            className="flex flex-col gap-5 p-8 glass-card border-none bg-white/[0.03] hover:bg-white/[0.06] transition-all cursor-pointer group"
          >
            <div className="p-4 bg-white/5 rounded-2xl w-fit group-hover:bg-[#d4ff00]/10 transition-colors">
              {item.icon}
            </div>
            <h3 className="text-white font-bold text-sm uppercase tracking-[0.15em]">{item.title}</h3>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const TechServices = () => {
  const services = [
    {
      title: "STARTUP PRODUCT DEVELOPMENT",
      icon: <Cpu size={24} className="text-[#d4ff00]" />,
      points: ["Website & Web Apps", "Mobile Apps (Android / iOS)", "MVP Development", "Startup Tech Consulting"]
    },
    {
      title: "UI / UX DESIGN",
      icon: <Layers size={24} className="text-[#d4ff00]" />,
      points: ["Mobile-first UI Design", "Startup Landing Pages", "Sports App UI", "User Experience Research"]
    },
    {
      title: "CUSTOM SOFTWARE SOLUTIONS",
      icon: <BarChart3 size={24} className="text-[#d4ff00]" />,
      points: ["CRM & Admin Panels", "Management Dashboards", "Athlete & Academy Systems", "Event & Tournament Platforms"]
    },
    {
      title: "CLOUD & DEVOPS",
      icon: <Zap size={24} className="text-[#d4ff00]" />,
      points: ["Cloud Hosting", "App Deployment", "Security & Scaling", "Performance Optimization"]
    }
  ];

  return (
    <section className="py-24 bg-black px-8">
      <div className="container mx-auto">
        <h2 className="text-2xl font-black text-white mb-12 uppercase tracking-tight">
          OUR <span className="text-[#d4ff00]">TECH SERVICES</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service, idx) => (
            <div key={idx} className="glass-card bg-[#0a0a0a] border-white/5 p-8 rounded-3xl hover:border-[#d4ff00]/30 transition-all group">
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#d4ff00]/10 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-white font-black text-lg leading-tight mb-6 uppercase h-12 flex items-center">
                {service.title}
              </h3>
              <ul className="space-y-4 mb-8">
                {service.points.map((point, pIdx) => (
                  <li key={pIdx} className="text-gray-400 text-sm flex items-start gap-2">
                    <span className="text-[#d4ff00] mt-1.5">•</span>
                    {point}
                  </li>
                ))}
              </ul>
              <button className="text-[#d4ff00] text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all uppercase tracking-widest">
                LEARN MORE <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#0a0a0a] border border-white/5 p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Background Highlight */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-[#d4ff00]/5 blur-[100px]"></div>

          <div className="flex flex-col md:flex-row items-center gap-12 relative z-10 w-full lg:w-auto">
            <div className="relative group">
              <div className="absolute -inset-4 bg-[#d4ff00]/20 rounded-full blur-2xl group-hover:bg-[#d4ff00]/30 transition-all"></div>
              <img
                src="https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=2070&auto=format&fit=crop"
                alt="Rocket"
                className="w-48 md:w-64 transform rotate-12 group-hover:rotate-0 transition-transform duration-500"
              />
            </div>

            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-[#d4ff00]"></div>
                <span className="text-[#d4ff00] text-xs font-bold tracking-[0.2em] uppercase">For Startups & Founders</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-2 uppercase">
                Have an idea?
              </h2>
              <p className="text-2xl md:text-3xl font-bold text-white/40 uppercase mb-8">
                We turn it into a <span className="text-white">real product.</span>
              </p>

              <div className="flex flex-wrap gap-8 justify-center md:justify-start">
                <div className="flex flex-col gap-1 items-center md:items-start">
                  <span className="text-white font-bold text-xs uppercase tracking-widest">Idea</span>
                  <span className="text-gray-500 text-[10px] uppercase font-bold">Validation</span>
                </div>
                <div className="flex flex-col gap-1 items-center md:items-start">
                  <span className="text-white font-bold text-xs uppercase tracking-widest">MVP</span>
                  <span className="text-gray-500 text-[10px] uppercase font-bold">Strategy</span>
                </div>
                <div className="flex flex-col gap-1 items-center md:items-start">
                  <span className="text-white font-bold text-xs uppercase tracking-widest">Tech Team</span>
                  <span className="text-gray-500 text-[10px] uppercase font-bold">Support</span>
                </div>
              </div>
            </div>
          </div>

          <button className="bg-[#d4ff00] text-black px-10 py-5 rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 hover:bg-white transition-all whitespace-nowrap z-10">
            LAUNCH YOUR STARTUP <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

const SportsTechSolutions = () => {
  const solutions = [
    {
      title: "SPORTS ANALYTICS PLATFORMS",
      points: ["Player performance tracking", "Match statistics dashboards", "Data-driven insights"],
      img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop" // Laptop showing data
    },
    {
      title: "ATHLETE & ACADEMY APPS",
      points: ["Training schedules", "Progress tracking", "Coach-athlete communication"],
      img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop" // Mobile phone showing app
    },
    {
      title: "TOURNAMENT & LEAGUE SYSTEMS",
      points: ["Registration platforms", "Live score systems", "Rankings & leaderboards"],
      img: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2093&auto=format&fit=crop" // Trophy/Arena
    }
  ];

  return (
    <section className="py-12 bg-black px-8">
      <div className="container mx-auto">
        <h2 className="text-2xl font-black text-center text-white mb-12 uppercase tracking-tight">
          <span className="text-[#d4ff00]">SPORTS TECH</span> SOLUTIONS
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {solutions.map((item, idx) => (
            <div key={idx} className="relative group overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0a] min-h-[400px] flex flex-col justify-between">
              <div className="p-8 relative z-10">
                <h3 className="text-white font-black text-xl leading-tight mb-6 uppercase">
                  {item.title}
                </h3>
                <ul className="space-y-3">
                  {item.points.map((p, i) => (
                    <li key={i} className="text-gray-400 text-xs flex items-center gap-2">
                       <span className="text-[#d4ff00] font-bold">•</span> {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative h-48 md:h-56 overflow-hidden mt-auto">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover grayscale brightness-50 contrast-125 group-hover:grayscale-0 group-hover:brightness-90 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>

                {/* Rounded Icon Pull-out similar to image */}
                <div className="absolute bottom-6 right-6">
                  <div className="w-10 h-10 rounded-full bg-[#d4ff00] flex items-center justify-center text-black group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(212,255,0,0.4)]">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Our Process Section */}
        <div className="mb-16 py-12 border-t border-b border-white/5">
          <h2 className="text-xl font-black text-center text-white mb-16 uppercase tracking-[0.2em]">
            OUR <span className="text-white">PROCESS</span>
          </h2>
          <div className="relative flex flex-wrap lg:flex-nowrap justify-between gap-12 lg:gap-4 px-4 items-start">
             <div className="hidden lg:block absolute top-[44px] left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-0"></div>

             {[
               { num: "01", icon: <motion.div animate={{ rotate: 360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }}><Cpu size={24} className="text-[#d4ff00]" /></motion.div>, title: "UNDERSTAND YOUR IDEA" },
               { num: "02", icon: <Layers size={24} />, title: "DESIGN & PLANNING" },
               { num: "03", icon: <div className="text-[#d4ff00] font-mono text-xl">{"</>"}</div>, title: "DEVELOPMENT" },
               { num: "04", icon: <BarChart3 size={24} />, title: "TESTING & FEEDBACK" },
               { num: "05", icon: <Rocket size={24} />, title: "LAUNCH & SUPPORT" }
             ].map((step, idx) => (
               <div key={idx} className="flex flex-col items-center text-center relative z-10 flex-1 min-w-[120px]">
                 <div className="flex items-center gap-2 mb-4">
                    <span className="text-[#d4ff00] text-xs font-bold leading-none">{step.num}</span>
                    <div className="w-20 h-20 rounded-full border border-[#d4ff00]/40 flex items-center justify-center bg-black/50 text-white relative group">
                       <div className="absolute inset-2 rounded-full border border-[#d4ff00]/10 group-hover:border-[#d4ff00]/50 transition-colors"></div>
                       {step.icon}
                    </div>
                 </div>
                 <h4 className="text-[10px] md:text-xs font-black text-white uppercase tracking-wider max-w-[100px]">
                   {step.title}
                 </h4>
               </div>
             ))}
          </div>
        </div>

        {/* Why Choose Section */}
        <div className="bg-white/[0.02] border border-white/10 rounded-[2rem] p-10">
          <h3 className="text-center text-sm font-black text-white/40 mb-10 uppercase tracking-[0.3em]">
            WHY CHOOSE <span className="text-[#d4ff00]/80">KREED TECH?</span>
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 items-center justify-items-center">
            {[
              { title: "Startup-friendly Pricing", icon: <Zap size={20} /> },
              { title: "Sports Domain Expertise", icon: <Trophy size={20} /> },
              { title: "Modern Tech Stack", icon: <Cpu size={20} /> },
              { title: "Transparent Process", icon: <BarChart3 size={20} /> },
              { title: "Long-term Partnership Mindset", icon: <Rocket size={20} /> }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center lg:items-start gap-3 group text-center lg:text-left h-full">
                <div className="text-[#d4ff00]/40 group-hover:text-[#d4ff00] transition-colors">{feature.icon}</div>
                <span className="text-white font-bold text-[9px] uppercase tracking-wider transition-colors group-hover:text-[#d4ff00]">
                  {feature.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ hideTopSections = false }) => {
  return (
    <footer className="bg-black pt-16 pb-10 px-8 border-t border-white/5">
      <div className="container mx-auto">
        {!hideTopSections && (
          <>
            {/* CTA Banner */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0a] p-8 md:p-12 mb-16">
              <div className="absolute inset-0 bg-gradient-to-r from-[#d4ff00]/10 via-transparent to-transparent"></div>
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
                <div>
                  <div className="text-[#d4ff00] text-xs font-black uppercase tracking-[0.3em] mb-3">Have an idea?</div>
                  <h3 className="text-3xl md:text-4xl font-black text-white leading-tight mb-4">
                    We build technology
                    <br />
                    that brings your ideas to life.
                  </h3>
                  <p className="text-gray-400 text-sm md:text-base max-w-xl">
                    From MVP to scale, we are your technology partner
                    in every step of the journey.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
                  <button className="bg-[#d4ff00] text-black px-6 py-4 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white transition-all">
                    START YOUR PROJECT <ArrowRight size={18} />
                  </button>
                  <button className="border border-[#d4ff00]/50 text-[#d4ff00] px-6 py-4 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-[#d4ff00]/10 transition-all">
                    <Calendar size={18} /> BOOK FREE CONSULTATION
                  </button>
                </div>
              </div>

              <div className="absolute -right-6 -top-10 w-40 md:w-56 opacity-80">
                <img
                  src="https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=800&auto=format&fit=crop"
                  alt="Rocket"
                  className="w-full h-full object-contain drop-shadow-[0_0_20px_rgba(212,255,0,0.4)]"
                />
              </div>
            </div>

            {/* Technologies Section */}
            <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 mb-16">
              <h3 className="text-center text-white font-black text-sm uppercase tracking-[0.3em] mb-10">
                TECHNOLOGIES <span className="text-[#d4ff00]">WE WORK WITH</span>
              </h3>
              <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
                {[
                  { name: "React", icon: <Cpu size={26} /> },
                  { name: "Next.js", icon: <Layers size={26} /> },
                  { name: "Node.js", icon: <Code size={26} /> },
                  { name: "Python", icon: <Terminal size={26} /> },
                  { name: "Flutter", icon: <Smartphone size={26} /> },
                  { name: "AWS", icon: <Cloud size={26} /> },
                  { name: "Firebase", icon: <Zap size={26} /> },
                  { name: "MongoDB", icon: <LineChart size={26} /> }
                ].map((tech, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 group text-gray-500 hover:text-white transition-colors">
                    <div className="text-[#d4ff00]/70 group-hover:text-[#d4ff00] transition-colors">
                      {tech.icon}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-tighter">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-16 mb-10">
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-black italic text-[#d4ff00] mb-6 tracking-tighter uppercase">KREED</h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-8">
              Kreed Tech is the technology & innovation arm of Kreedshala, building the future of sports and startups.
            </p>
            <div className="flex items-center gap-4">
              {[
                { icon: <Mail size={16} /> },
                { icon: <Phone size={16} /> },
                { icon: <MapPin size={16} /> },
                { icon: <Rocket size={16} /> }
              ].map((social, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:bg-[#d4ff00] hover:text-black hover:border-transparent transition-all">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[#d4ff00] font-black text-sm uppercase tracking-[0.2em] mb-8">QUICK LINKS</h4>
            <div className="grid grid-cols-2 gap-x-12 gap-y-4">
              <div className="flex flex-col gap-4">
                <a href="#" className="text-gray-500 hover:text-white text-xs font-black transition-colors">Home</a>
                <a href="#" className="text-gray-500 hover:text-white text-xs font-black transition-colors">Tech Services</a>
                <a href="#" className="text-gray-500 hover:text-white text-xs font-black transition-colors">Startup Support</a>
                <a href="#" className="text-gray-500 hover:text-white text-xs font-black transition-colors">Sports Tech</a>
              </div>
              <div className="flex flex-col gap-4">
                <a href="#" className="text-gray-500 hover:text-white text-xs font-black transition-colors">About Us</a>
                <a href="#" className="text-gray-500 hover:text-white text-xs font-black transition-colors">Contact</a>
                <a href="#" className="text-gray-500 hover:text-white text-xs font-black transition-colors">Privacy Policy</a>
                <a href="#" className="text-gray-500 hover:text-white text-xs font-black transition-colors">Terms</a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-[#d4ff00] font-black text-sm uppercase tracking-[0.2em] mb-8">CONTACT US</h4>
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 group">
                <div className="text-[#d4ff00] group-hover:scale-110 transition-transform"><Mail size={20} /></div>
                <span className="text-gray-400 text-xs font-bold font-mono">hello@kreed.tech</span>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="text-[#d4ff00] group-hover:scale-110 transition-transform"><Phone size={20} /></div>
                <span className="text-gray-400 text-xs font-bold font-mono">+91 12345 67890</span>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="text-[#d4ff00] group-hover:scale-110 transition-transform"><MapPin size={20} /></div>
                <span className="text-gray-400 text-xs font-bold font-mono uppercase">India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-gray-600 text-[10px] uppercase font-black tracking-widest">
            © 2024 Kreed Tech. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

function App() {
  const [activePage, setActivePage] = React.useState('HOME');

  const Navbar = () => (
    <nav className="fixed top-0 w-full z-50 flex items-center justify-between px-8 py-6 bg-black/50 backdrop-blur-md border-b border-white/5">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActivePage('HOME')}>
        <h1 className="text-2xl font-black tracking-tighter italic text-[#d4ff00]">KREED</h1>
      </div>
      <div className="hidden md:flex items-center gap-8 text-[11px] font-black tracking-widest text-gray-400">
        {[ 'HOME', 'TECH SERVICES', 'STARTUP SUPPORT', 'SPORTS TECH', 'PROJECTS', 'ABOUT US', 'CONTACT' ].map((item) => (
          <a
            key={item}
            href="#"
            onClick={(e) => { e.preventDefault(); setActivePage(item); }}
            className={`hover:text-white transition-colors relative py-1 ${activePage === item ? 'text-[#d4ff00]' : ''}`}
          >
            {item}
            {activePage === item && (
              <motion.div layoutId="nav-underline" className="absolute bottom-[-24px] left-0 right-0 h-[2px] bg-[#d4ff00]" />
            )}
          </a>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <button className="hidden md:block px-6 py-2 border border-[#d4ff00]/50 text-[#d4ff00] rounded-md text-[10px] font-black hover:bg-[#d4ff00] hover:text-black transition-all tracking-[0.2em]">
          GET STARTED
        </button>
        <Menu className="md:hidden text-white" />
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#d4ff00] selection:text-black font-sans">
      <Navbar />

      <main>
        {activePage === 'HOME' ? (
          <>
            <Hero />
            <WhatWeDo />
            <TechServices />
            <SportsTechSolutions />
          </>
        ) : activePage === 'TECH SERVICES' ? (
          <TechServicesPage />
        ) : activePage === 'STARTUP SUPPORT' ? (
          <StartupSupportPage />
        ) : activePage === 'SPORTS TECH' ? (
          <SportsTechPage />
        ) : (
          <div className="pt-40 px-8 text-center min-h-[60vh]">
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter">{activePage}</h2>
            <p className="text-gray-500 mt-4 uppercase text-xs tracking-widest font-black">Section coming soon</p>
            <button
              onClick={() => setActivePage('HOME')}
              className="mt-8 text-[#d4ff00] font-black uppercase text-xs tracking-[0.3em] flex items-center gap-2 mx-auto"
            >
              <ArrowRight size={16} className="rotate-180" /> BACK TO HOME
            </button>
          </div>
        )}
      </main>

      <Footer hideTopSections={activePage === 'STARTUP SUPPORT'} />
    </div>
  );
}

export default App;

