'use client';

import React from 'react';
import { Day1SchedulePart1, Day1SchedulePart2 } from './schedule/day1';
import { Day2Schedule } from './schedule/day2';
import { attendeeProfiles } from '@/data/attendees';
import { Page } from './page';
import { CoverPage } from './cover-page';
import { Footer } from './ui/footer';
import WelcomeAddressPage from './welcome-address-page';
import GoverningCouncilPage from './governing-council-page';
import OpeningRemarksPage from './opening-remarks-page';
import { PlanningCommitteePage } from './planning-committee-page';
import { SponsorsPage } from './sponsors-page';
import { StateChaptersPage } from './state-chapters-page';

export function ConferenceBrochure() {

   // Find Wang Chengjie profile for dynamic image sourcing
   const wangChengjieProfile = attendeeProfiles['wang-chengjie'];

   const PortraitPage = ({
    imageSrc, 
    name, 
    title, 
    pageNumber,
    honorific = "His Excellency",
    suffix = ""
  }: { 
    imageSrc: string; 
    name: string; 
    title: React.ReactNode; 
    pageNumber: string;
    honorific?: string;
    suffix?: string;
  }) => (
    <Page className="bg-white overflow-hidden border-t-8 border-b-8 border-nicarb-900">
        <div className="flex-1 flex flex-col items-center justify-center p-12 relative">
            {/* Background Flags Effect (Subtle) */}
            <div className="absolute inset-0 z-0 opacity-5">
                <div className="absolute inset-0 bg-gradient-to-r from-green-800 via-white to-green-800"></div>
            </div>

            {/* Portrait Section - Option B: Architectural Offset */}
            <div className="relative z-10 mb-12">
                <div className="relative w-[350px] h-[450px]">
                    {/* Hard Shadow / Offset Background */}
                    <div className="absolute top-5 left-5 w-full h-full bg-nicarb-900 z-0"></div>
                    
                    {/* Image */}
                    <img 
                        src={imageSrc} 
                        alt={name} 
                        className="relative z-10 w-full h-full object-cover object-top shadow-sm"
                    />
                </div>
            </div>

            {/* Text Information */}
            <div className="relative z-10 w-full max-w-3xl">
                <div className="bg-nicarb-900 text-white py-8 px-10 rounded-lg shadow-xl border-b-4 border-nicarb-500 text-center">
                    {honorific && <p className="text-sm uppercase tracking-[0.3em] text-nicarb-300 mb-3 font-medium">{honorific}</p>}
                    <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4 tracking-wide text-white">
                        {name} {suffix && <span className="text-xl align-top text-nicarb-400 ml-2">{suffix}</span>}
                    </h2>
                    <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-nicarb-400 to-transparent mx-auto my-4"></div>
                    <div className="text-base md:text-lg font-medium uppercase tracking-widest leading-relaxed text-nicarb-100">
                        {title}
                    </div>
                </div>
            </div>
        </div>
        <Footer pageNumber={pageNumber} />
    </Page>
  );

  const SinglePageProfile = ({
    imageSrc, 
    name, 
    title, 
    bio,
    pageNumber,
    honorific = "Keynote Speaker",
    suffix = ""
  }: { 
    imageSrc: string; 
    name: string; 
    title: React.ReactNode; 
    bio: React.ReactNode;
    pageNumber: string;
    honorific?: string;
    suffix?: string;
  }) => {
    // Safety valve logic for font size
    // We'll use a slightly smaller base size to ensure fit, as requested
    return (
    <Page className="bg-white overflow-hidden border-t-8 border-b-8 border-nicarb-900 flex flex-col h-full">
        {/* Top 35%: Photo */}
        <div className="h-[35%] w-full relative bg-nicarb-50 flex items-center justify-center p-4 border-b-4 border-nicarb-500">
             <div className="absolute inset-0 z-0 opacity-10">
                <div className="absolute inset-0 bg-gradient-to-b from-nicarb-900/10 to-transparent"></div>
            </div>
            
            <div className="relative z-10 h-full aspect-[3/4]">
                 {/* Hard Shadow / Offset Background */}
                 <div className="absolute top-4 left-4 w-full h-full bg-nicarb-900 z-0"></div>
                 
                 <img 
                    src={imageSrc} 
                    alt={name} 
                    className="relative z-10 w-full h-full object-cover object-top shadow-sm"
                />
            </div>
        </div>

        {/* Middle 10%: Name & Title */}
        <div className="min-h-[10%] w-full bg-nicarb-900 text-white flex flex-col items-center justify-center py-4 px-8 text-center relative z-20 shadow-lg shrink-0">
             {honorific && <p className="text-[10px] uppercase tracking-[0.3em] text-nicarb-300 mb-1 font-medium">{honorific}</p>}
             <h2 className="text-2xl md:text-3xl font-bold font-serif tracking-wide text-white mb-1">
                {name} {suffix && <span className="text-lg text-nicarb-400 ml-1">{suffix}</span>}
             </h2>
             <div className="w-16 h-0.5 bg-nicarb-400 my-1"></div>
             <div className="text-sm font-medium uppercase tracking-widest text-nicarb-100 leading-tight">
                {title}
             </div>
        </div>

        {/* Bottom 55%: Biography */}
        <div className="flex-1 w-full bg-white p-8 text-[11px] text-justify text-gray-800 leading-relaxed overflow-hidden flex flex-col">
             <div className="h-full overflow-y-auto">
                {bio}
             </div>
        </div>
        
        <Footer pageNumber={pageNumber} />
    </Page>
    );
  };


  const SessionPage = ({ 
    number, 
    title, 
    panelists, 
    moderator,
    pageNumber
  }: { 
    number: string; 
    title: string; 
    panelists: { name: string; bio: string; imageSrc: string }[]; 
    moderator?: { name: string; bio: string; imageSrc: string };
    pageNumber: string;
  }) => (
    <Page className="p-8">
        <div className="border-b-4 border-nicarb-500 mb-8 pb-2">
            <h2 className="text-xl font-bold text-nicarb-400 uppercase tracking-widest mb-1">Plenary Session {number}</h2>
            <h1 className="text-2xl font-bold text-nicarb-900 font-serif leading-tight">{title}</h1>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8">
            {panelists.map((p, i) => (
                <div key={i} className="flex gap-4 items-start">
                    <div className="w-24 h-32 bg-gray-200 flex-shrink-0 border border-nicarb-200 shadow-sm overflow-hidden">
                        <img src={p.imageSrc} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-nicarb-900 mb-1 leading-tight">{p.name}</h3>
                        <p className="text-xs text-gray-600 text-justify leading-snug">{p.bio}</p>
                    </div>
                </div>
            ))}
        </div>

        {moderator && (
            <div className="mt-6 bg-nicarb-50 p-4 rounded-lg border border-nicarb-100">
                <div className="flex gap-4 items-start">
                     <div className="w-24 h-32 bg-gray-200 flex-shrink-0 border border-nicarb-200 shadow-sm overflow-hidden">
                        <img src={moderator.imageSrc} alt={moderator.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-sm font-bold text-nicarb-900">{moderator.name}</h3>
                            <span className="px-2 py-0.5 bg-nicarb-500 text-white text-[9px] font-bold uppercase tracking-wider rounded-sm">Moderator</span>
                        </div>
                        <p className="text-xs text-gray-600 text-justify leading-snug">{moderator.bio}</p>
                    </div>
                </div>
            </div>
        )}
        <Footer pageNumber={pageNumber} />
    </Page>
  );

  return (
    <div className="bg-gray-100 min-h-screen font-sans text-gray-900 py-8 print:py-0 print:bg-white relative">
      
      {/* Download/Print Button */}
      <button 
        onClick={() => window.print()}
        className="fixed bottom-8 right-8 z-50 bg-nicarb-900 text-white px-6 py-3 rounded-full shadow-2xl hover:bg-nicarb-700 transition-all flex items-center gap-2 font-bold no-print border-2 border-nicarb-400"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
        Download PDF
      </button>
      
      {/* Page 1: Cover Page */}
      <CoverPage />

      {/* Page 01: Presidential Portrait */}
      <PortraitPage 
        imageSrc="/attendee-images/Bola_Tinubu_portrait.jpg"
        name="BOLA AHMED TINUBU"
        suffix="GCFR"
        title={<>President, Commander-in-Chief of the Armed Forces<br/>Federal Republic of Nigeria</>}
        pageNumber="01"
      />

      {/* Page 02: Governor of Lagos State */}
      <PortraitPage 
        imageSrc="/Babajide-Sanwo-olu.jpg"
        name="MR BABAJIDE OLUSOLA SANWO-OLU"
        title="Governor of Lagos State"
        pageNumber="02"
      />

      {/* Page 03: UNCITRAL Secretary General */}
      <SinglePageProfile
        imageSrc="/attendee-images/ANNA JOUBIN-BRET.png"
        name="ANNA JOUBIN-BRET"
        honorific="Keynote Speaker"
        title="Secretary, United Nations Commission on International Trade Law (UNCITRAL)"
        bio="Ms. Anna Joubin-Bret is the Secretary of the United Nations Commission on International Trade Law (UNCITRAL) and Director of the International Trade Law Division in the UN Office of Legal Affairs. Appointed in 2017, she brings over three decades of experience in international investment law, arbitration, and dispute resolution. Before joining UNCITRAL, Ms. Joubin-Bret practised law in Paris, where she specialised in investment treaty law and investor–state dispute settlement (ISDS), acting as counsel, arbitrator, mediator, and conciliator in numerous proceedings under ICSID, UNCITRAL, and ICC rules. From 1996 to 2011, she served as Senior Legal Adviser at the United Nations Conference on Trade and Development (UNCTAD), where she advised governments on international investment agreements and sustainable development policy. She has authored and edited several leading publications, including Reform of Investor-State Dispute Settlement: In Search of a Roadmap (2015), and has been a key voice in the global dialogue on ISDS reform, transparency, and balancing investor protection with State sovereignty. Under her leadership, UNCITRAL has advanced initiatives to modernise international trade law frameworks and strengthen multilateral cooperation. Ms. Joubin-Bret is widely regarded as one of the foremost authorities on investment arbitration and trade law reform worldwide."
        pageNumber="03"
      />

      {/* Page 04: Attorney General */}
      <SinglePageProfile
        imageSrc="/attendee-images/PRINCE LATEEF FAGBEMI SAN.jpeg"
        name="PRINCE LATEEF FAGBEMI"
        suffix="SAN"
        honorific="Keynote Speaker"
        title="Attorney-General of the Federation and Minister of Justice"
        bio={
            <>
                <p className="mb-3">Lateef Olasunkanmi Fagbemi, Senior Advocate of Nigeria (SAN), is a distinguished legal practitioner with an illustrious career spanning over three decades. He began his academic journey at the University of Jos, where he earned his LL.B degree between 1981 and 1984. Following his mandatory one-year legal training at the Nigerian Law School in Lagos (1984-1985), he was called to the Nigerian Bar in August 1985.</p>
                <p className="mb-3">Pursuing further education, Mr. Fagbemi obtained a Master’s Degree in Law from Obafemi Awolowo University in 1987. His professional career was launched at the esteemed Emmanuel Chambers (Afe Babalola & Co.) in Ibadan, where he served as a Youth Corp member and subsequently as a pupil counsel under the mentorship of Aare Afe Babalola SAN.</p>
                <p className="mb-3">In 1996, at just 10 years at the Bar, Mr. Fagbemi attained the prestigious rank of Senior Advocate of Nigeria, a remarkable achievement that set him apart as a trailblazer in the legal field. In 2000, he founded his law firm, Temitope Chambers (Lateef Fagbemi & Co.), which has since grown to be recognized as one of Nigeria’s leading law firms.</p>
                <p className="mb-3">As both an advocate and arbitrator, Mr. Fagbemi has made significant contributions to the legal profession. He is a Fellow of several esteemed institutions, including the Chartered Institute of Arbitrators (UK), the Chartered Institute of Arbitrators (Nigeria), and the Nigerian Institute of Advanced Legal Studies (FNIALS). Additionally, he is a respected member of the London Court of International Arbitration.</p>
                <p className="mb-3">Mr. Fagbemi’s literary contributions include his role as a contributor to “Law of Evidence in Nigeria” by Aare Afe Babalola and as an editor of “A Diamond at the Bar: A Chronicle of Lessons and Values from the Life of Aare Babalola.”</p>
                <p className="mb-3">As a staunch advocate for Justice Sector Reforms, Mr. Fagbemi has significantly advanced Nigerian jurisprudence, with numerous landmark decisions to his credit. He also served as a prosecutor for the Independent Corrupt Practices and Other Related Offenses Commission (ICPC) and was the Chairman of the Governing Council of Yaba College of Technology (Yabatech) from 2017 to 2023.</p>
                <p className="mb-3">On August 21, 2023, Mr. Fagbemi was appointed as the 24th Attorney-General of the Federation and Minister of Justice by President Bola Ahmed Tinubu.</p>
                <p>Beyond his professional achievements, Mr. Fagbemi is a devoted family man who cherishes spending quality time with his loved ones.</p>
            </>
        }
        pageNumber="04"
      />

      {/* Page 05: Keynote Speaker (African Series) */}
      <SinglePageProfile
        imageSrc="/attendee-images/image87.jpg"
        name="HON. DORCAS ODUOR"
        honorific="Keynote Speaker (African Series)"
        title="Attorney-General of the Republic of Kenya"
        bio="Dorcas Oduor, the Attorney General of the Republic of Kenya, is a distinguished legal professional with over three decades of experience in public service and criminal justice reform. Prior to her appointment as Attorney General, she served as Secretary, Public Prosecutions, and Principal Deputy to the Director of Public Prosecutions (DPP), where she played a pivotal role in shaping Kenya’s prosecutorial and justice systems. A graduate of the University of Nairobi with a Master’s degree in International Conflict Management and an LL.B in Law, Dorcas Oduor has been instrumental in designing and implementing key prosecutorial and institutional reforms. She led the development of the Decision to Charge Guidelines, a landmark framework that enhanced transparency, accountability, and prosecutorial discretion in Kenya. Throughout her career, she has chaired and participated in numerous national task forces and law reform committees, contributing to the development of critical legislation, including the Proceeds of Crime and Anti-Money Laundering Act (POCAMLA). Her commitment to justice, integrity, and institutional strengthening has earned her several national honours, including the Elder of the Order of the Burning Spear (EBS) and the prestigious title of Senior Counsel (SC). Dorcas continues to inspire as a transformative leader in Kenya’s legal and governance landscape."
        pageNumber="05"
      />

      {/* Page 06: Wang Chengjie & NBA President */}
      <Page className="bg-white overflow-hidden border-t-8 border-b-8 border-nicarb-900">
        <div className="flex-1 flex flex-col p-8 relative">
            {/* Background Flags Effect (Subtle) */}
            <div className="absolute inset-0 z-0 opacity-5">
                <div className="absolute inset-0 bg-gradient-to-r from-green-800 via-white to-green-800"></div>
            </div>

            <div className="relative z-10 flex flex-col h-full justify-center gap-8">
                
                {/* Wang Chengjie */}
                <div className="flex items-center gap-8 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                    <div className="w-48 h-56 flex-shrink-0 border-2 border-nicarb-900 p-1 bg-white shadow-md">
                        <img
                            src={wangChengjieProfile?.profilePictureUrl || "/attendee-images/Wang Chengjie.jpg"}
                            alt="Wang Chengjie"
                            className="w-full h-full object-cover object-top"
                        />
                    </div>
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold text-nicarb-900 font-serif mb-2">MR. WANG CHENGJIE</h2>
                        <div className="w-16 h-1 bg-nicarb-500 mb-3"></div>
                        <p className="text-gray-700 font-medium uppercase tracking-wide text-sm leading-relaxed">
                            Vice Chairman and Secretary-General<br/>
                            China International Economic and Trade Arbitration Commission (CIETAC)
                        </p>
                        <p className="text-xs text-gray-600 text-justify leading-snug mt-3">
                            Mr. Wang Chengjie, who is the Vice Chairman and Secretary-General of China International Economic and Trade Arbitration Commission (CIETAC), Vice Chairman and Secretary-General of Arbitration Center Across the Straits (ACAS), President of Asian Domain Name Dispute Resolution Centre (ADNDRC), Committee member of Asia Pacific Regional Arbitration Group (APRAG) and Vice Chairman of China Maritime Arbitration Commission (CMAC). He is also arbitrator of many domestic and international arbitration institutes, mediator of mediation institutes including China Chamber of International Commerce, he has a rich experience in the field of dispute resolution for about 30 years.
                        </p>
                    </div>
                </div>

                {/* NBA President */}
                <div className="flex items-center gap-8 bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex-row-reverse text-right">
                    <div className="w-48 h-56 flex-shrink-0 border-2 border-nicarb-900 p-1 bg-white shadow-md">
                        <img 
                            src="/attendee-images/NBA-President-Mazi-Afam-Osigwe.jpeg" 
                            alt="Mazi Afam Osigwe" 
                            className="w-full h-full object-cover object-top"
                        />
                    </div>
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold text-nicarb-900 font-serif mb-2">MAZI AFAM OSIGWE <span className="text-lg text-nicarb-600">SAN, FCIArb (UK)</span></h2>
                        <div className="w-16 h-1 bg-nicarb-500 mb-3 ml-auto"></div>
                        <p className="text-gray-700 font-medium uppercase tracking-wide text-sm leading-relaxed">
                            President<br/>
                            Nigerian Bar Association (NBA)
                        </p>
                        <p className="text-xs text-gray-600 text-justify leading-snug mt-3">
                            Mazi Afam Josiah Osigwe, SAN, is a distinguished legal practitioner, arbitrator, and the 32nd President of the Nigerian Bar Association (NBA), having assumed office in August 2024. A quintessential "Bar Man," he is renowned for his vast experience in legal practice and his longstanding commitment to the advancement of the legal profession in Nigeria. He graduated from the University of Nigeria, Enugu Campus, with a Bachelor of Laws (LL.B) in 1997 and was called to the Nigerian Bar in 1999. Demonstrating a commitment to continuous learning, he holds two Master of Laws (LL.M) degrees: one from the University of Jos (2010) and another in Transnational Commercial Practice from the Centre for International Legal Studies, Austria (in collaboration with Lazarski University, Poland). Mazi Osigwe began his legal career at the chambers of Chike Chigbue & Co. in Abuja. In 2002, he founded Law Forte, a full-service law firm where he serves as Senior Partner. His practice expertise spans Corporate and Commercial Law, Banking, Intellectual Property, Litigation, and Financial Crimes defense. He was appointed a Notary Public in 2006, became a Fellow of the Chartered Institute of Arbitrators (UK) in 2011, and was elevated to the prestigious rank of Senior Advocate of Nigeria (SAN) in December 2020. Prior to his election as President, Mazi Osigwe served the Bar in numerous critical capacities: General Secretary of the NBA (2014–2016), Chairman, NBA Abuja Branch (Unity Bar), and Life Bencher, serving on the Body of Benchers. He is widely recognized for his advocacy regarding the welfare of lawyers, pro bono representation for the indigent, and sports development within the legal community.
                        </p>
                    </div>
                </div>

            </div>
        </div>
        <Footer pageNumber="06" />
      </Page>

      {/* Page 07: Governing Council */}
      <GoverningCouncilPage />

      {/* Page 09: Schedule Day 1 - Part 1 */}
      <Page className="p-12">
        <div className="text-sm">
            <Day1SchedulePart1 />
        </div>
        <Footer pageNumber="10" />
      </Page>

      {/* Page 10: Schedule Day 1 - Part 2 */}
      <Page className="p-12">
        <div className="text-sm">
            <Day1SchedulePart2 />
        </div>
        <Footer pageNumber="11" />
      </Page>

      {/* Page 11: Schedule Day 2 */}
      <Page className="p-12">
        <div className="text-sm">
            <Day2Schedule />
        </div>
        <Footer pageNumber="12" />
      </Page>

      {/* Page 08: Welcome Address */}
      <WelcomeAddressPage />

      {/* Page 09: Opening Remarks */}
      <OpeningRemarksPage />

      {/* Page 12: Session 1 */}
      <SessionPage 
        number="One"
        title="STRENGTHENING INSTITUTIONAL ARBITRATION AND ADR IN AFRICA: CHARTING A NEW PATH"
        pageNumber="12"
        panelists={[
            {
                name: "HON. JUSTICE AISHA MOHAMMED USMAN",
                imageSrc: "/attendee-images/image99.png",
                bio: "Hon. Justice Aisha Mohammed Usman, born on 21 December 1962 in Jos, is the first female Chief Judge of Nasarawa State, appointed in 2020. A graduate of Ahmadu Bello University, Zaria, and the Nigerian Law School, Lagos, she has held several pioneering positions, including Director of Public Prosecutions, the first female Solicitor-General and Permanent Secretary of the Ministry of Justice, and Clerk of the State House of Assembly. Renowned for her transformative leadership, she has driven the digitalisation and modernisation of the Nasarawa State Judiciary to global standards. Justice Usman is an active member of numerous legal associations and is married."
            },
            {
                name: "PROF. BANKOLE ADEKUNLE AKINTOYE SODIPO, SAN, FCArb",
                imageSrc: "/attendee-images/image104.png",
                bio: "Prof. Bankole Adekunle Akintoye Sodipo, SAN, FCArb, is a professor of law and former dean of the School of Law and Security Studies at Babcock University, Nigeria. A Fellow of the Nigerian Institute of Chartered Arbitrators and member of the ICC Arbitration and ADR Commission, he serves as counsel, mediator, and arbitrator in complex commercial disputes. He convenes the African Arbitration Day Conference in collaboration with Queen Mary University of London and the British Institute of International and Comparative Law. His research and teaching focus on arbitration, mediation, intellectual property, and energy law, with visiting fellowships at Queen Mary University and BIICL."
            },
            {
                name: "JAMES CLANCHY",
                imageSrc: "/attendee-images/image102.png",
                bio: "James Clanchy, FCIArb is a full-time arbitrator and an associate member of Six Pump Court chambers in London. He is a Full Member of the London Maritime Arbitrators Association (LMAA) and was its Honorary Secretary 2021 - 2022. A solicitor in England & Wales (admitted 1990, non-practising since 2019), James was also an avocat at the Paris bar 1994 - 2008. He spent 20 years as a commercial disputes lawyer with Withers, Holman Fenwick Willan, and Stephenson Harwood. He was the Registrar and Deputy Director-General of the London Court of International Arbitration (LCIA) from 2008 to 2012."
            },
            {
                name: "ISHAKA MUDI DIKKO, SAN",
                imageSrc: "/attendee-images/image109.png",
                bio: "Ishaka Mudi Dikko, SAN, is the Principal Partner at M.I. Dikko & Associates. He has appeared in numerous cases before Nigeria's Superior Courts of Record, with several reported judgments to his credit. He holds an LL.B from Ahmadu Bello University, an LL.M, and a B.L from the Nigerian Law School. Elevated to the rank of Senior Advocate of Nigeria in 2018, he achieved this distinction within 12 years of call. His practice areas include corporate law, constitutional law, election petitions, and criminal litigation. He is a member of the NBA, AFBA, IBA, and CILRM, and has held leadership roles in the NBA Lafia Branch."
            }
          
        ]}
        moderator={{
            name: "PROF. IKE EHIRIBE",
            imageSrc: "/attendee-images/image26.png",
            bio: "High Chief (Professor) Ike Ehiribe is a Barrister, Chartered Arbitrator, Adjudicator, Expert Determiner, and Accredited Mediator, and the Founder of Ike Ehiribe & Co. (International Lawyers & Dispute Resolvers) in Nigeria. Called to the Nigerian Bar in 1982 and the Bar of England & Wales (Lincoln’s Inn) in 1996, he holds an Executive Certificate in Negotiation from the University of Oxford. A full-time international arbitrator, he serves on panels of ICC, WIPO, CAS, SIAC, HKIAC, and CAfA. A Visiting Professor and Fellow at the Centre for International Legal Studies, he has also chaired CIArb’s ADR Committee in London."
        }}
      />

      {/* Page 13: Session 2 */}
      <SessionPage 
        number="Two"
        title="EFFECTIVE MANAGEMENT AND RESOLUTION OF DISPUTES IN THE ENERGY, OIL & GAS SECTORS"
        pageNumber="13"
        panelists={[
            {
                name: "PROF. YINKA OMOROGBE, SAN",
                imageSrc: "/attendee-images/image106.png",
                bio: "Prof. Yinka Omorogbe, SAN, is a distinguished scholar and practitioner of energy law and policy. A former Research Professor at the Nigerian Institute of Advanced Legal Studies, she has taught at the Universities of Benin, Lagos, and Ibadan. She served as Attorney General of Edo State (2017–2020) and Legal Adviser to the NNPC (2009–2011). Prof. Omorogbe founded EtinPower Limited, a clean energy company promoting sustainable development. A Harvard Advanced Leadership Fellow (2021), she has contributed to major petroleum reforms and is President of the Nigerian Society of International Law. She is a Fellow of several notable professional institutes."
            },
            {
                name: "ENGR. DR. FELICIA AGUBATA, FNSE",
                imageSrc: "/attendee-images/image114.png",
                bio: "Engr. Dr. Felicia Nnenna Agubata, Ph.D, FNSE, is a distinguished Electrical and Electronics Engineer and Deputy General Manager, Nigerian Airspace Management Agency (NAMA). A Fellow and Vice President of the Nigerian Society of Engineers, she is the 15th President of APWEN and a UN-UNITAR Global Diplomacy Fellow (Class of 2024). A passionate STEM and gender inclusion advocate, she leads the SheEngineer initiative, empowering girls across Nigeria through scholarships and science labs. A multi-award-winning professional, she has received recognitions from NSE, NIWE, and the Royal Academy of Engineering. She is celebrated globally as one of 2025’s Ascent 100 Top Career Women in Africa."
            },
            {
                name: "DR. JOSEPH ADEBOLA TOLORUNSE",
                imageSrc: "/attendee-images/image111.png",
                bio: "Dr. Joseph Adebola Tolorunse, PhD, is a distinguished legal expert with over three decades of experience in Nigeria’s oil and gas industry. He serves as Authority Secretary and Legal Adviser to the Board of the Nigerian Midstream and Downstream Petroleum Regulatory Authority (NMDPRA). A former Deputy Director and Head of Legal at the defunct DPR and Legal Adviser at NUPRC, he has led major regulatory reforms and contributed to landmark legislation, including the Deep Offshore Act Amendment (2019). A Dundee-trained scholar and published author, Dr. Tolorunse is globally recognised for his expertise in petroleum law, governance, and dispute resolution."
            },
            {
                name: "NGOZI EKEOMA",
                imageSrc: "/attendee-images/image113.jpg",
                bio: "Mrs. Ngozi Ekeoma is a seasoned lawyer, accomplished entrepreneur, and Group Managing Director of the Nepal Group of Companies, with thriving interests in oil and gas, logistics, manufacturing, power, and agriculture. A Harvard Business School alumna, she has served on numerous corporate boards and leads several subsidiaries including Nepal Energies and Quest Shipping. Born in Igbere, Abia State, she holds multiple law degrees from the University of Lagos. A celebrated philanthropist, she founded the Pa. Anyaso Skill Acquisition Centre and the Ngozi Ekeoma Foundation, empowering thousands through training, scholarships, and community projects. She is married and blessed with four children and three grandchildren."
            }
        ]}
        moderator={{
            name: "DR. ERIMMA GLORIA ORIE",
            imageSrc: "/attendee-images/image27.png",
            bio: "Dr. Orie, former Head of the Department of Private and Property Law, National Open University of Nigeria, teaches Environmental Law, Oil and Gas Law, ADR, and Intellectual Property Law. She holds two Ph.D. degrees in Law and has published over fifty-five peer-reviewed articles and book chapters. A participant in several international conferences, including the UN COP on climate change, she was recognised as the Best Researcher in her Faculty (2021–2024). A Fellow of NICArb and the Association of Environmental Lawyers of Nigeria, Dr. Orie is the Chairperson of NICArb Abuja Branch and the 2025 Conference Content and Programme Committee."
        }}
      />

      {/* Page 14: Session 3 */}
      <SessionPage 
        number="Three"
        title="CONSTRUCTION AND INFRASTRUCTURE INVESTMENT DISPUTES"
        pageNumber="14"
        panelists={[
            {
                name: "AHMED ABDEL-HAKAM",
                imageSrc: "/attendee-images/image116.png",
                bio: "Ahmed Abdel-Hakam is a Partner at Volterra Fietta in London, a Solicitor-Advocate before the Higher Courts of England & Wales, and a French Avocat. He serves on the Dispute Resolution Committee of the Law Society of England & Wales and co-chairs the Dispute Resolution Section of the African Society of International Law. He is also a member of the International Law Committee of the New York City Bar Association. Ahmed represents States and investors in investment treaty arbitrations before ICSID and the PCA and has appeared before the ICJ, CJEU, and ECHR, as well as in ICC and LCIA proceedings across Europe."
            },
            {
                name: "KOLA AWODEIN, SAN",
                imageSrc: "/attendee-images/image119.png",
                bio: "Kola Awodein, SAN, is the Founding Partner of Kola Awodein & Co., with offices in Lagos, Abuja, and Port Harcourt. Called to the Nigerian Bar in 1978 and elevated to the rank of Senior Advocate of Nigeria in 1999, he specialises in Commercial, Constitutional, and Real Estate Law. Mr. Awodein has advised major institutions, including the Central Bank of Nigeria and the World Bank, and played key roles in the Nigerian Banking Sector Reform Programme and the establishment of AMCON. A Fellow of several professional institutes, he is also a Notary Public, distinguished lecturer, and internationally recognised advocate and arbitrator."
            },
            {
                name: "VIRGINIE COLAIUTA",
                imageSrc: "/attendee-images/image120.png",
                bio: "Virginie Colaiuta is a Partner at LMS Legal LLP in London with over 25 years of experience as counsel, advocate, and arbitrator in international arbitration, particularly in construction, energy, aerospace, and defence projects. She is admitted to practise in England and Wales, New York, and France, and holds a law degree from Italy. Virginie is a Visiting Fellow at King’s College London’s Centre of Construction Law and Dispute Resolution, where she teaches investment treaty protection and conflict of laws. She currently serves as Co-Chair of the International Construction Projects Committee of the International Bar Association."
            },
            {
                name: "MARK HAMMICK",
                imageSrc: "/attendee-images/image121.png",
                bio: "Mark began his career in 1982 as a Site Quantity Surveyor and became a Director at Kingsbourne in 1994. He has evaluated variations and claims on major projects, including dams, mining, roads, power plants, and harbours across Australia, Africa, Europe, the Middle East, and Asia. He prepares claims for adjudication, mediation, and arbitration and frequently serves as an expert witness on claim quantification in various forums across Australia and Africa. Mark has also acted as a single-member and chairperson/member of three-person Dispute Adjudication and Avoidance Boards (DABs/DAABs) on numerous infrastructure projects throughout sub-Saharan Africa."
            },
            {
                name: "NGO-MARTINS OKONMAH",
                imageSrc: "/attendee-images/image122.png",
                bio: "Ngo-Martins is a Partner in the Dispute Resolution practice at Aluko & Oyebode and heads the firm’s Construction and Engineering Practice. A skilled litigator and arbitration lawyer, he has expertise in construction, energy, oil & gas, shipping, and aviation law. He has acted as counsel and arbitrator in LCIA, UNCITRAL, and ICC arbitrations seated in Nigeria, London, Zurich, and Miami. He advises on FIDIC, NEC, JCT, and bespoke EPC/EPCM contracts across various sectors. Founder and Executive Director of the Africa Construction Law initiative, he is recognised by The Legal 500 (EMEA) for his expertise and leadership in arbitration and construction law."
            }
        ]}
        moderator={{
            name: "WINNIFRED OLANIPEKUN",
            imageSrc: "/attendee-images/image28.png",
            bio: "Winnifred is the Managing Partner at Esher & Makarios and a member of the firm’s Policy Advisory and Dispute Resolution Groups. Her expertise spans Arbitration, Human Rights, Environmental Law, and Commercial Litigation. She holds an LL.B from Igbinedion University, a Postgraduate Diploma in Law from the University of London, and is called to the Nigerian Bar. Winnifred edits The Pivot, a newsletter on family rights and professional development for young lawyers. She is a Fellow of the Chartered Institute of Management Consultants and a Certified Management Consultant, and a member of the NBA, NICArb, IBA, and BIICL."
        }}
      />

      {/* Page 15: Session 4 */}
      <SessionPage 
        number="Four"
        title="CROSS-BORDER LENDING AND DEBT RECOVERY: INSTITUTIONAL ARBITRATION IN BANKING, FINANCE, AND FINTECH DISPUTES"
        pageNumber="15"
        panelists={[
            {
                name: "NOSAKHARE AGUEBOR",
                imageSrc: "/attendee-images/image123.png",
                bio: "Nosakhare Aguebor is an Associate Vice President and Senior Legal Counsel at the Africa Finance Corporation (AFC), a leading pan-African multilateral development finance institution. Before joining AFC in 2019, he was a Senior Associate and Team Lead of the Banking, Finance, and Projects Practice at G. Elias. He previously worked with the African Export-Import Bank in 2006 and 2011. With over 15 years of experience in corporate and project finance, capital markets, and mergers and acquisitions (M&A) across 20 African countries, Nosakhare holds an LLM in International Trade Law (Distinction) and an MPhil in Development Finance. He was named a “Rising Star” and “Next Generation Partner” by IFLR1000 and Legal 500."
            },
            {
                name: "ADEKUNLE OLAOFE",
                imageSrc: "/attendee-images/image124.png",
                bio: "Adekunle Olaofe is a seasoned legal professional with over 15 years of post-call experience spanning fintech, corporate governance, commercial law, litigation, and alternative dispute resolution. He has held key legal and leadership roles at Qrios Networks Limited and VFD Group, bringing deep expertise in multinational and financial sector operations. Currently, he serves as Senior Manager at Flutterwave, where he leads legal support for the company’s global expansion and operations. His work focuses on regulatory compliance, risk management, and strategic dispute resolution, ensuring Flutterwave’s continued growth and adherence to international legal and regulatory standards."
            },
            {
                name: "JACKWELL FERIS",
                imageSrc: "/attendee-images/image125.jpg",
                bio: "Jackwell Feris is a Director in Cliffe Dekker Hofmeyr’s Dispute Resolution Practice and Sector Head for Industrials, Manufacturing & Trade. With over 18 years’ experience, he has represented governments, state-owned entities, multilaterals, and private clients in complex disputes across oil and gas, mining, energy, infrastructure, and government sectors. A leading arbitration practitioner, he handles major international commercial and investment arbitrations and contributes actively to arbitration capacity building in Africa. He lectures on international arbitration, serves on key committees including ICC South Africa and AFSA International, and is consistently recognised by Best Lawyers, Legal 500, and Chambers Global for dispute resolution excellence."
            },
            {
                name: "MICHAEL OTU",
                imageSrc: "/attendee-images/image86.png",
                bio: "Michael Osilama Otu is the Company Secretary and General Counsel of Zenith Bank Plc, a position he has held since 1997. Called to the Nigerian Bar in 1993, he holds an LL.M from the University of Lagos and brings over 30 years of expertise in banking law, corporate governance, and compliance. A Fellow of the Nigerian Institute of Chartered Arbitrators, he is a member of several professional bodies, including the NBA, IBA, and Institute of Directors. He has participated in executive programmes at Harvard, INSEAD, Euromoney Singapore, and Lagos Business School, and has advised on multi-billion-dollar syndicated facilities."
            }
        ]}
        moderator={{
            name: "TAIWO OGBARA",
            imageSrc: "/attendee-images/image29.png",
            bio: "Taiwo Ogbara is a dispute resolution specialist with over a decade of experience in commercial litigation, arbitration, insolvency, and enforcement proceedings. He leads the Commercial Litigation & Dispute Resolution Practice at Jackson, Etti & Edu and serves as Deputy Sector Head for Energy & Infrastructure. Taiwo has acted as both counsel and arbitrator in high-value disputes, including serving on a three-member tribunal with two Senior Advocates of Nigeria. A member of NICArb, ICMC, BRIPAN, and INSOL International, he is known for his commercial acumen, mentorship, and contributions to advancing arbitration and ADR in Nigeria."
        }}
      />

      {/* Page 16: Young NICArb */}
      <SessionPage 
        number="Young NICArb"
        title="EARLY RISER SESSION: THE ROLE OF YOUNG ARBITRATORS IN PROMOTING ADR AWARENESS"
        pageNumber="16"
        panelists={[
            {
                name: "TOHEEB AMUDA",
                imageSrc: "/attendee-images/image88.png",
                bio: "Toheeb is an Associate at Aluko & Oyebode and an experienced dispute resolution lawyer with a focus on litigation, international, domestic, and investor-state arbitration. He holds an LL.M in International Business Law (Distinction) from The University of Law, London. He has participated in numerous commercial and investment arbitrations under leading institutional rules, including ICSID, LCIA, ICC, DIAC, AAA/ICDR, and RCICAL, serving as counsel and tribunal secretary. A passionate mentor, Toheeb coaches university teams in international arbitration moots and serves on the Executive Committee of the Lagos Court of Arbitration - Young Arbitrators Network (LCA-YAN). He was named Young Arbitration Practitioner of the Year at the 2024 Africa Arbitration Awards."
            },
            {
                name: "LATIFAT HAMDALAT HASSAN",
                imageSrc: "/attendee-images/image90.png",
                bio: "Latifat Hamdalat Hassan is a legal practitioner and Chartered Arbitrator with diverse experience in litigation, compliance, and dispute resolution. A graduate of Ahmadu Bello University, Zaria, she was called to the Nigerian Bar in 2017. She has worked with Falana & Falana's Chambers, Abuja, and St. Christopher's Chambers (Oyiboka & Co.), Port Harcourt, handling complex legal matters with precision. Latifat also served as Control and Compliance Officer at Addy Finance and Investment Ltd. A seasoned writer and editor, she is the former Young NICArb Representative of the Abuja Branch, and is passionate about excellence, ethics, leadership, and continuous professional development."
            },
            {
                name: "ABASIEMEDIONG ETUK, MCArb",
                imageSrc: "/attendee-images/image91.png",
                bio: "Abasiemediong Etuk, MCArb, is a Senior Associate at KENNA, specialising in Dispute Resolution and ADR, Capital Markets, and Corporate Governance & Regulatory Compliance. Her dispute resolution experience spans oil spill litigation, contract breaches, labour disputes, shareholder actions, cross-border arbitration, and enforcement of fundamental rights. She has served as a tribunal secretary in both international and domestic arbitrations. With a strong record in managing complex legal matters, she brings deep insight into industry-specific challenges and negotiation dynamics. Abasiemediong also advises public and private sector clients, both local and international, on corporate governance, regulatory compliance, and best practice implementation."
            },
            {
                name: "FESTUS OGUN",
                imageSrc: "/attendee-images/Festus Ogun.jpeg",
                bio: "Festus Ogun is a Partner at FOLEGAL, a premier Nigerian disputes resolution Law Firm based in Lagos and he heads the litigation, arbitration and alternative dispute resolution team of the firm. He routinely appears before high courts, industrial courts, appellate courts, and arbitral tribunals. He handles courtroom disputes and arbitration work related to labour and employment, banking and finance, energy and oil and gas, shipping and maritime, electoral and constitutional matters, and general contracts. The Firm, under is leadership, recently launched FOLEGAL Mediation Centre which serves as a hub for fast, amicable and efficient resolution of commercial disputes. Beyond his dispute resolution work, Festus is the co-founder of Campaign for Justice Reform Initiative, a nonprofit advocating for justice system reforms, access to justice, and sustainable development in Nigeria."
            }
        ]}
        moderator={{
            name: "GIDEON EDEM",
            imageSrc: "/attendee-images/image30.png",
            bio: "Gideon is an Associate in the Governance, Risk, and Compliance team at Aluko & Oyebode and Chairman of the Young Lawyers Forum, NBA Lagos Branch. His practice covers corporate governance, regulatory compliance, ESG, and data protection. He advises multinational clients on compliance frameworks, investigations, and dispute resolution strategies, including regulatory and arbitral proceedings. With experience in white-collar crimes, employee misconduct, and corporate investigations, Gideon provides strategic insight into how compliance breaches evolve into disputes. A Designate Compliance Professional with the Compliance Institute of Nigeria, he also sits on the boards of e-Lawyer and LawsanAid, promoting innovation in legal practice."
        }}
      />
      
      {/* Page 17: Session 5 */}
      <SessionPage 
        number="Five"
        title="THE CASE FOR INSTITUTIONAL MEDIATION AND COLLABORATION BETWEEN INSTITUTES IN DISPUTE RESOLUTION"
        pageNumber="17"
        panelists={[
            {
                name: "TAT LIM",
                imageSrc: "/attendee-images/image92.png",
                bio: "Tat Lim is an IMI Certified Mediator and Mediation Advocate, currently serving as Chair of the IMI Board of Directors. An international dispute resolution practitioner based in Singapore, he is a founding member of Maxwell Mediators and an accredited mediator and arbitrator with several leading institutions. With nearly 20 years of experience mediating commercial and public interest disputes, Tat is also deeply committed to developing future mediators, training and assessing practitioners globally. A 2017 Weinstein JAMS International Fellow, he chairs the Society of Mediation Professionals (Singapore) and serves on the board of the Singapore Mediation Centre. His work has been recognized by The Legal 500 and Who’s Who Legal: Mediation."
            },
            {
                name: "CAI WEIPING (DENNIS)",
                imageSrc: "/attendee-images/image93.jpg",
                bio: "CAI Weiping (Dennis) is the Deputy Director of the AALCO Hong Kong Regional Arbitration Centre (AALCO-HKRAC), a position he has held since 2022. With over two decades of experience in international arbitration, he has served in senior roles at leading institutions, including Deputy Chief Operating Officer at eBRAM International ODR Centre, Secretary-General of the Asian Domain Name Dispute Resolution Centre, and Assistant Secretary-General of the Hong Kong International Arbitration Centre. An experienced arbitrator, Dennis has decided more than 30 cases involving intellectual property, domain name, and e-commerce disputes, reflecting his deep expertise in technology-related arbitration."
            },
            {
                name: "OLADIMEJI AYOBOBOLA OJO",
                imageSrc: "/attendee-images/image94.png",
                bio: "Oladimeji is a Legal Counsel at the International Center for Settlement of Investment Disputes (ICSID). He is a seasoned advocate, with over a decade of experience in first instance and appellate litigation, commercial and investment arbitration and other forms of dispute resolution across a wide range of industries. At ICSID, Oladimeji manages, and acts as tribunal secretary, in investor-state disputes administered on the basis of the ICSID Convention and its arbitration, conciliation, mediation and additional facility rules."
            },
            {
                name: "ACHERE IBIFURO COLE, FCIArb (UK)",
                imageSrc: "/attendee-images/image95.png",
                bio: "Achere Ibifuro Cole, FCIArb (UK), is the Chief Executive Officer and Director of the Lagos Multi-Door Courthouse (LMDC), Africa's first court-connected ADR Centre. A Barrister and Solicitor of the Supreme Court of Nigeria with over 22 years' experience, she is a leading ADR specialist in mediation, arbitration, restorative justice, and justice reform. She has led judicial transformation projects with IDLO, IDEA, EU, and the British Council across Africa, co-authored Nigeria's first Restorative Justice Manual, and expanded Multi-Door Courthouses nationwide. A Fellow of CIArb (UK) and CEDR Mediator, she sits on several ADR boards and speaks globally on dispute resolution."
            }
        ]}
        moderator={{
            name: "PROF. STEVE ABAYOMI BANK-OLA",
            imageSrc: "/attendee-images/image1.png",
            bio: "Professor Bank-Ola Steve, DSc.TS, PhDTh, PhD(MIS), PhD.Div, PhD(CMA), PhD.B.L, PhD(C.ED), PhD(Sp & Psy), PhD(B.Ethics & HD), EDD.BL, MAOCI, MTP, MACTN, FFCTS, F.Ced-ICCS, is a distinguished Professor of Theology and Human Development. He is a Fellow and Subject Development Expert at the Christian University for Leadership Education and Development, Delaware, USA, and a Faculty Lecturer and member of the Nigerian Institute of Chartered Arbitrators. Professor Steve has served as a visiting Professor and Consultant to numerous Christian universities and theological seminaries in Nigeria and abroad, contributing significantly to faith-based education, leadership, and human development."
        }}
      />

      {/* Page 18: Session 6 */}
      <SessionPage 
        number="Six"
        title="ARBITRATION AND THE COURTS: ENHANCING DOMESTIC AND INTERNATIONAL ARBITRATION/ADR IN AFRICA"
        pageNumber="18"
        panelists={[
            {
                name: "HON. JUSTICE JUMOKE PEDRO",
                imageSrc: "/attendee-images/image96.png",
                bio: "Honourable Justice Jumoke Olusola Pedro obtained her LL.B (Hons) from the University of Lagos in 1980 and was called to the Nigerian Bar in 1981. She joined the Lagos State Judiciary in 1984, rising through the ranks from Magistrate to Chief Registrar before her appointment as a Judge of the High Court of Lagos State in 2001. She currently heads the Commercial and Fast Track Division and serves as Chairman of the Governing Council, Lagos Multi-Door Courthouse. A Fellow of the Chartered Institute of Arbitrators and the Institute of Chartered Mediators and Conciliators, she is also a Certified Mediator."
            },
            {
                name: "HON. JUSTICE XAVIER MBONO",
                imageSrc: "/attendee-images/image20.png",
                bio: "Justice Mbono is a Senior Magistrate and expert in Intellectual Property Law, he has held several key positions within the Ministry of Justice of Cameroon, including Deputy Public Prosecutor, President of various courts, and currently President of the Court of Appeal of the West Region. An accredited OHADA trainer and lecturer at ERSUMA in Porto-Novo, he also serves as a consultant in Intellectual Property Law. He holds Master’s degrees in Intellectual Property Law from the University of Nantes (France) and Cybercrime Law from Gaston Berger University (Senegal). Fluent in French and English, he is a recipient of the Officer of the National Order of Valour."
            },
            {
                name: "MOMOH KADIRI",
                imageSrc: "/attendee-images/image22.png",
                bio: "Momoh Kadiri is a dual-qualified lawyer in England & Wales and Nigeria, and the Managing Partner of Mitchell Simmonds, a commercial dispute resolution firm based in Canary Wharf, London. A Fellow of the Chartered Institute of Arbitrators (UK), his international practice spans arbitration, litigation, and commercial law across sectors such as oil and gas, energy, mining, construction, infrastructure, and maritime. Momoh accepts appointments as an arbitrator and is conversant with major institutional rules, including ICC, LCIA, LMAA, UNCITRAL, ICSID, and LCA. He is also an accredited mediator and serves on the Court of Arbitration of the Lusaka International Arbitration Centre (LIAC)."
            }
        ]}
        moderator={{
            name: "NZEAKOR ATULOMAH",
            imageSrc: "/attendee-images/image2.png",
            bio: "Nzeakor (“Nze”) Atulomah is the Managing Partner of Synergy Law Partners and a leading expert in corporate and commercial law, dispute resolution, intellectual property, and corporate governance. A Fellow of the Nigerian Institute of Chartered Arbitrators, he holds an LL.B. from Abia State University, an LL.M. from the University of Lagos, and is a doctoral researcher at Imo State University. He has acted for major clients across technology, FinTech, and construction sectors. A former Honorary Secretary of the Society for Corporate Governance Nigeria, he contributed to Nigeria’s first corporate governance code and serves on several corporate and institutional boards."
        }}
      />

      {/* Page 19: Session 7 (Ethics) */}
      <SessionPage 
        number="Seven"
        title="ETHICS, AND EVERYTHING IN-BETWEEN IN DOMESTIC, INTERNATIONAL ARBITRATION AND ADR"
        pageNumber="19"
        panelists={[
            {
                name: "HON. JUSTICE HADIZA SHAGARI",
                imageSrc: "/attendee-images/HON. JUSTICE HADIZA SHAGARI.jpg",
                bio: "Justice, Court of Appeal."
            },
            {
                name: "REMY GERBAY",
                imageSrc: "/attendee-images/image23.png",
                bio: "Remy Gerbay (LL.M., Ph.D.) is a Partner at Hughes Hubbard & Reed LLP, Washington, D.C., where he leads the firm’s investor–state arbitration practice. He has represented clients in complex disputes under major institutional rules, including ICC, LCIA, ICSID, and UNCITRAL, across sectors such as energy, infrastructure, and finance. A former Deputy Registrar of the LCIA and Registrar of DIFC-LCIA, Remy has been appointed arbitrator in over 25 cases. He co-directs the LL.M. in Arbitration at Queen Mary University of London and serves as Vice President of the International Court of AFSA."
            },
            {
                name: "JONATHAN BARNES",
                imageSrc: "/attendee-images/image24.png",
                bio: "Jonathan is a Partner in the Dispute Resolution Department at Bowmans, specialising in Commercial Litigation and International Arbitration. His expertise spans transactional disputes, contractual claims, mining matters, and urgent High Court proceedings. He has represented clients in cross-border disputes involving Botswana, France, Nigeria, Tanzania, and the United Kingdom and successfully defended South Africa’s largest brewery in litigation and arbitration. A qualified mediator accredited by the Africa Centre for Dispute Settlement and the Centre for Effective Dispute Resolution (UK), Jonathan holds BA and LLB degrees from the University of the Witwatersrand and an LLM from the University of Edinburgh focused on international arbitration."
            },
            {
                name: "CAROLINE ETUK",
                imageSrc: "/attendee-images/image25.png",
                bio: "Caroline Nene Etuk is the Director of the Enugu State Multi-Door Courthouse and former Director of the Lagos Multi-Door Courthouse, Africa’s first court-connected ADR Centre. With an LL.B. from the University of Ife and an LL.M. from King’s College, London, she has been instrumental in justice sector reform and ADR development in Nigeria. A CEDR-accredited mediator and Weinstein JAMS Fellow, she has consulted for the British Council, World Bank, and EU. Mrs. Etuk also serves as President of the Forum of Directors of Multi-Door Courthouses of Nigeria and remains a leading voice in mainstreaming ADR nationwide."
            }
        ]}
        moderator={{
            name: "DR. JUDE NNODUM, JNR",
            imageSrc: "/committee-images/Mr. Jude Nnodum, OFR, SAN, FCArb.png",
            bio: "Dr. Jude Nnodum, Jnr, is a Partner at KENNA, a full-service law firm with offices in Lagos, Abuja, and Enugu, Nigeria. A core member of the firm’s Dispute Resolution Practice, he represents corporations, government institutions, and high-net-worth individuals in complex arbitration and litigation matters. His practice spans banking, energy, environmental law, labour, and capital markets. Dr. Nnodum holds master’s and doctoral degrees from the University of Sussex, UK, with research interests in international investment law, investment arbitration, and commercial arbitration. He has published extensively on these subjects and continues to contribute to the development of arbitration practice in Nigeria."
        }}
      />

      {/* Page 20-21: Planning Committee */}
      <PlanningCommitteePage />

      {/* Page 22: State Chapters */}
      <StateChaptersPage />

      {/* Pages 23-25: Sponsors */}
      <SponsorsPage />

    </div>
  );
}
