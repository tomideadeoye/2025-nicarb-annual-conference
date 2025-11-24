import React from 'react';
import { Page } from './page';
import { Footer } from './ui/footer';

const CouncilMember = ({ name, title, imageSrc }: { name: string; title: string; imageSrc?: string }) => (
  <div className="flex flex-col border-b border-r border-nicarb-200 bg-white hover:bg-gray-50 transition-colors">
      {/* Image area - fixed height for consistency */}
      <div className="w-full h-32 border-b border-gray-200 overflow-hidden">
        {imageSrc ? (
            <img src={imageSrc} alt={name} className="w-full h-full object-cover object-top" />
        ) : (
            <div className="w-full h-full bg-nicarb-50/30"></div>
        )}
      </div>
      {/* Text area - fixed positioning */}
      <div className="p-2 h-16 flex flex-col justify-start">
          <h3 className="text-[8px] font-bold text-nicarb-900 leading-tight mb-0.5 uppercase">{name}</h3>
          <p className="text-[7px] text-gray-600 leading-tight">{title}</p>
      </div>
  </div>
);

const GoverningCouncilPage: React.FC = () => {

  return (
    <Page className="p-8">
      <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-nicarb-900 mb-1">Governing Council Members</h2>
          <p className="text-nicarb-600 font-medium uppercase tracking-widest text-xs">The Nigerian Institute of Chartered Arbitrators</p>
          <div className="w-20 h-0.5 bg-nicarb-500 mx-auto mt-2"></div>
      </div>

      {/* Cell-like Grid for Council Members */}
      <div className="grid grid-cols-4 md:grid-cols-5 border-t border-l border-nicarb-200">
          <CouncilMember
              name="Prof. Fabian Ajogwu, OFR, SAN, FCArb"
              title="President/Chairman of Council & Senior Partner, KENNA"
              imageSrc="/attendee-images/fabian ajogwu.jpeg"
          />
          <CouncilMember
              name="Mr. D. D. Dodo, OFR, SAN, FNIALS, FCArb"
              title="Principal Partner, D. D. Dodo & Co"
              imageSrc="/attendee-images/Dodo-D.D.jpg"
          />
          <CouncilMember
              name="Mr. Mike Igbokwe, SAN, FCArb"
              title="Senior Counsel, Mike Igbokwe (SAN) & Co."
              imageSrc="/attendee-images/Mike-Igbokwe-255x270.jpg"
          />
          <CouncilMember
              name="Prof. Taiwo Osipitan, SAN, FCArb"
              title="Bayo Osipitan & Co"
              imageSrc="/attendee-images/Prof. Taiwo Osipitan, SAN,.jpeg"
          />
          <CouncilMember
              name="Mr. Jude Nnodum, OFR, SAN, FCArb"
              title="Principal Partner, J. T. Nnodum SAN & Co"
              imageSrc="/committee-images/Mr. Jude Nnodum, OFR, SAN, FCArb.png"
          />
          <CouncilMember
              name="Mr. Uche Val Obi, SAN, FCArb"
              title="Founding Principal and Managing Partner, Alliance Law Firm"
              imageSrc="/attendee-images/Uche_Val_Obi.jpg"
          />
          <CouncilMember
              name="Mr. Omoruyi Omonuwa, OFR, SAN, FCArb"
              title="Principal Counsel, O. A. Omonuwa (SAN) & Co."
              imageSrc="/attendee-images/Mr. Omoruyi Omonuwa, OFR, SAN, FCArb.jpg"
          />
          <CouncilMember
              name="Dr. Adebayo Adenipekun, SAN, FCArb"
              title="Managing Partner, Afe Babalola & Co."
              imageSrc="/attendee-images/Dr. Adebayo Adenipekun, SAN, FCArb.jpg"
          />
          <CouncilMember
              name="Mrs. Rosecana Galadinma Ankamu, FCArb"
              title="Principal Partner, R.G Ankam & Co Cecore Services"
              imageSrc="/attendee-images/Mrs. Rosecana Galadinma Ankamu, FCArb.png"
          />
          <CouncilMember
              name="Prof. Damilola Olawuyi, SAN, FCArb"
              title="Deputy Vice-Chancellor, Afe Babalola University"
              imageSrc="/attendee-images/Prof. Damilola Olawuyi, SAN, FCArb.webp"
          />
          <CouncilMember
              name="Mr. Rafiu A. Lawal-Rabana, SAN, FCArb"
              title="Principal, R.A. Lawal-Rabana & Co."
              imageSrc="/attendee-images/Mr. Rafiu A. Lawal-Rabana, SAN, FCArb.webp"
          />
          <CouncilMember
              name="Chief Sebastine Tartenger Hon, SAN, FCArb"
              title="Managing Solicitor/Head, S. T. Hon (SAN) & Co."
              imageSrc="/attendee-images/Chief Sebastine Tartenger Hon, SAN, FCArb.webp"
          />
          <CouncilMember
              name="Mrs. Priscila Ogwemoh, FCArb"
              title="Managing Partner, Kevin Martin Ogwemoh Legal"
              imageSrc="/attendee-images/Mrs. Priscila Ogwemoh, FCArb.jpg"
          />
          <CouncilMember
              name="Hon. Justice Rita Nosakhare Pemu JCA, FCArb (Rtd)"
              title=""
              imageSrc="/attendee-images/Hon. Justice Rita Nosakhare Pemu JCA, FCArb (Rtd).png"
          />
          <CouncilMember
              name="Engr. Kashim Abdul Alli, FCArb"
              title="Partner Impact Engineering Limited"
              imageSrc="/attendee-images/Engr. Kashim Abdul Alli, FCArb.png"
          />
          <CouncilMember
              name="Dr. Francis Ohiwere Oleghe, FCArb"
              title="General Sectary, Senior Counsel & Arbitrator, F. O. Oleghe Law Firm"
              imageSrc="/attendee-images/Dr. Francis Ohiwere Oleghe, FCArb .png"
          />
          <CouncilMember
              name="Mrs. Shola Oshodi-John, LLB, BL, MPPM, ChMC, FCArb"
              title="Registrar/Chief Executive Officer, NICArb"
              imageSrc="/attendee-images/Mrs. Shola Oshodi-John, LLB,.jpeg"
          />
      </div>
      <Footer pageNumber="06" />
    </Page>
  );
};

export default GoverningCouncilPage;