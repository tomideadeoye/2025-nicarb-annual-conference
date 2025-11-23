import React from 'react';

const Session = ({ time, title, description, speakers, moderator, type = 'normal' }: { 
  time: string; 
  title: React.ReactNode; 
  description?: string; 
  speakers?: { name: string; role?: string }[]; 
  moderator?: { name: string; role?: string };
  type?: 'normal' | 'break' | 'plenary' | 'keynote';
}) => {
  const isBreak = type === 'break';
  const isPlenary = type === 'plenary';
  
  return (
    <div className={`flex flex-col md:flex-row gap-4 md:gap-8 py-6 border-b border-gray-100 ${isBreak ? 'bg-gray-50 -mx-4 px-4 rounded-lg' : ''}`}>
      <div className="md:w-32 flex-shrink-0">
        <div className="font-bold text-nicarb-900 whitespace-nowrap">{time}</div>
      </div>
      
      <div className="flex-1">
        <div className="flex items-start justify-between gap-4">
          <h3 className={`font-bold text-gray-900 mb-2 ${isPlenary ? 'text-xl uppercase text-nicarb-700' : 'text-lg'}`}>
            {title}
          </h3>
          {type === 'plenary' && <span className="px-2 py-1 bg-nicarb-100 text-nicarb-700 text-xs font-bold uppercase rounded whitespace-nowrap">Plenary Session</span>}
        </div>

        {description && (
          <div className="text-sm text-gray-600 mb-4 leading-relaxed text-justify">
            {description}
          </div>
        )}

        {speakers && speakers.length > 0 && (
          <div className="mt-4 space-y-3">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              {speakers.length === 1 ? 'Speaker' : 'Panelists'}
            </h4>
            <div className="grid grid-cols-1 gap-3">
              {speakers.map((speaker, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-nicarb-400 mt-1.5 flex-shrink-0"></div>
                  <div>
                    <span className="font-semibold text-gray-900">{speaker.name}</span>
                    {speaker.role && <span className="text-gray-500 text-sm block">{speaker.role}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {moderator && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Moderator</h4>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-nicarb-600 mt-1.5 flex-shrink-0"></div>
              <div>
                <span className="font-semibold text-gray-900">{moderator.name}</span>
                {moderator.role && <span className="text-gray-500 text-sm block">{moderator.role}</span>}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export function Day1SchedulePart1() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 p-4 bg-nicarb-50 rounded-lg border border-nicarb-100 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-nicarb-900">Day 1 (Morning)</h2>
        <span className="font-medium text-nicarb-600">27 November 2025</span>
      </div>

      <div className="space-y-2">
        <Session 
          time="07.30 – 09.00"
          title="Registration/Breakfast/Networking"
        />
        
        <Session 
          time="09.00 – 09.05"
          title="Welcome Address"
          speakers={[
            { name: "Chief Bolaji Ayorinde, OFR, SAN, FCArb", role: "Chairman, Annual Conference Planning Committee" }
          ]}
        />

        <Session 
          time="09.05 – 09.10"
          title="Opening Remarks"
          speakers={[
            { name: "Professor Fabian Ajogwu, OFR, SAN, FCArb", role: "President and Chairman, Nigerian Institute of Chartered Arbitrators (NICArb)" }
          ]}
        />

        <Session 
          time="09.10 – 09.20"
          title="Goodwill Message"
          speakers={[
            { name: "Wang Chenjie", role: "Vice Chairman/Secretary General, China International Economic, Trade and Arbitration Commission (CIETAC)" }
          ]}
        />

        <Session 
          time="09.20 – 09.30"
          title="Goodwill Message"
          speakers={[
            { name: "Mazi Afam Osigwe, SAN, FCArb", role: "President, Nigerian Bar Association" }
          ]}
        />

        <Session 
          time="09.30 – 09.45"
          title="Chief Host Welcome Address"
          speakers={[
            { name: "His Excellency, Mr. Babajide Olusola Sanwo-Olu", role: "Executive Governor of Lagos State" }
          ]}
        />

        <Session 
          time="09.45 - 09.50"
          title="Photo Ups"
        />

        <Session 
          time="09.50 – 10.00"
          title="Keynote Address"
          speakers={[
            { name: "Anna Joubin-Bret", role: "Secretary General, United Nations Commission on International Trade Law" }
          ]}
        />

        <Session 
          time="10.00 - 10.15"
          title="Keynote Address"
          speakers={[
            { name: "Chief Lateef Olasunkanmi Fagbemi SAN", role: "Honourable Minister of Justice and Attorney General of the Federation of Nigeria" }
          ]}
        />

        <Session 
          time="10.15 – 10.30"
          title="BREAK"
          type="break"
        />

        <Session 
          time="10.30 – 12.00"
          title="Plenary Session 1: STRENGTHENING INSTITUTIONAL ARBITRATION AND ADR IN AFRICA: CHARTING A NEW PATH"
          type="plenary"
          description="African countries are increasingly reforming their arbitration frameworks; however, institutional arbitration still faces challenges related to credibility, consistency, and user confidence. This session will explore how arbitral institutions across the continent can transition from ad hoc practices to structured, reliable systems that meet international benchmarks. Panellists will examine the role of courts in supporting arbitral processes, the importance of judicial consistency, and the need for governments to adopt policies that enable effective dispute resolution. The discussion will also consider lessons from OHADA, UNCITRAL, and the New York Convention, highlighting how African arbitration centres can become competitive destinations for both domestic and cross-border disputes."
          speakers={[
            { name: "Hon. Justice Aisha Mohammed Usman", role: "Chief Judge, Nasarawa State" },
            { name: "Professor Bankole Sodipo, SAN, FCArb", role: "Professor of Law, Arbitrator, and Senior Partner, G.O. Sodipo & Co." },
            { name: "James Clanchy", role: "Commercial Arbitrator; former Registrar and Secretary, LCIA and LMAA, Associate Member, Six Pump Court Chambers, London" },
            { name: "Ishaka Mudi Dikko, SAN", role: "Principal Partner, M. I. Dikko & Associates" }
          ]}
          moderator={{ name: "Professor Ike Ehiribe", role: "International Arbitrator and Dispute Resolver" }}
        />
      </div>
    </div>
  );
}

export function Day1SchedulePart2() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 p-4 bg-nicarb-50 rounded-lg border border-nicarb-100 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-nicarb-900">Day 1 (Afternoon)</h2>
        <span className="font-medium text-nicarb-600">27 November 2025</span>
      </div>

      <div className="space-y-2">
        <Session 
          time="12.00 – 13.30"
          title="Plenary Session 2: EFFECTIVE MANAGEMENT AND RESOLUTION OF DISPUTES IN THE ENERGY, OIL & GAS SECTORS"
          type="plenary"
          description="The energy and oil & gas industries are central to Africa’s economic development, but they also generate some of the most complex and high-value disputes. Contractual breaches, regulatory changes, environmental claims, community tensions, and cross-border investments often create conflicts requiring swift and specialised resolution. This session explores how arbitration and ADR can be utilised to manage these disputes effectively, reduce project disruption, enhance investor confidence, and support long-term sectoral stability. Panellists will also examine environmental compliance, the role of national institutions, and strategies for strengthening public trust in arbitration outcomes within the energy sector."
          speakers={[
            { name: "Professor Yinka Omorogbe (Lead Speaker)", role: "Former Attorney General, Edo State; Energy Law Scholar" },
            { name: "Engr. Dr. Felicia Agubata, FNSE", role: "Vice President, Corporate Services, Nigerian Society of Engineers" },
            { name: "Dr. Joseph Tolorunse", role: "Legal Adviser, Nigerian Midstream and Downstream Petroleum Regulatory Authority (NMDPRA)" },
            { name: "Ngozi Ekeoma, Esq", role: "Managing Director, Nepal Energies Limited" }
          ]}
          moderator={{ name: "Dr. Erimma Gloria Orie, FCArb", role: "Arbitrator and Energy Law Expert" }}
        />

        <Session 
          time="13.30 – 13.35"
          title="The PR of Private Justice: How Media Narratives Shape Public Acceptance of Arbitration as a Dispute Resolution Tool"
          speakers={[
            { name: "Rosemary Egabor-Afolahan", role: "Director of Commercial & Communications, News Central" }
          ]}
        />

        <Session 
          time="13.30 – 14.00"
          title="LUNCH"
          type="break"
        />

        <Session 
          time="14.00 – 15.30"
          title="Plenary Session 3: CONSTRUCTION AND INFRASTRUCTURE INVESTMENT DISPUTES: ANALYSING INFRASTRUCTURE ARBITRATION IN AFRICA – PROGRESS MADE AND STEPS NEEDED"
          type="plenary"
          description="Infrastructure remains central to Africa’s economic growth and regional connectivity, yet it is also one of the most dispute-prone sectors. Issues such as delayed payments, contractual breaches, project financing challenges, regulatory inconsistencies, political risk, and investor-state disagreements frequently give rise to high-stakes disputes. Arbitration and ADR have increasingly been adopted across the continent to address these disputes, but significant gaps still exist in institutional capacity, enforcement mechanisms, cost-effectiveness, and access to technical expertise. This session will evaluate the progress made so far and identify practical reforms required to strengthen infrastructure arbitration in Africa, drawing lessons from global and regional experiences."
          speakers={[
            { name: "Ahmed Abdel Hakam", role: "International Arbitration Counsel and Infrastructure Law Expert" },
            { name: "Kola Awodein, SAN, FICIArb, FCTI", role: "President, Institute of Construction Arbitrators" },
            { name: "Virginie Colaiuta", role: "Partner, LMS Legal; Specialist in International Construction Arbitration" },
            { name: "Mark Hammick", role: "Director, Kingsbourne Infrastructure and Construction Disputes Practitioner" },
            { name: "Ngo-Martins Okonmah", role: "Africa Construction Law Academy, Aluko & Oyebode" }
          ]}
          moderator={{ name: "Winnifred Olanipekun, MCArb", role: "Managing Partner, Esher & Makarios" }}
        />

        <Session 
          time="15.30 – 17.00"
          title="Plenary Session 4: CROSS-BORDER LENDING AND DEBT RECOVERY: INSTITUTIONAL ARBITRATION IN BANKING, FINANCE, AND FINTECH DISPUTES"
          type="plenary"
          description="The expansion of cross-border lending, digital finance, and fintech innovations across Africa has increased economic opportunities but has also resulted in complex disputes involving debt recovery, syndicated loans, sovereign guarantees, insolvency, and regulatory breaches. Traditional court processes are often slow and jurisdictionally restrictive, making arbitration a preferred mechanism due to its neutrality, flexibility, and enforceability under instruments such as the New York Convention. This session will explore how Africa can strengthen its institutional arbitration capacity in the financial and fintech sectors, retain disputes within the continent, build investor confidence, and reduce reliance on foreign jurisdictions for financial dispute resolution."
          speakers={[
            { name: "Nosakhare Aguebor", role: "Associate Vice President & Senior Legal Counsel, African Finance Corporation" },
            { name: "Adekunle Olaofe", role: "Digital Payment and Contract Specialist, Flutterwave" },
            { name: "Jackwell Feris", role: "Director, Cliffe Dekker Hofmeyr Inc/The Arbitration Foundation of Southern Africa" },
            { name: "Michael Otu", role: "Secretary and Legal Adviser, Zenith Bank Plc" }
          ]}
          moderator={{ name: "Taiwo Ogbara, MCArb", role: "Team Lead, Commercial Dispute Resolution, Jackson, Etti & Edu" }}
        />

        <Session 
          time="17:30 - 19.30"
          title="Welcome Reception"
          type="break"
        />

      </div>
    </div>
  );
}
