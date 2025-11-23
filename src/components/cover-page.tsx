import React from 'react';
import { Page } from './page';
import { Globe, Mail, Linkedin, Twitter, Facebook, Instagram, MapPin, Settings, Search } from 'lucide-react';

export const CoverPage = () => {
  return (
    <Page className="bg-white text-nicarb-900 overflow-hidden relative flex flex-col">
        
        {/* Background Watermark (Conference Audience / Texture) */}
        {/* Background Watermark (Conference Audience / Texture) */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            {/* Gallery Image Background */}
            <div className="absolute top-0 left-0 w-full h-[55%] opacity-[0.08]">
                <img 
                    src="/nicarb gallery.jpeg" 
                    alt="Conference Gallery" 
                    className="w-full h-full object-cover object-top grayscale"
                />
                {/* Gradient Fade to White */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/60 to-white"></div>
            </div>

            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
            {/* Subtle Green Gradients for depth */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-green-50/50 to-transparent mix-blend-multiply"></div>
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-green-100/20 rounded-full blur-3xl"></div>
        </div>

        {/* Header Section */}
        <div className="relative z-10 pt-12 px-12 flex flex-col items-center">
            
            {/* Top Row: Logo & 45 Years Badge */}
            <div className="w-full flex justify-between items-start mb-8">
                {/* Invisible spacer to balance the badge on the right, keeping logo centered relative to page if needed, 
                    but design says Logo Top Center. Let's center the logo and put badge absolute right. */}
                <div className="w-24"></div> 
                
                {/* Main Logo */}
                <div className="flex flex-col items-center">
                    <div className="w-32 h-32 md:w-40 md:h-40 relative mb-4">
                        <img src="/NICARB-LOGO-GREEN-BOLD.webp" alt="NICArb Logo" className="w-full h-full object-contain drop-shadow-sm" />
                    </div>
                </div>

                {/* 45 Years Badge */}
                <div className="w-24 flex flex-col items-end">
                    <div className="relative w-20 h-20 flex items-center justify-center">
                        <div className="absolute inset-0 border-2 border-green-600/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
                        <div className="absolute inset-1 border border-green-600/40 rounded-full"></div>
                        <div className="flex flex-col items-center justify-center leading-none text-green-800">
                            <span className="text-3xl font-serif font-bold">46</span>
                            <span className="text-[0.5rem] uppercase tracking-wider font-semibold">Years</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Institution Name */}
            <div className="text-center mb-12">
                <h1 className="text-3xl md:text-4xl font-black text-[#064802] tracking-tight uppercase leading-none mb-2">
                    Nigerian Institute of <br/> Chartered Arbitrators
                </h1>
                <p className="text-green-700 font-serif italic text-lg tracking-wide">
                    ...Promoting ADR Since 1979
                </p>
            </div>

        </div>

        {/* Central Visual Composition */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center mb-8 w-full">
            
            {/* Sound Wave & Map Visualization */}
            <div className="relative w-full max-w-3xl h-64 flex items-center justify-center">
                
                {/* Abstract Map (Globe Icon as proxy) */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                    <Globe className="w-96 h-96 text-green-900" strokeWidth={0.5} />
                </div>

                {/* Sound Wave (CSS Bars) */}
                <div className="flex items-end gap-1 h-32 z-10">
                    {[...Array(20)].map((_, i) => (
                        <div 
                            key={i} 
                            className="w-2 bg-gradient-to-t from-[#064802] to-[#559203] rounded-t-full animate-pulse"
                            style={{ 
                                height: `${20 + (i % 5) * 16}%`,
                                animationDelay: `${i * 0.1}s` 
                            }}
                        ></div>
                    ))}
                </div>

                {/* Mechanical Symbolism (Gears/Search) */}
                <div className="absolute right-10 top-1/2 -translate-y-1/2 flex flex-col gap-4 opacity-20">
                    <Settings className="w-16 h-16 text-green-800 animate-[spin_8s_linear_infinite]" />
                    <Search className="w-12 h-12 text-green-600 ml-8" />
                </div>
            </div>

            {/* Theme Title */}
            <div className="w-full max-w-4xl mx-auto text-center mt-8 px-8">
                <div className="bg-[#559203] text-white py-4 px-8 inline-block shadow-lg transform -skew-x-6 mb-4">
                    <h2 className="text-2xl md:text-4xl font-black uppercase tracking-widest transform skew-x-6">
                        Strengthening Institutional <br/> Arbitration and ADR in Africa
                    </h2>
                </div>
                <h3 className="text-2xl md:text-3xl font-serif italic text-gray-600 mt-2">
                    Charting a New Path
                </h3>
            </div>

        </div>

        {/* Footer Section */}
        <div className="relative z-10 mt-auto">
            
            {/* Grid Mesh Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#06480210_1px,transparent_1px),linear-gradient(to_bottom,#06480210_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:linear-gradient(to_top,black,transparent)] pointer-events-none h-full"></div>

            <div className="relative pt-12 pb-6 px-12 flex flex-col items-center gap-6">
                
                {/* Date Pill */}
                <div className="bg-[#064802] text-white px-8 py-3 rounded-full shadow-xl flex items-center gap-4 z-20">
                    <span className="font-bold tracking-widest uppercase">Nov 27 - 28, 2025</span>
                </div>

                {/* Venue */}
                <div className="flex items-center gap-2 text-gray-600 font-medium z-20">
                    <MapPin className="w-5 h-5 text-[#559203]" />
                    <span>Eko Hotels & Suites, Victoria Island, Lagos</span>
                </div>

                {/* Contact Bar */}
                <div className="w-full border-t border-green-100 pt-6 mt-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500 z-20">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <Globe className="w-4 h-4 text-[#559203]" />
                            <span>www.nicarb.org</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-[#559203]" />
                            <span>info@nicarb.org</span>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <div className="flex gap-4 text-[#064802]">
                            <Linkedin className="w-4 h-4 hover:scale-110 transition-transform cursor-pointer" />
                            <Twitter className="w-4 h-4 hover:scale-110 transition-transform cursor-pointer" />
                            <Facebook className="w-4 h-4 hover:scale-110 transition-transform cursor-pointer" />
                            <Instagram className="w-4 h-4 hover:scale-110 transition-transform cursor-pointer" />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </Page>
  );
};
