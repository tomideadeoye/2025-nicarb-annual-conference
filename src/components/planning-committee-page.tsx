import React from 'react';
import { Page } from './page';
import { Footer } from './ui/footer';

export function PlanningCommitteePage() {
  const leadership = [
    { 
        name: "CHIEF BOLAJI AYORINDE, OFR, SAN, FCArb.", 
        role: "Chair, Annual Conference Planning Committee",
        imageSrc: "/committee-images/CHIEF BOLAJI AYORINDE, OFR, SAN, FCArb..png"
    },
    { 
        name: "LADY DEBBIE OBODOUKWU, FCArb", 
        role: "Co-Chair, Annual Conference Planning Committee & Chair, Fundraising Committee",
        imageSrc: "/committee-images/LADY DEBBIE OBODOUKWU, FCArb.png"
    },
  ];

  const subCommitteeChairs = [
    { 
        name: "DR. ERIMMA GLORIA ORIE, FCArb.", 
        role: "Chair, Content and Programme Committee",
        imageSrc: "/committee-images/DR. ERIMMA GLORIA ORIE, FCArb..png"
    },
    { 
        name: "TAIWO OGBARA, MCArb", 
        role: "Co-Chair, Content and Programme Committee",
        imageSrc: "/committee-images/TAIWO OGBARA, MCArb.png"
    },
    { 
        name: "PROF. FOLUKE DADA-LAWANSON, MCArb.", 
        role: "Chair, Information and Technology",
        imageSrc: "/committee-images/PROF. FOLUKE DADA-LAWANSON, MCArb..png"
    },
    { 
        name: "PROF ABIODUN AMUDA-KANNIKE SAN, FCArb.", 
        role: "Chair, Media and Publicity",
        imageSrc: "/committee-images/PROF ABIODUN AMUDA-KANNIKE SAN, FCArb..png"
    },
    { 
        name: "CHARLES IFEANYI MOZIE, MCArb", 
        role: "Chair, Planning And Logistics Committee",
        imageSrc: "/committee-images/CHARLES IFEANYI MOZIE, MCArb.png"
    },
    { 
        name: "MKPONG UWEM ARCHIBONG, MCArb", 
        role: "Co-Chair, Planning and Logistics Committee",
        imageSrc: "/committee-images/MKPONG UWEM ARCHIBONG, MCArb Co-Chair  Planing and  Logistics Committee.png"
    },
  ];

  const members = [
    { name: "R. A. LAWAL-RABANA SAN, FCArb", imageSrc: "/committee-images/R. A. LAWAL-RABANA SAN, FCArb.png" },
    { name: "DHESEVIANO EMIASO, Ph.D, B.L, ACArb, MI-UK", imageSrc: "/committee-images/DHESEVIANO EMIASO, Ph.D, B.L, ACArb, MI-UK.png" },
    { name: "OMOTAYO SAKA, MCArb", imageSrc: "/committee-images/OMOTAYO SAKA, MCArb.png" },
    { name: "PROF. BANK-OLA STEVE ABAYOMI, Ph.D, MCArb", imageSrc: "/committee-images/PROF. BANK-OLA STEVE ABAYOMI, Ph.D, MCArb.png" },
    { name: "OMOTAYO AWOMOLO-ENUJIUGHA, MCArb", imageSrc: "/committee-images/OMOTAYO AWOMOLO-ENUJIUGHA, MCArb.png" },
    { name: "BARR. MRS. OLAOLUWA ELIZABETH AKINREMI, MCArb", imageSrc: "/committee-images/BARR. MRS. OLAOLUWA ELIZABETH AKINREMI, MCArb.png" },
    { name: "DIKE RUBY OROMA, MCArb", imageSrc: "/committee-images/DIKE RUBY OROMA, MCArb.png" },
    { name: "CHIDERA EZENWANNE, ACArb", imageSrc: "/committee-images/CHIDERA EZENWANNE, ACArb.png" },
    { name: "YUSUF YUSUF, MCArb", imageSrc: "/committee-images/YUSUF YUSUF, MCArb.png" },
    { name: "DR. JULIET ORIE REX-CHIKEZIE, MCArb", imageSrc: "/committee-images/DR. JULIET ORIE REX-CHIKEZIE, MCArb.png" },
    { name: "AMARACHI GOODNESS ARINZE-UCHENDU, ACArb", imageSrc: "/committee-images/AMARACHI GOODNESS ARINZE-UCHENDU, ACArb.png" },
    { name: "DR. BIEKOROMA CHARITY AMAPAKABO, MCArb", imageSrc: "/committee-images/DR. BIEKOROMA CHARITY  AMAPAKABO, MCArb.png" },
    { name: "OLUWAFUNMILADE ADEWALE, ACArb", imageSrc: "/committee-images/OLUWAFUNMILADE ADEWALE, ACArb.png" },
    { name: "SAMUEL OROBOSA OSARENREN, MCArb", imageSrc: "/committee-images/SAMUEL OROBOSA OSARENREN, MCArb.png" },
    { name: "ABASIEMEDIONG ETUK, MCArb", imageSrc: "/committee-images/ABASIEMEDIONG ETUK, MCArb.png" },
    { name: "EMMANUEL EJIOFOR UGWUANYI, ACArb", imageSrc: "/committee-images/EMMANUEL EJIOFOR UGWUANYI,  ACArb .png" },
    { name: "OSATOHANMWEN UWAGBOE, ACArb", imageSrc: "/committee-images/OSATOHANMWEN UWAGBOE, ACArb.png" },
    { name: "TAWAKALTU TORIOLA, MCArb", imageSrc: "/committee-images/TAWAKALTU TORIOLA,  MCArb.png" },
    { name: "MICHAEL MFON ESSO, MCArb", imageSrc: "/committee-images/MICHAEL MFON ESSO, MCArb.png" },
    { name: "OLUFISAYO ABIDOYE, ACArb", imageSrc: "/committee-images/OLUFISAYO ABIDOYE, ACArb.png" },
    { name: "MOYEGE LAW-ADEPOJU, GRADICSAN, MCArb", imageSrc: "/committee-images/MOYEGE LAW-ADEPOJU, GRADICSAN, MCArb.png" },
    { name: "CHINYERE IYK-OHAEGBULAM, ACArb", imageSrc: "/committee-images/CHINYERE IYK-OHAEGBULAM, ACArb.png" },
    { name: "REX UDUAMOLI ERAMEH, MCArb", imageSrc: "/committee-images/REX UDUAMOLI ERAMEH,  MCArb.png" },
    { name: "DAZE CHIDOZIE NGA, MCArb", imageSrc: "/committee-images/DAZE CHIDOZIE NGA, MCArb.png" },
    { name: "BARR.NGOZI DOROTHY OSUNWA, MCArb", imageSrc: "/committee-images/BARR.NGOZI DOROTHY OSUNWA, MCArb.png" },
    { name: "EBIEKIBO JUDITH EDWARD PAGSON, ACArb", imageSrc: "/committee-images/EBIEKIBO JUDITH EDWARD PAGSON, ACArb.png" },
    { name: "ASIYA ABUBAKAR, ACArb", imageSrc: "/committee-images/ASIYA ABUBAKAR, ACArb.png" },
    { name: "MACSUNNY EZIKPE NWOKE, ACArb", imageSrc: "/committee-images/MACSUNNY EZIKPE NWOKE, ACArb.png" }
  ];

  return (
    <>
        {/* Page 20: Leadership & Chairs */}
        <Page className="bg-white text-nicarb-900 p-12 flex flex-col">
            <div className="flex-1 flex flex-col">
                <h2 className="text-3xl font-bold text-center mb-12 border-b-4 border-nicarb-500 pb-4 inline-block w-full text-nicarb-900 font-serif">
                    2025 ANNUAL CONFERENCE PLANNING COMMITTEE
                </h2>
                
                {/* Leadership */}
                <div className="flex justify-center gap-8 mb-16">
                    {leadership.map((leader, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center max-w-xs border border-nicarb-200 p-4 bg-gray-50">
                            <div className="w-48 h-48 mb-4">
                                <img src={leader.imageSrc} alt={leader.name} className="w-full h-full object-cover" />
                            </div>
                            <h3 className="text-lg font-bold text-nicarb-900 mb-1 leading-tight uppercase">{leader.name}</h3>
                            <p className="text-nicarb-600 text-xs uppercase tracking-wider font-bold">{leader.role}</p>
                        </div>
                    ))}
                </div>

                {/* Sub-Committee Chairs */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {subCommitteeChairs.map((chair, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center border border-nicarb-200 p-3 bg-white hover:bg-gray-50 transition-colors">
                            <div className="w-32 h-32 mb-3">
                                <img src={chair.imageSrc} alt={chair.name} className="w-full h-full object-cover" />
                            </div>
                            <h3 className="text-sm font-bold text-nicarb-900 mb-1 leading-tight uppercase">{chair.name}</h3>
                            <p className="text-nicarb-500 text-[10px] uppercase tracking-wider font-medium">{chair.role}</p>
                        </div>
                    ))}
                </div>
            </div>
            <Footer pageNumber="20" />
        </Page>

        {/* Page 21: Members */}
        <Page className="bg-white text-nicarb-900 p-12 flex flex-col">
            <div className="flex-1 flex flex-col">
                <h2 className="text-2xl font-bold text-center mb-8 border-b-2 border-nicarb-200 pb-4 inline-block w-full text-nicarb-500 uppercase tracking-widest">
                    Committee Members
                </h2>
                
                {/* Cell-like Grid for Members */}
                <div className="grid grid-cols-5 border-t border-l border-nicarb-200">
                    {members.map((member, idx) => (
                        <div key={idx} className="flex flex-col items-center p-2 border-b border-r border-nicarb-200 bg-white hover:bg-gray-50 transition-colors h-full">
                            <div className="aspect-square w-full mb-2 border border-gray-200">
                                <img src={member.imageSrc} alt={member.name} className="w-full h-full object-cover" />
                            </div>
                            <p className="text-[8px] font-bold leading-tight text-nicarb-900 text-center uppercase">{member.name}</p>
                        </div>
                    ))}
                </div>
            </div>
            <Footer pageNumber="21" />
        </Page>
    </>
  );
}
