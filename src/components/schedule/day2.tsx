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

export function Day2SchedulePart1() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 p-4 bg-nicarb-50 rounded-lg border border-nicarb-100 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-nicarb-900">Day 2 (Morning)</h2>
        <span className="font-medium text-nicarb-600">28 November 2025</span>
      </div>

      <div className="space-y-2">
        <Session 
          time="07.30 – 08.45"
          title="EARLY RISER SESSION – YOUNG NICArb: The Role of Young Arbitrators in Promoting ADR Awareness"
          description="In Nigeria and across Africa, the public understanding and institutional acceptance of ADR mechanisms remain uneven. Within this evolving landscape, young arbitrators have emerged as dynamic actors driving awareness, education, and participation in ADR processes. Their growing involvement reflects a generational shift towards innovation, inclusivity, and the digital transformation of dispute resolution practice. This panel session will explore the role of young arbitrators in promoting ADR awareness, examining how their activities, advocacy, and collaborations help shape the future of dispute resolution on the continent. It will also discuss the challenges faced by young arbitrators, including limited visibility, access to appointments, and the dominance of a select group of practitioners within arbitral networks."
          speakers={[
            { name: "Toheeb Amuda", role: "Member, NICArb" },
            { name: "Latifat Hamdallat Hassan", role: "Young ADR Practitioner" },
            { name: "Abasiemediong Etuk, MCArb", role: "Arbitration Practitioner and Member, NICArb" }
          ]}
          moderator={{ name: "Gideon Edem", role: "Chairman, NBA Young Lawyers’ Forum" }}
        />
        
        <Session 
          time="08.45 – 09.00"
          title="Summary of Day 1 discussions"
        />

        <Session 
          time="09:00 - 09:15"
          title="Keynote Address African Series"
          speakers={[
            { name: "Hon. Dorcas Orduor", role: "Attorney-General, Kenya" }
          ]}
        />

        <Session 
          time="09.15 – 10.45"
          title="Plenary Session 5: THE CASE FOR INSTITUTIONAL MEDIATION AND COLLABORATION BETWEEN INSTITUTES IN DISPUTE RESOLUTION"
          type="plenary"
          description="While arbitration has long dominated Africa’s dispute resolution landscape, mediation is increasingly recognised for its cost-effectiveness, confidentiality, flexibility, and ability to preserve relationships. To strengthen Africa’s ADR ecosystem, mediation must be formally institutionalised, integrated into legal frameworks, and supported by strong collaboration among national, regional, and international dispute resolution bodies. This session will explore how institutional mediation can be mainstreamed, the role of cross-institutional partnerships, lessons from global mediation practices, and the success of African models such as the Lagos Multi-Door Courthouse."
          speakers={[
            { name: "Tat Tit Lim", role: "Chair, International Mediation Institute (IMI)" },
            { name: "Cai Weiping (Dennis)", role: "Deputy Director, AALCO Hong Kong Regional Arbitration Centre" },
            { name: "Oladimeji Ojo", role: "Senior Counsel, World Bank Group" },
            { name: "Achere Cole, FCIArb", role: "Director/Chief Executive Officer, Lagos Multi-Door Courthouse; Member, NICArb" }
          ]}
          moderator={{ name: "Professor Steve Abayomi Bank-Ola", role: "Academic and Mediation Specialist" }}
        />
      </div>
    </div>
  );
}

export function Day2SchedulePart2() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 p-4 bg-nicarb-50 rounded-lg border border-nicarb-100 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-nicarb-900">Day 2 (Afternoon)</h2>
        <span className="font-medium text-nicarb-600">28 November 2025</span>
      </div>

      <div className="space-y-2">
        <Session 
          time="10.45 – 12.15"
          title="Plenary Session 6: ARBITRATION AND THE COURTS: ENHANCING DOMESTIC AND INTERNATIONAL ARBITRATION/ADR IN AFRICA"
          type="plenary"
          description="The rise of African economies has amplified the need for reliable and efficient dispute resolution mechanisms. This essential session delves into the crucial and often complex interplay between arbitration and national courts as two key pillars for strengthening the continent’s appeal as a centre for trade and investment. The discussion will examine the court’s role throughout the arbitral process—from supporting interim relief and evidence gathering to the critical stage of enforcement and set-aside of awards. A core focus will be on answering key practical questions faced by practitioners: Judicial Expertise, Consistency of Precedent, and Community of Practice. Attendees will gain actionable strategies for leveraging court support, navigating judicial challenges, and advising clients on selecting arbitration seats where the judiciary actively and expertly supports both domestic and international proceedings."
          speakers={[
            { name: "Hon. Justice Jumoke Pedro", role: "ADR Judge, Lagos State Judiciary, Chairman, Governing Council, Lagos State Multi-Door Court" },
            { name: "Hon. Justice François Xavier Mbono", role: "Judge, Common Court of Justice and Arbitration (CCJA), OHADA" },
            { name: "Momoh Kadiri", role: "Managing Partner, Mitchell Simmonds" }
          ]}
          moderator={{ name: "Nze Atulomah", role: "Managing Partner, Synergy Law Partners" }}
        />

        <Session 
          time="12.15 – 13.45"
          title="ETHICS, AND EVERYTHING IN-BETWEEN IN DOMESTIC, INTERNATIONAL ARBITRATION AND ADR"
          type="plenary"
          description="The legitimacy of arbitration rests on the integrity, independence, and ethical conduct of arbitrators and institutions. With increasing scrutiny around conflicts of interest, transparency, third-party funding, confidentiality, and procedural fairness, ethics has become central to global arbitration practice. This session will explore the evolving duties of arbitrators, the distinction between judicial oversight and intervention, ethical challenges in both domestic and international arbitration, and the application of global standards, including the IBA Guidelines on Conflicts of Interest and UNCITRAL ethics frameworks. It will also address how African institutions can strengthen codes of conduct, promote accountability, adopt technology responsibly, and build user trust in arbitration and ADR processes."
          speakers={[
            { name: "Hon. Justice Hadiza Shagari, JCA", role: "Justice, Court of Appeal" },
            { name: "Remi Gerbay", role: "International Arbitrator, Hughes Hubbard & Reed LLP" },
            { name: "Jonathan Barnes", role: "Partner, Bowmans (Bowman Gilfillan), Johannesburg" },
            { name: "Caroline Etuk", role: "Director, Enugu State Multi-Door Court" }
          ]}
          moderator={{ name: "Dr. Jude Theedeus Nnodum, Jnr.", role: "Partner, Kenna Partners" }}
        />

        <Session 
          time="13.45 – 14.00"
          title="Closing remarks"
        />

        <Session 
          time="14.00 – 14.45"
          title="Lunch"
          type="break"
        />

        <Session 
          time="15.00 – 16.00"
          title="Annual General Meeting"
        />

      </div>
    </div>
  );
}
