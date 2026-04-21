'use client';

import { Phone, Users, Youtube, Infinity as InfinityIcon, Compass } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';
import CustomCursor from '@/components/CustomCursor';
import MagneticCard from '@/components/MagneticCard';
import ScrambleText from '@/components/ScrambleText';
import { ScrollReveal } from '@/components/ScrollReveal';

export default function Portfolio() {
  return (
    <>
      <CustomCursor />
      <ParticleBackground />
      <div className="fixed inset-0 pointer-events-none scanlines z-50 opacity-[0.15]" />
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,#000_100%)] z-40 opacity-80" />
      
      <main className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center pt-32 pb-32 px-6 overflow-hidden min-h-screen">
        
        {/* --- Hero Section --- */}
        <ScrollReveal className="flex flex-col items-center text-center mb-28 w-full z-10">
          <div className="relative mb-12 group">
            <div className="absolute -inset-2 rounded-full bg-amber-500/30 blur-2xl animate-pulse" />
            <div className="relative w-40 h-40 md:w-48 md:h-48 overflow-hidden rounded-full gold-border z-10 bg-black flex items-center justify-center p-1 shadow-[0_0_30px_rgba(251,191,36,0.3)]">
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img 
                 src="https://i.postimg.cc/nVg4Fq3R/Whats-App-Image-2026-01-05-at-08-20-43-c113e2d2.jpg" 
                 alt="Eng. Shehab Elebady" 
                 className="w-full h-full object-cover object-[center_top] filter opacity-90 contrast-125 sepia-[0.3] group-hover:sepia-0 group-hover:scale-105 transition-all duration-700"
               />
               <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-transparent mix-blend-overlay" />
            </div>
            
            {/* Orbital Rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] rounded-full border border-amber-500/20 border-dashed animate-[spin_20s_linear_infinite]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160%] h-[160%] rounded-full border border-rose-500/10 animate-[spin_30s_linear_infinite_reverse]" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight gold-glow flex justify-center uppercase flex-wrap text-white mb-4 font-['Playfair_Display']">
            <ScrambleText text="Eng. Shehab Elebady" />
          </h1>
          
          <h2 className="text-xl md:text-2xl text-amber-500/90 font-medium mb-8 tracking-[0.3em] uppercase font-['Fira_Code'] text-sm">
            Computer Eng ✦ Math Educator
          </h2>
          
          <div className="bg-[#050505] border-y border-amber-500/40 px-8 py-3 mt-4 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <div className="text-lg md:text-xl text-amber-100 font-['Playfair_Display'] italic tracking-wide flex items-center justify-center gap-3">
              <InfinityIcon className="w-5 h-5 text-amber-500" />
              <span>From Zero to Hero in Mathematics</span>
              <InfinityIcon className="w-5 h-5 text-amber-500" />
            </div>
          </div>
        </ScrollReveal>

        {/* --- About Me Section --- */}
        <ScrollReveal delay={0.2} className="w-full max-w-3xl mb-32 z-10">
          <div className="bg-[#0a0a0a]/80 p-8 md:p-12 text-center gold-border shadow-2xl relative overflow-hidden backdrop-blur-md rounded-lg">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-50" />
            <Compass className="w-8 h-8 text-amber-500 mx-auto mb-6 opacity-80" />
            
            <p className="text-lg md:text-2xl leading-relaxed text-gray-300 font-['Playfair_Display']">
              Known to students as the <strong className="text-amber-400 font-bold gold-glow italic">"Star"</strong> of Mathematics. As a Computer Engineering graduate, I utilize analytical precision to decode complex algorithms and mathematical proofs. My mission is to elevate learners from foundational blocks to absolute systemic mastery.
            </p>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-50" />
          </div>
        </ScrollReveal>

        {/* --- Interactive Links Hub --- */}
        <div className="w-full z-10">
          <ScrollReveal delay={0.3}>
            <div className="flex items-center justify-center gap-4 mb-16">
              <div className="h-[1px] w-12 bg-amber-500/50" />
              <h3 className="text-lg md:text-xl font-bold tracking-[0.4em] uppercase text-center text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.3)] font-['Fira_Code']">
                Connect & Learn
              </h3>
              <div className="h-[1px] w-12 bg-amber-500/50" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={0.4} className="h-[300px]">
              <MagneticCard href="https://wa.me/201201212002">
                <div className="w-16 h-16 rounded-full bg-black border border-amber-500/40 flex items-center justify-center mb-4 text-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.2)]">
                  <Phone className="w-7 h-7 text-amber-400" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2 tracking-widest font-['Playfair_Display']"><ScrambleText text="Direct Contact" /></h4>
                <p className="text-sm text-amber-400/60 font-['Fira_Code'] tracking-wide">
                  [ WhatsApp Secure ]<br /><br />Inquiries & Comms
                </p>
              </MagneticCard>
            </ScrollReveal>

            <ScrollReveal delay={0.5} className="h-[300px]">
              <MagneticCard href="https://chat.whatsapp.com/EqW5kZnqCIG4i9viyVeMsb">
                <div className="w-16 h-16 rounded-full bg-black border border-rose-500/40 flex items-center justify-center mb-4 text-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.2)]">
                  <Users className="w-7 h-7 text-rose-500" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2 tracking-widest font-['Playfair_Display']"><ScrambleText text="Q&A Matrix" /></h4>
                <p className="text-sm text-rose-400/60 font-['Fira_Code'] tracking-wide">
                  [ Community Hub ]<br /><br />Join the network
                </p>
              </MagneticCard>
            </ScrollReveal>

            <ScrollReveal delay={0.6} className="h-[300px]">
              <MagneticCard href="https://www.youtube.com/@engshehabelebady1">
                <div className="w-16 h-16 rounded-full bg-black border border-amber-600/40 flex items-center justify-center mb-4 text-amber-600 shadow-[0_0_20px_rgba(217,119,6,0.2)]">
                  <Youtube className="w-7 h-7 text-amber-600" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2 tracking-widest font-['Playfair_Display']"><ScrambleText text="Video Library" /></h4>
                <p className="text-sm text-amber-600/60 font-['Fira_Code'] tracking-wide">
                  [ Youtube Stream ]<br /><br />Guidance models
                </p>
              </MagneticCard>
            </ScrollReveal>
          </div>
        </div>

      </main>
    </>
  );
}
