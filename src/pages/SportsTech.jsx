import React from 'react';
import { ArrowRight, Calendar, BarChart3, Activity, Timer, Target, Trophy, Play, Users, Building2, LineChart, Medal } from 'lucide-react';

const SportsTechPage = () => {
  const stats = [
    {
      title: 'PERFORMANCE',
      value: '89%',
      subtitle: 'IMPROVEMENT',
      icon: <BarChart3 size={16} />
    },
    {
      title: 'TOP SPEED',
      value: '32.6',
      subtitle: 'KM/H',
      icon: <Timer size={16} />
    },
    {
      title: 'TRAINING LOAD',
      value: 'OPTIMAL',
      subtitle: '82%',
      icon: <Target size={16} />
    },
    {
      title: 'MATCH ANALYTICS',
      value: '72%',
      subtitle: 'WIN PROBABILITY',
      icon: <Activity size={16} />
    }
  ];

  const solutions = [
    {
      title: 'SPORTS ANALYTICS PLATFORMS',
      points: ['Player performance tracking', 'Advanced match statistics', 'Data visualization dashboards', 'AI driven insights'],
      icon: <BarChart3 size={26} />
    },
    {
      title: 'ATHLETE & ACADEMY MANAGEMENT APPS',
      points: ['Training & practice plans', 'Progress monitoring', 'Attendance & reports', 'Coach-athlete communication'],
      icon: <Users size={26} />
    },
    {
      title: 'TOURNAMENT & LEAGUE SYSTEMS',
      points: ['Online registrations', 'Fixture & schedule management', 'Live scores & updates', 'Rankings & leaderboards'],
      icon: <Trophy size={26} />
    },
    {
      title: 'LIVE SCORING & BROADCASTING',
      points: ['Real-time scoring', 'Live streaming integration', 'Ball-by-ball updates', 'Multi-platform support'],
      icon: <Play size={26} />
    },
    {
      title: 'SPORTS CLUB & FACILITY MANAGEMENT',
      points: ['Bookings & reservations', 'Member management', 'Billing & subscriptions', 'Facility operations'],
      icon: <Building2 size={26} />
    }
  ];

  return (
    <div className="bg-black min-h-screen">
      <section className="relative min-h-screen pt-28 md:pt-32 pb-12 md:pb-16 px-6 md:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_last,_#d4ff00_0.8px,_transparent_0.8px)] bg-[size:40px_40px]"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="flex items-center gap-2 mb-10">
            <span className="text-[#d4ff00] text-xs font-bold uppercase tracking-[0.2em]">SPORTS TECH</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-black text-white leading-[1.05] uppercase tracking-tight mb-6 md:mb-8">
                TECHNOLOGY
                <br />
                THAT ELEVATES
                <br />
                <span className="text-[#d4ff00]">SPORTS.</span>
              </h1>
              <p className="text-gray-400 text-base md:text-xl max-w-xl mb-8 md:mb-10">
                Kreed Tech builds smart digital solutions for athletes, coaches, academies, leagues and sports organizations
                to improve performance, streamline operations and create unforgettable experiences.
              </p>

              <div className="flex flex-wrap gap-4">
                <button className="bg-[#d4ff00] text-black px-6 py-4 rounded-xl font-black uppercase tracking-widest flex items-center gap-3 hover:bg-white transition-all">
                  EXPLORE SOLUTIONS <ArrowRight size={18} />
                </button>
                <button className="border border-[#d4ff00]/50 text-[#d4ff00] px-6 py-4 rounded-xl font-black uppercase tracking-widest flex items-center gap-3 hover:bg-[#d4ff00]/10 transition-all">
                  <Calendar size={18} /> BOOK A CONSULTATION
                </button>
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <div className="absolute -bottom-8 md:-bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-20 md:h-24 bg-[#d4ff00]/20 blur-[90px] rounded-full"></div>
              <img
                src="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1400&auto=format&fit=crop"
                alt="Sports Athlete"
                className="w-full max-w-[520px] rounded-2xl border border-white/10 shadow-2xl brightness-75"
              />

              <div className="mt-6 grid grid-cols-2 gap-4 max-w-[420px] w-full lg:w-auto lg:max-w-[280px] lg:absolute lg:top-4 lg:right-0">
                {stats.map((stat, idx) => (
                  <div key={idx} className="bg-[#0a0a0a] border border-white/10 rounded-xl p-4 text-left">
                    <div className="flex items-center justify-between text-[10px] uppercase text-gray-500 font-bold mb-2">
                      <span>{stat.title}</span>
                      <span className="text-[#d4ff00]">{stat.icon}</span>
                    </div>
                    <div className="text-white text-2xl font-black">
                      {stat.value}
                    </div>
                    <div className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">
                      {stat.subtitle}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 pt-0 bg-black px-8 -mt-10">
        <div className="container mx-auto">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-[#d4ff00]/30"></div>
            <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-widest text-center">
              OUR <span className="text-[#d4ff00]">SPORTS TECH</span> SOLUTIONS
            </h2>
            <div className="h-[1px] w-12 bg-[#d4ff00]/30"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {solutions.map((item, idx) => (
              <div key={idx} className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 hover:border-[#d4ff00]/30 transition-all group">
                <div className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center text-[#d4ff00] bg-white/[0.02] group-hover:bg-[#d4ff00]/10 transition-colors mb-4">
                  {item.icon}
                </div>
                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-3">
                  {item.title}
                </h3>
                <ul className="space-y-2 mb-6">
                  {item.points.map((point, pIdx) => (
                    <li key={pIdx} className="text-gray-500 text-[11px] font-bold uppercase tracking-widest flex items-center gap-2">
                      <span className="text-[#d4ff00] text-base leading-none">•</span> {point}
                    </li>
                  ))}
                </ul>
                <button className="text-[#d4ff00] text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-2 hover:gap-3 transition-all">
                  LEARN MORE <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SportsTechPage;
