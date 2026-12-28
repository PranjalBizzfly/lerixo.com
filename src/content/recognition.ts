// Awards and recognition for /recognition. One file, two lists.
//
// verifiedAwards: ONLY awards that have been issued to Lerixo and can be checked on the issuing platform.
//   It starts empty. Add an entry only with the exact title, issuer, year and a public proof link.
// recognitionPlatforms: public review platforms where Lerixo may be reviewed in future. They are not awards
//   and carry no rating. Text monograms only: no trademarked logos without a licensed file.

export type Recognition = {
  id: string;
  status: 'verified' | 'potential';
  /** Issuing platform or organisation. */
  platform: string;
  /** Short text monogram shown on the medallion. */
  mark: string;
  title: string;
  category: string;
  description: string;
  /** Verified awards only. */
  year?: number;
  /** Verified awards only: public page where the award can be checked. */
  proofUrl?: string;
};

/** Brand and business type used in the page copy. */
export const RECOGNITION_BRAND = 'Lerixo';
export const RECOGNITION_CATEGORY = 'website testing software';

export const verifiedAwards: Recognition[] = [];

export const recognitionPlatforms: Recognition[] = [
  { id: 'g2', status: 'potential', platform: 'G2', mark: 'G2', title: 'Software Reviews', category: 'Website testing software', description: 'A peer review marketplace where verified users rate B2B software.' },
  { id: 'capterra', status: 'potential', platform: 'Capterra', mark: 'Ca', title: 'Software Reviews', category: 'Website testing software', description: 'A software directory with user reviews to help businesses compare tools.' },
  { id: 'getapp', status: 'potential', platform: 'GetApp', mark: 'GA', title: 'Software Reviews', category: 'Website testing software', description: 'A business app discovery site with user reviews and comparisons.' },
  { id: 'software-advice', status: 'potential', platform: 'Software Advice', mark: 'SA', title: 'Software Reviews', category: 'Website testing software', description: 'A software review and advisory platform for business buyers.' },
  { id: 'clutch', status: 'potential', platform: 'Clutch', mark: 'Cl', title: 'B2B Service Reviews', category: 'Website testing software', description: 'A B2B ratings and reviews platform based on verified client interviews.' },
  { id: 'goodfirms', status: 'potential', platform: 'GoodFirms', mark: 'GF', title: 'B2B Service Reviews', category: 'Website testing software', description: 'A research and review platform for service providers and software.' },
  { id: 'designrush', status: 'potential', platform: 'DesignRush', mark: 'DR', title: 'Agency Directory', category: 'Website testing software', description: 'A B2B marketplace that lists and ranks agencies by service.' },
];

export type RecognitionTheme = { title: string; description: string; platforms: string[] };

/** Kinds of recognition Lerixo is working towards. None of these have been awarded. */
export const recognitionThemes: RecognitionTheme[] = [
  { title: 'Industry Awards', description: 'Independent industry programmes that recognise website testing software.', platforms: ['G2', 'Clutch'] },
  { title: 'Best Service Provider', description: 'Recognition earned through verified client feedback on delivery and support.', platforms: ['Clutch', 'GoodFirms'] },
  { title: 'Best Website Testing Software Company', description: 'Category listings for website testing software providers.', platforms: ['DesignRush', 'Clutch'] },
  { title: 'B2B Service Excellence', description: 'Signals of consistent quality for business customers.', platforms: ['Clutch', 'GoodFirms'] },
  { title: 'Customer Choice Awards', description: 'Recognition driven by what real users say in public reviews.', platforms: ['Capterra', 'GetApp', 'Software Advice'] },
  { title: 'Industry Rankings', description: 'Category rankings that compare providers on public review data.', platforms: ['G2', 'DesignRush'] },
  { title: 'Software & Platform Review Recognition', description: 'Badges awarded by software review platforms to well reviewed products.', platforms: ['G2', 'Capterra', 'GetApp'] },
];
