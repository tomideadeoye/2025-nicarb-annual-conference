import React from 'react';
import { Page } from './page';
import { Footer } from './ui/footer';

export function SponsorsPage() {
  const partners = [
    { name: "Zenith Bank", logo: "/client-logo/Zenith-Bank-logo.png" },
    { name: "Fidelity Bank", logo: "/client-logo/Fidelity-Bank-Old-Logo-Brandessence.png" },
    { name: "Bola Ajibola & Co.", logo: "/client-logo/bola ajibola and co law firm.png" },
    { name: "KENNA", logo: "/client-logo/kenna partners logo.png" },
    { name: "Alliance Law Firm", logo: "/client-logo/alliance law firm.jpg" },
    { name: "D. D. Dodo & Co.", logo: "/client-logo/D. D. Dodo & Co..png" },
    { name: "Nigeria Export Processing Zones Authority (NEPZA)", logo: "/client-logo/nigeria export processing zones authority.webp" },
    { name: "Dele Adesina LP", logo: "/client-logo/Dele Adesina LP law firm.png" },
    { name: "Nigerian Ports Authority (NPA)", logo: "/client-logo/Nigerian Ports Authority.png" },
    { name: "R.A. Lawal-Rabana & Co.", logo: "/client-logo/R.A. Lawal-Rabana & Co.jpeg" },
    { name: "O. A. Omonuwa (SAN) & Co.", logo: "/client-logo/O. A. Omonuwa (SAN) & Co..png" },
    { name: "Awomolo & Associates", logo: "/client-logo/Awomolo & Associates.png" },
    { name: "Chief Chris Uche (SAN) & Co", logo: "/client-logo/Chief Chris Uche (SAN) & Co.png" },
    { name: "SimmonsCooper Partners", logo: "/client-logo/SimmonsCoopers Partners.png" },
    { name: "Vantage Attorneys LP", logo: "/client-logo/Vantage Attorneys LP.png" },
    { name: "Esher & Makarios", logo: "/client-logo/Esher & Makarios.png" },
    { name: "Omoloju & Co.", logo: null },
    { name: "Olanipekun & Co.", logo: "/client-logo/Wole Olanipekun.png" },
    { name: "Family Homes Funds", logo: "/client-logo/Family Homes Funds (FHFL) .png" },
    { name: "Jurislaw", logo: "/client-logo/jurislaw.jpeg" },
    { name: "KBC (Kegana Bakura Insurance Brokers Ltd)", logo: "/client-logo/KBC (Kegana Bakura Insurance Brokers Ltd).png" },
    { name: "F.O Oleghe Law Firm", logo: null },
    { name: "DAC Legal Practitioners", logo: "/client-logo/dac legal practitioners.png" },
  ];

  return (
    <>
      {/* Page 22: BA Law L.L.P. */}
      <Page className="bg-white p-12 flex flex-col">
        <div className="flex-1 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-center mb-12 text-nicarb-900 font-serif border-b-4 border-nicarb-500 pb-4 inline-block mx-auto">
                SPONSORS & PARTNERS
            </h2>

            {/* BA Law L.L.P. */}
            <div className="bg-nicarb-50 p-10 rounded-xl border border-nicarb-100 shadow-lg flex-1 flex flex-col justify-center">
                <div className="flex flex-col items-center mb-8">
                     <div className="w-64 h-auto bg-white border border-gray-200 flex items-center justify-center mb-6 shadow-sm p-4 rounded-lg">
                        <img src="/BA Law L.L.P.jpeg" alt="BA Law L.L.P. Logo" className="w-full h-auto object-contain" />
                    </div>
                    <a href="http://www.ba-law.org" className="text-nicarb-600 font-bold text-xl hover:underline">www.ba-law.org</a>
                </div>
                
                <div className="text-justify text-base leading-loose text-gray-800 max-w-3xl mx-auto">
                    <p className="mb-6 font-bold text-nicarb-900 text-lg text-center">The BA Law L.L.P. family felicitates with the Nigerian Institute of Chartered Arbitrators on the occasion of its 2025 Annual Conference.</p>
                    <p className="mb-6">
                        This year’s theme, “Strengthening Institutional Arbitration in Africa: Charting a New Path,” aptly underscores the essential role of strong arbitration institutions in fostering economic growth and improving the justice delivery system. The emphasis on redefining and advancing institutional arbitration in West Africa is both timely and critical to the continued development of the arbitration and ADR landscape.
                    </p>
                    <p className="font-bold text-nicarb-800 text-center text-lg">
                        We extend our best wishes for insightful and impactful deliberations throughout the conference.
                    </p>
                </div>
            </div>
        </div>
        <Footer pageNumber="23" />
      </Page>

      {/* Page 24: OLUJINMI & AKEREDOLU */}
      <Page className="bg-white p-12 flex flex-col">
        <div className="flex-1 flex flex-col justify-center">
             {/* OLUJINMI & AKEREDOLU */}
            <div className="bg-white p-10 rounded-xl border-4 border-nicarb-900 shadow-2xl flex-1 flex flex-col justify-center">
                <div className="flex flex-col items-center mb-10">
                    <div className="w-80 h-auto bg-white flex items-center justify-center mb-6">
                         <img src="/OLUJINMI & AKEREDOLU law.png" alt="OLUJINMI & AKEREDOLU Logo" className="w-full h-auto object-contain" />
                    </div>
                    <h3 className="font-bold text-nicarb-900 text-2xl leading-tight mb-2">OLUJINMI & AKEREDOLU</h3>
                    <p className="text-sm text-gray-500 uppercase tracking-[0.2em] font-bold">Legal Practitioners & Notaries Public</p>
                </div>

                <div className="text-center max-w-3xl mx-auto mb-10">
                    <p className="font-serif italic text-2xl text-nicarb-800 leading-relaxed">"Wishing all the delegates an inspirational and uplifting conference."</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-sm max-w-4xl mx-auto w-full mb-10">
                    <div className="text-center md:text-right border-r-0 md:border-r border-gray-200 pr-0 md:pr-10">
                        <h4 className="font-bold text-nicarb-900 mb-2 text-lg">ABUJA ADDRESS:</h4>
                        <p className="text-gray-700 leading-relaxed">41, Femi Gbajabiamila Crescent,<br/>Jahi District, Abuja</p>
                    </div>
                    <div className="text-center md:text-left pl-0 md:pl-10">
                        <h4 className="font-bold text-nicarb-900 mb-2 text-lg">IBADAN ADDRESS:</h4>
                        <p className="text-gray-700 leading-relaxed">9, Ring Road, G. P. O Box 1816,<br/>Ibadan</p>
                    </div>
                </div>
                
                <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between text-sm text-gray-600 font-medium max-w-4xl mx-auto w-full">
                    <p><strong>Tel:</strong> 0700-0000-625, 08032715724</p>
                    <p><strong>Email:</strong> oolujinmi@oandalegal.com</p>
                    <p><strong>Website:</strong> <a href="http://www.oandalegal.com" className="text-nicarb-600 hover:underline">www.oandalegal.com</a></p>
                </div>
            </div>
        </div>
        <Footer pageNumber="24" />
      </Page>

      {/* Page 25: Other Sponsors & Partners */}
      <Page className="bg-white p-8 flex flex-col">
          <div className="flex-1">
            <div className="flex justify-center mb-12">
              <h2 className="text-3xl font-bold text-center text-nicarb-900 font-serif border-b-4 border-nicarb-500 pb-4">
                  OUR ESTEEMED PARTNERS
              </h2>
            </div>
            
            <div className="grid grid-cols-4 md:grid-cols-5 gap-4 mb-8 items-center justify-items-center">
                {partners.map((partner, i) => (
                    <div 
                        key={i} 
                        className="w-full aspect-[3/2] bg-white border border-gray-100 rounded-xl flex items-center justify-center p-4 shadow-sm hover:shadow-md transition-all"
                    >
                        {partner.logo ? (
                            partner.name === "Chief Chris Uche (SAN) & Co" ? (
                                <div className="bg-nicarb-900 p-3 rounded-lg flex items-center justify-center w-full h-full">
                                    <img 
                                        src={partner.logo} 
                                        alt={partner.name} 
                                        className="max-w-full max-h-full object-contain"
                                    />
                                </div>
                            ) : (
                                <img 
                                    src={partner.logo} 
                                    alt={partner.name} 
                                    className="max-w-full max-h-full object-contain"
                                />
                            )
                        ) : (
                            <div className="text-center flex flex-col items-center justify-center h-full w-full">
                                <span className="font-bold text-nicarb-900 text-sm uppercase tracking-wide leading-tight">{partner.name}</span>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* <h2 className="text-2xl font-bold text-center mb-8 text-nicarb-500 uppercase tracking-widest border-t border-gray-200 pt-12">
                Media Partners
            </h2>
             <div className="grid grid-cols-3 md:grid-cols-4 gap-8">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="aspect-video bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100">
                        <span className="text-xs text-gray-300 font-bold text-center">Media Partner {i + 1}</span>
                    </div>
                ))}
            </div> */}
          </div>
          <Footer pageNumber="25" />
      </Page>
    </>
  );
}
