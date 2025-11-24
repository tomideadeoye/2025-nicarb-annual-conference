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
            <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-2xl font-bold text-center mb-6 border-b-4 border-nicarb-500 pb-2 inline-block w-full text-nicarb-900 font-serif">
                    2025 ANNUAL CONFERENCE PLANNING COMMITTEE
                </h2>
                
                {/* Leadership - Flex Row to constrain width */}
                <div className="flex justify-center gap-6 mb-6 w-full">
                    {leadership.map((leader, idx) => (
                        <div key={idx} className="w-64 bg-gray-50 overflow-hidden flex flex-col shadow-sm border border-gray-100">
                            {/* Image fits top half perfectly - Fixed Height ~256px */}
                            <div className="h-64 w-full relative overflow-hidden">
                                <img 
                                    src={leader.imageSrc} 
                                    alt={leader.name} 
                                    className="w-full h-full object-cover object-top"
                                    style={leader.name.includes("BOLAJI") ? { transform: 'scale(1.3)', transformOrigin: 'center 30%' } : {}}
                                />
                            </div>

                            {/* Text sits in the grey area below */}
                            <div className="p-3 flex flex-col justify-start flex-grow text-center">
                                <h3 className="font-bold text-sm leading-tight mb-2 text-nicarb-900 uppercase">{leader.name}</h3>
                                <div className="w-12 h-0.5 bg-nicarb-500 mx-auto mb-2"></div>
                                <p className="text-[9px] leading-tight text-gray-600 uppercase tracking-wide font-medium">{leader.role}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Sub-Committee Chairs - 3 column grid */}
                <div className="grid grid-cols-3 gap-4">
                    {subCommitteeChairs.map((chair, idx) => (
                        <div key={idx} className="bg-gray-50 overflow-hidden flex flex-col h-full shadow-sm border border-gray-100">
                            {/* Image fits top half perfectly - Fixed Height ~160px */}
                            <div className="h-40 w-full relative overflow-hidden">
                                <img 
                                    src={chair.imageSrc} 
                                    alt={chair.name} 
                                    className="w-full h-full object-cover object-top" 
                                />
                            </div>

                            {/* Text sits in the grey area below */}
                            <div className="p-2 flex flex-col justify-start flex-grow text-center">
                                <h3 className="font-bold text-[10px] leading-tight mb-1 text-nicarb-900 uppercase">{chair.name}</h3>
                                <div className="w-8 h-0.5 bg-nicarb-500 mx-auto mb-1"></div>
                                <p className="text-[8px] leading-tight text-gray-600 uppercase tracking-wide font-medium">{chair.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer pageNumber="20" />
        </Page>

        {/* Page 21: Members */}
        <Page className="bg-white text-nicarb-900 p-8 flex flex-col">
            <div className="flex-1 flex flex-col">
                <div className="flex justify-center mb-12">
                  <h2 className="text-3xl font-bold text-center text-nicarb-900 font-serif border-b-4 border-nicarb-500 pb-4">
                      COMMITTEE MEMBERS
                  </h2>
                </div>
                
                {/* Full Bleed Card Grid for Members - 5 Columns */}
                <div className="grid grid-cols-5 gap-3">
                    {members.map((member, idx) => (
                        <div key={idx} className="bg-gray-50 overflow-hidden flex flex-col h-full shadow-sm border border-gray-100">
                            {/* Image area - Reduced height */}
                            <div className="w-full h-24 relative overflow-hidden">
                                <img src={member.imageSrc} alt={member.name} className="w-full h-full object-cover object-top" />
                            </div>
                            {/* Text area - Reduced height and padding */}
                            <div className="p-1.5 flex flex-col justify-start flex-grow text-center">
                                <p className="text-[7px] font-bold text-nicarb-900 leading-tight uppercase">{member.name}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer pageNumber="21" />
        </Page>
    </>
  );
}
