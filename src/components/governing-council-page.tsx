import React from 'react';
import { Page } from './page';
import { Footer } from './ui/footer';

const CouncilMember = ({ name, title, imageSrc, imageScale, imagePosition }: { 
  name: string; 
  title: string; 
  imageSrc?: string;
  imageScale?: number;
  imagePosition?: string;
}) => (
  <div className="flex flex-col items-center max-w-[100px] mx-auto">
      {/* Image area with green border and corner accent */}
      <div className="w-full aspect-[4/5] relative overflow-visible border-3 border-nicarb-600 bg-white">
        {/* Decorative L-shaped corner accent */}
        <div className="absolute -top-1 -left-1 w-4 h-4 border-t-3 border-l-3 border-nicarb-700"></div>
        {imageSrc ? (
            <img 
              src={imageSrc} 
              alt={name} 
              className="w-full h-full object-cover object-center" 
              style={imageScale ? { 
                transform: `scale(${imageScale})`, 
                transformOrigin: imagePosition || 'center center' 
              } : {}}
            />
        ) : (
            <div className="w-full h-full bg-nicarb-50/30 flex items-center justify-center">
              <span className="text-xs text-nicarb-300 font-bold uppercase">No Image</span>
            </div>
        )}
      </div>
      {/* Text area - outside the bordered box */}
      <div className="mt-0.5 flex flex-col items-center text-center w-full min-h-[28px]">
          <h3 className="font-bold text-[6.5px] leading-tight mb-0.5 text-nicarb-700 uppercase">{name}</h3>
          {title && <p className="text-[5.5px] leading-tight text-gray-600 uppercase tracking-wide font-medium">{title}</p>}
      </div>
  </div>
);

const GoverningCouncilPage: React.FC = () => {

  return (
    <Page className="p-6 flex flex-col">
      <div className="flex-1 flex flex-col">
          <h2 className="text-2xl font-bold text-center mb-1 text-nicarb-900 font-serif border-b-4 border-nicarb-500 pb-2 inline-block w-full">
              Governing Council Members
          </h2>
          <p className="text-center text-nicarb-600 font-medium uppercase tracking-widest text-xs mb-3">
              The Nigerian Institute of Chartered Arbitrators
          </p>

          {/* Modern Grid for Council Members */}
          <div className="grid grid-cols-5 gap-2">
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
              imageScale={0.75}
              imagePosition="center 20%"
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
              imageScale={0.8}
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
              imageScale={0.85}
          />
          <CouncilMember
              name="Mr. Rafiu A. Lawal-Rabana, SAN, FCArb"
              title="Principal, R.A. Lawal-Rabana & Co."
              imageSrc="/attendee-images/Mr. Rafiu A. Lawal-Rabana, SAN, FCArb.webp"
              imageScale={0.8}
          />
          <CouncilMember
              name="Chief Sebastine Tartenger Hon, SAN, FCArb"
              title="Managing Solicitor/Head, S. T. Hon (SAN) & Co."
              imageSrc="/attendee-images/Chief Sebastine Tartenger Hon, SAN, FCArb.webp"
              imageScale={0.7}
              imagePosition="center 15%"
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
              imageScale={0.75}
              imagePosition="center 25%"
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
      </div>
      <Footer pageNumber="08" />
    </Page>
  );
};

export default GoverningCouncilPage;