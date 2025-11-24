import React from 'react';
import { Page } from './page';
import { Globe, Mail, Linkedin, Twitter, Facebook, Instagram, MapPin, Settings, Search } from 'lucide-react';

export const CoverPage = () => {
  return (
    <Page className="bg-[#FDFDFD] text-nicarb-900 overflow-hidden relative flex flex-col justify-between h-full font-sans">
        
        {/* Central Watermark - Africa Map Pattern */}
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
            <img 
                src="/Generated Image November 24, 2025 - 1_24PM.png" 
                alt="Africa Pattern" 
                className="w-full h-full object-cover opacity-[0.15] grayscale"
            />
        </div>
        
        {/* Gold Accent Border */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#064802] via-[#a9ce46] to-[#064802] z-50"></div>

        {/* Top Section: Header */}
        <div className="relative z-10 pt-16 px-12 flex justify-center items-center w-full">
            
            {/* Main Logo - Centered */}
            <div className="w-64 h-auto relative flex justify-center">
                <img src="/client-logo/NICARB LOGO Green Text.png" alt="NICArb Logo" className="w-full max-w-xs object-contain drop-shadow-sm" />
            </div>

            {/* 46 Years Badge - Refined */}
            {/* <div className="flex flex-col items-center justify-center">
                <div className="relative w-28 h-28 flex items-center justify-center bg-white shadow-lg rounded-full border border-gray-100">
                    <div className="absolute inset-2 border border-[#a9ce46] rounded-full"></div>
                    <div className="flex flex-col items-center justify-center leading-none text-[#064802]">
                        <span className="text-5xl font-serif font-bold">46</span>
                        <span className="text-[0.65rem] uppercase tracking-widest font-semibold mt-1 text-gray-500">Years</span>
                    </div>
                </div>
            </div> */}
        </div>

        {/* Center Section: Hero Typography */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-12 -mt-8">
            
            {/* Context Line */}
            <p className="font-sans font-semibold text-sm text-[#a9ce46] uppercase tracking-[0.2em] mb-6">
                2025 International Arbitration and ADR Conference
            </p>

            {/* Main Title - Tightened & Elegant */}
            <h1 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl text-[#064802] text-center leading-[1.1] max-w-5xl drop-shadow-sm mb-8">
                Strengthening Institutional <br/> 
                <span className="italic font-medium text-5xl md:text-6xl lg:text-7xl">Arbitration & ADR</span> <br/>
                in Africa
            </h1>

            {/* Decorative Divider */}
            <div className="flex items-center gap-4 mb-8 opacity-60">
                <div className="w-12 h-px bg-[#064802]"></div>
                <div className="w-2 h-2 rotate-45 bg-[#a9ce46]"></div>
                <div className="w-12 h-px bg-[#064802]"></div>
            </div>

            {/* Tagline */}
            <h3 className="font-serif italic text-2xl md:text-3xl text-gray-600 text-center">
                &quot;Charting a New Path&quot;
            </h3>

        </div>

        {/* Bottom Section: Footer Anchor */}
        <div className="relative z-10 w-full mt-auto">
            {/* Gold Accent Line */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#064802] via-[#a9ce46] to-[#064802]"></div>
            
            <div className="bg-[#064802] text-white py-10 px-14 flex flex-row items-center justify-between">
                
                {/* Left: Venue Details */}
                <div className="flex flex-col items-start gap-1.5">
                    <div className="flex items-center gap-2.5 text-[#a9ce46]">
                        <MapPin className="w-5 h-5" />
                        <span className="font-bold text-lg uppercase tracking-widest">Civic Centre</span>
                    </div>
                    <div className="flex flex-col pl-8">
                        <span className="text-xs text-white/90 uppercase tracking-wider font-medium">Victoria Island</span>
                        <span className="text-[10px] text-white/60 uppercase tracking-widest">Lagos, Nigeria</span>
                    </div>
                </div>

                {/* Center: Date Display */}
                <div className="flex flex-col items-center justify-center px-10 border-x border-white/10 mx-4">
                    <span className="font-serif text-4xl text-white font-medium tracking-wide leading-none">
                        27<span className="text-[#a9ce46] mx-1">&</span>28
                    </span>
                    <span className="text-[#a9ce46] text-xs font-bold uppercase tracking-[0.4em] mt-2">
                        November
                    </span>
                </div>

                {/* Right: Digital Presence */}
                <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-2 text-white">
                        <span className="font-medium tracking-widest text-sm border-b border-[#a9ce46]/50 pb-0.5">www.nicarb.org</span>
                        <Globe className="w-4 h-4 text-[#a9ce46]" />
                    </div>
                    
                    <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] text-white/50 tracking-widest uppercase">Follow Us</span>
                        <div className="flex items-center gap-2">
                            <div className="flex gap-2 text-white/80">
                                <Linkedin className="w-3.5 h-3.5" />
                                <Twitter className="w-3.5 h-3.5" />
                                <Instagram className="w-3.5 h-3.5" />
                                <Facebook className="w-3.5 h-3.5" />
                            </div>
                            <span className="text-xs font-mono text-[#a9ce46] ml-1">@nicarborg</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </Page>
  );
};