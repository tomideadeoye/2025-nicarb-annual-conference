import React from 'react';
import { Page } from './page';
import { Footer } from './ui/footer';

export function StateChaptersPage() {
  const stateChapters = [
    { state: "Lagos State", chairperson: "Aanuoluwapo Omoloju, FCArb", imageSrc: "/committee-images/Lagos State Chairperson Aanuoluwapo Omoloju, Fcarb,.jpg" },
    { state: "Imo State", chairperson: "Barr. (Nze) Jude Ikechukwu Ogamba, ACArb", imageSrc: "/committee-images/Imo State Chairman Barr. (Nze) Jude Ikechukwu Ogamba ACArb.jpg" },
    { state: "FCT Abuja", chairperson: "Erimma Gloria Orie, FCArb", imageSrc: "/committee-images/DR. ERIMMA GLORIA ORIE, FCArb..png" },
    { state: "Anambra State", chairperson: "Francis Chigozie Moneke, MCArb", imageSrc: "/committee-images/ANAMBRA STATE Chairman Francis Chigozie Moneke MCArb.jpg" },
    { state: "Bayelsa State", chairperson: "Alabo Dr. Nengi James, MCArb", imageSrc: "/committee-images/BAYELSA STATE Chairman Alabo Dr. Nengi James, MCArb, .jpg" },
    { state: "Enugu State", chairperson: "Nobis-Elendu Chukwudinka Norbert, MCArb", imageSrc: "/committee-images/ENUGU STATE Chairman Nobis-Elendu Chukwudinka Norbert MCArb,..jpg" },
    { state: "Kaduna State", chairperson: "Sherrif Y. Ndasule, Esq., MCArb", imageSrc: "/committee-images/KADUNA STATE Chairman  Sherrif Y. Ndasule, Esq., MCArb..jpg" },
    { state: "Cross River/Akwa-Ibom State", chairperson: "Engr. Edo Bassey Etuk, MCArb", imageSrc: "/committee-images/Engr. Edo Bassey Etuk .jpeg" },
    { state: "Delta State", chairperson: "Echeho Godfrey, FCArb", imageSrc: "/committee-images/DELTA STATE CHAIRMAN Echeho Godfrey, FCArb.jpg" },
    { state: "Osun State", chairperson: "Hon. Justice Kunle Adeigbe (Rtd), FCArb", imageSrc: "/committee-images/Osun STATE Chairman Hon. Justice Kunle Adeigbe Rtd FCArb.jpg" },
    { state: "Kano State", chairperson: "Ismail Abdulaziz, ACArb", imageSrc: "/committee-images/Kano State CHAIRMAN ISMAIL Abdulaziz, ACArb.jpg" },
    { state: "Borno State", chairperson: "Ali Idris Ismail, FCArb", imageSrc: "/committee-images/Borno State Chairperson  Ali Idris Ismail, FCArb.jpg" },
    { state: "Edo State", chairperson: "Isi Ukhun Iyioha, MCArb", imageSrc: "/committee-images/Edo State Chairperson Isi Ukhun Iyioha Mcarb.jpg" },
    { state: "Adamawa State", chairperson: "Isuwa Kskbiya – Misali, MCArb", imageSrc: "/committee-images/ADAMAWA STATE Chairman Isuwa Kskbiya – Misali, MCArb.jpg" },
    { state: "Niger State", chairperson: "Lafene Idrees Abdulkareem", imageSrc: "/committee-images/Niger State Chairman  LAFENE IDREES ABDULKAREEM.jpg" },
    { state: "Ondo State", chairperson: "Hon. Justice Folashade Aguda-Taiwo (Rtd)", imageSrc: "/committee-images/ONDO STATE Chairperson  Hon. Justice Folashade Aguda-Taiwo Rtd..jpg" },
    { state: "Abia State", chairperson: "Mr. Eze Chukwuemeka Obinna, FCArb", imageSrc: "/committee-images/image1.png" },
    { state: "Rivers State", chairperson: "Mr. Okechukwu Emmanuel Wali, SAN", imageSrc: "/committee-images/image1.png" },
  ];

  return (
    <Page className="bg-white p-10 flex flex-col">
      <div className="flex-1">
        <h2 className="text-2xl font-bold text-center mb-6 text-nicarb-900 font-serif border-b-4 border-nicarb-500 pb-3 inline-block w-full">
          NICArb State Chapters
        </h2>
        <p className="text-center text-nicarb-600 font-medium uppercase tracking-widest text-xs mb-8">
          Chairpersons
        </p>
        
        {/* Cell-like Grid for State Chapters */}
        <div className="grid grid-cols-4 md:grid-cols-5 border-t border-l border-nicarb-200">
          {stateChapters.map((chapter, idx) => (
            <div key={idx} className="flex flex-col border-b border-r border-nicarb-200 bg-white hover:bg-gray-50 transition-colors">
              <div className="aspect-square w-full border-b border-gray-200">
                {chapter.imageSrc && !chapter.imageSrc.includes('image1.png') ? (
                  <img src={chapter.imageSrc} alt={chapter.chairperson} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-nicarb-50 text-nicarb-300">
                    <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
              <div className="p-2 flex flex-col justify-end min-h-[60px]">
                <h3 className="text-[8px] font-bold text-nicarb-900 leading-tight mb-0.5 uppercase">{chapter.state}</h3>
                <p className="text-[7px] text-gray-600 leading-tight">{chapter.chairperson}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer pageNumber="22" />
    </Page>
  );
}
