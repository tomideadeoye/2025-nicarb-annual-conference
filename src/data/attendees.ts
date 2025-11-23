export interface AttendeeProfile {
  id: string;
  name: string;
  title: string;
  organization?: string;
  bio?: string;
  profilePictureUrl?: string;
  type: 'individual' | 'company' | 'organization';
  role: 'speaker' | 'attendee' | 'organizer' | 'sponsor';
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    website?: string;
  };
}

export const attendeeProfiles: AttendeeProfile[] = [
  // Planning Committee
  {
    id: 'bolaji-ayorinde',
    name: 'Chief Bolaji Ayorinde, OFR, SAN, FCArb',
    title: 'Chairman, 2025 Annual Conference Planning Committee',
    organization: 'Nigerian Institute of Chartered Arbitrators',
    bio: 'Chairman of the 2025 Annual Conference Planning Committee',
    profilePictureUrl: '/attendee-images/Bolaji-Ayorinde-SAN-1200x725.jpg',
    type: 'individual',
    role: 'organizer',
    socialLinks: {
      linkedin: 'https://www.linkedin.com/in/bolaji-ayorinde-2a9911275'
    }
  },
  {
    id: 'shola-oshodi-john',
    name: 'Mrs. Shola Oshodi-John',
    title: 'Co-Chair',
    organization: 'Nigerian Institute of Chartered Arbitrators',
    profilePictureUrl: '/attendee-images/shola-oshodi-john.jpg',
    type: 'individual',
    role: 'organizer'
  },
  {
    id: 'obosa-akpata',
    name: 'Mrs. Obosa Akpata',
    title: 'Co-Chair',
    organization: 'Nigerian Institute of Chartered Arbitrators',
    profilePictureUrl: '/attendee-images/obosa-akpata.jpg',
    type: 'individual',
    role: 'organizer'
  },
  
  // Keynote Speakers
  {
    id: 'fabian-ajogwu',
    name: 'Professor Fabian Ajogwu, OFR, SAN',
    title: 'President/Chairman, NICArb',
    organization: 'Nigerian Institute of Chartered Arbitrators',
    bio: 'President and Chairman of NICArb',
    profilePictureUrl: '/attendee-images/fabian ajogwu.jpeg',
    type: 'individual',
    role: 'speaker',
    socialLinks: {
      linkedin: 'https://www.linkedin.com/in/prof-fabian-ajogwu-san-40909475/?originalSubdomain=ng'
    }
  },
  {
    id: 'wang-chengjie',
    name: 'Wang Chengjie',
    title: 'Vice Chairman/Secretary General',
    organization: 'CIETAC',
    bio: 'Vice Chairman and Secretary-General of the China International Economic and Trade Arbitration Commission (CIETAC). With nearly 30 years of experience, he has played a pivotal role in shaping arbitration and mediation practice in China and beyond.',
    profilePictureUrl: '/attendee-images/WANG CHENGJIE.jpg',
    type: 'individual',
    role: 'speaker'
  },
  {
    id: 'afam-osigwe',
    name: 'Mazi Afam Osigwe, SAN, FCArb',
    title: 'President',
    organization: 'Nigerian Bar Association',
    bio: 'President of the Nigerian Bar Association delivers a goodwill message, underscoring the critical partnership between the Bar and the arbitration community in advancing justice delivery.',
    profilePictureUrl: '/attendee-images/afam-osigwe.jpg',
    type: 'individual',
    role: 'speaker'
  },
  {
    id: 'sanwo-olu',
    name: 'His Excellency, Mr. Babajide Olusola Sanwo-Olu',
    title: 'Executive Governor',
    organization: 'Lagos State',
    bio: 'As the Chief Host, Governor Sanwo-Olu welcomes delegates to Lagos, the commercial nerve centre of Nigeria and a growing hub for international arbitration.',
    profilePictureUrl: '/attendee-images/sanwo-olu.jpg',
    type: 'individual',
    role: 'speaker'
  },
  {
    id: 'anna-joubin-bret',
    name: 'Anna Joubin-Bret',
    title: 'Secretary General',
    organization: 'UNCITRAL',
    bio: 'Secretary of the United Nations Commission on International Trade Law (UNCITRAL). She brings over three decades of experience in international investment law and arbitration.',
    profilePictureUrl: '/attendee-images/anna-joubin-bret.jpg',
    type: 'individual',
    role: 'speaker'
  },
  {
    id: 'lateef-fagbemi',
    name: 'Chief Lateef Olasunkanmi Fagbemi, SAN',
    title: 'Honourable Minister of Justice and Attorney General of the Federation',
    organization: 'Federal Republic of Nigeria',
    bio: 'The Honourable Attorney General delivers a keynote address on the government\'s commitment to strengthening the legal framework for arbitration and ADR in Nigeria.',
    profilePictureUrl: '/attendee-images/lateef-fagbemi.jpg',
    type: 'individual',
    role: 'speaker'
  },
  
  // Other Committee Members
  {
    id: 'olatunde-busari',
    name: 'Mr. Olatunde Busari, SAN',
    title: 'Committee Member',
    organization: 'Nigerian Institute of Chartered Arbitrators',
    profilePictureUrl: '/attendee-images/olatunde-busari.jpg',
    type: 'individual',
    role: 'organizer'
  },
  {
    id: 'funmi-roberts',
    name: 'Mrs. Funmi Roberts',
    title: 'Committee Member',
    organization: 'Nigerian Institute of Chartered Arbitrators',
    profilePictureUrl: '/attendee-images/funmi-roberts.jpg',
    type: 'individual',
    role: 'organizer'
  },
  {
    id: 'dele-aloko',
    name: 'Mr. Dele Aloko',
    title: 'Committee Member',
    organization: 'Nigerian Institute of Chartered Arbitrators',
    profilePictureUrl: '/attendee-images/dele-aloko.jpg',
    type: 'individual',
    role: 'organizer'
  },
  {
    id: 'adebayo-adenipekun',
    name: 'Mr. Adebayo Adenipekun, SAN',
    title: 'Committee Member',
    organization: 'Nigerian Institute of Chartered Arbitrators',
    profilePictureUrl: '/attendee-images/adebayo-adenipekun.jpg',
    type: 'individual',
    role: 'organizer'
  },
  {
    id: 'norrison-quakers',
    name: 'Mr. Norrison Quakers, SAN',
    title: 'Committee Member',
    organization: 'Nigerian Institute of Chartered Arbitrators',
    profilePictureUrl: '/attendee-images/norrison-quakers.jpg',
    type: 'individual',
    role: 'organizer'
  },
  {
    id: 'adedoyin-rhodes-vivour',
    name: 'Mrs. Adedoyin Rhodes-Vivour, SAN',
    title: 'Committee Member',
    organization: 'Nigerian Institute of Chartered Arbitrators',
    profilePictureUrl: '/attendee-images/adedoyin-rhodes-vivour.jpg',
    type: 'individual',
    role: 'organizer'
  },
  {
    id: 'paul-idornigie',
    name: 'Prof. Paul Idornigie, SAN',
    title: 'Committee Member',
    organization: 'Nigerian Institute of Chartered Arbitrators',
    profilePictureUrl: '/attendee-images/paul-idornigie.jpg',
    type: 'individual',
    role: 'organizer'
  },
  {
    id: 'olufunlola-adekeye',
    name: 'Hon. Justice Olufunlola Adekeye (Rtd)',
    title: 'Committee Member',
    organization: 'Nigerian Institute of Chartered Arbitrators',
    profilePictureUrl: '/attendee-images/olufunlola-adekeye.jpg',
    type: 'individual',
    role: 'organizer'
  },
  {
    id: 'moyosore-onigbanjo',
    name: 'Mr. Moyosore Onigbanjo, SAN',
    title: 'Committee Member',
    organization: 'Nigerian Institute of Chartered Arbitrators',
    profilePictureUrl: '/attendee-images/moyosore-onigbanjo.jpg',
    type: 'individual',
    role: 'organizer'
  },
  {
    id: 'seun-abimbola',
    name: 'Mr. Seun Abimbola, SAN',
    title: 'Committee Member',
    organization: 'Nigerian Institute of Chartered Arbitrators',
    profilePictureUrl: '/attendee-images/seun-abimbola.jpg',
    type: 'individual',
    role: 'organizer'
  },
  {
    id: 'adeyemi-agbelusi',
    name: 'Dr. Adeyemi Agbelusi',
    title: 'Committee Member',
    organization: 'Nigerian Institute of Chartered Arbitrators',
    profilePictureUrl: '/attendee-images/adeyemi-agbelusi.jpg',
    type: 'individual',
    role: 'organizer'
  }
];