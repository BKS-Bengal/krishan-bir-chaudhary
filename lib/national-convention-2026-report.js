/**
 * Completed-event report for the Bharatiya Krishak Samaj National Convention 2026.
 * Attendance and speaking roles are recorded separately and must not be merged.
 */

const ASSET_BASE = '/photos/events/national-convention-2026/report';

export const CONVENTION_PHOTO_ALT =
  'Photograph from the Bharatiya Krishak Samaj National Convention, 27 December 2026.';

const PHOTO_SIZES = {
  '04': [1280, 1109],
  '09': [853, 1280],
  '19': [1280, 960],
  '20': [1280, 960],
  '21': [960, 1280],
  '22': [853, 1280],
};

/**
 * People identified by the project owner, keyed to the existing gallery photograph that shows them.
 * Roles appear only where the owner supplied one. This list is not the State Unit Presidents attendance record.
 */
const PARTICIPANTS = [
  {
    photoId: '22',
    name: 'Mahacharya Sourabh J. Sarkar',
    role: 'State President, West Bengal, Bharatiya Krishak Samaj (BKS)',
    focus: '50% 90%',
  },
  {
    photoId: '10',
    name: 'Shri Ajit Singh Tewatia',
    role: 'State President, Haryana, Bharatiya Krishak Samaj',
  },
  {
    photoId: '09',
    name: 'Shri Sunil Chaudhary',
    role: 'State President, Jammu & Kashmir, Bharatiya Krishak Samaj',
  },
  { photoId: '05', name: 'Shri Nishchala Swaroop Mahaswami Ji', focus: '44% 50%' },
  {
    photoId: '08',
    name: 'Shrimati Shalini Vikhe Patil Deshmukh',
    role: 'Chairperson, Zilla Parishad',
  },
];

function photo(id) {
  const [width, height] = PHOTO_SIZES[id] || [1280, 853];
  const person = PARTICIPANTS.find((entry) => entry.photoId === id);
  const alt =
    id === '04'
      ? 'Shri Krishan Bir Chaudhary delivering his address from the podium at the National Convention 2026.'
      : id === '23'
        ? 'Shri Krishan Bir Chaudhary speaking from the podium at the National Convention 2026.'
        : person
          ? `${person.name} at the podium, Bharatiya Krishak Samaj National Convention, 27 December 2026.`
          : `Convention photograph ${id}`;
  return { id, src: `${ASSET_BASE}/gallery/${id}.webp`, width, height, alt };
}

export const conventionReport = {
  path: '/national-convention-2026',
  intro:
    'The Bharatiya Krishak Samaj National Convention was held on 27 December 2026 alongside the 128th birth anniversary celebration of Dr. Panjabrao Deshmukh at Dr. Gangadharrao Pathrikar College of Agriculture, Pathri, Maharashtra. Shri Krishan Bir Chaudhary, National President of Bharatiya Krishak Samaj, presided over the convention.',
  metaDescription:
    'Event report: Bharatiya Krishak Samaj National Convention & Dr. Panjabrao Deshmukh Jayanti Celebration, held on 27 December 2026 in Chhatrapati Sambhajinagar, Maharashtra, presided over by Shri Krishan Bir Chaudhary.',
  ogImage: `${ASSET_BASE}/og-event-report.jpg`,
  bannerPhoto: {
    ...photo('04'),
    alt: 'Shri Krishan Bir Chaudhary delivering his address from the podium at the National Convention 2026.',
  },
  heroCaption:
    'Shri Krishan Bir Chaudhary, National President of Bharatiya Krishak Samaj, delivering the inaugural address at the National Convention 2026 in Maharashtra.',
  podiumPhoto: {
    ...photo('23'),
    alt: 'Shri Krishan Bir Chaudhary speaking from the podium at the National Convention 2026.',
  },
  gallery: Array.from({ length: 23 }, (_, i) => String(i + 1).padStart(2, '0'))
    .filter((id) => id !== '20' && id !== '21' && id !== '22')
    .map((id) => photo(id)),
  record: [
    { label: 'Date', value: 'Sunday, 27 December 2026' },
    { label: 'Occasion', value: '128th birth anniversary of Dr. Panjabrao Deshmukh' },
    { label: 'Published event hours', value: '10:00 AM–5:00 PM' },
    {
      label: 'Venue',
      value:
        'Dr. Gangadharrao Pathrikar College of Agriculture, Pathri (Ajanta Road), Taluka Phulambri, District Chhatrapati Sambhajinagar, Maharashtra – 431111',
    },
    { label: 'Organiser', value: 'Bharatiya Krishak Samaj, Maharashtra' },
    {
      label: 'Presiding Authority',
      value: 'Shri Krishan Bir Chaudhary, National President, Bharatiya Krishak Samaj',
    },
    {
      label: 'Chief Guest named on the official invitation',
      value: 'Hon. Shri Haribhau Bagade, Governor of Rajasthan',
    },
  ],
  attendance: {
    statement:
      'The State Unit Presidents of Bharatiya Krishak Samaj from Haryana, Karnataka, Uttar Pradesh and West Bengal were present at the convention.',
    states: ['Haryana', 'Karnataka', 'Uttar Pradesh', 'West Bengal'],
  },
  participants: PARTICIPANTS.map((person) => ({
    ...person,
    photo: person.photoId === '22' ? null : photo(person.photoId),
  })),
  proceedings: [
    'The programme opened with a condolence observance and one minute of silence.',
    'State Presidents from Haryana, Jammu & Kashmir, West Bengal and Maharashtra also presented their views on farmers’ concerns in their respective states, as recorded in the post-event account.',
    'Anil Shinde addressed the gathering. A representative from Karnataka made a presentation highlighting the need for a clear and dependable electricity policy for farmers.',
  ],
  response: 'Shri Krishan Bir Chaudhary gave a detailed response to the issues raised during the session.',
  resolution: {
    heading: 'Resolution seeking Bharat Ratna for Dr. Panjabrao Deshmukh',
    paragraphs: [
      'The convention passed a resolution seeking that Dr. Panjabrao Deshmukh’s name be recommended for the Bharat Ratna, recognising his contribution to Indian agriculture and public life.',
      'In his response, Shri Krishan Bir Chaudhary called for the resolution to be taken forward through sustained engagement with the Maharashtra Government. He urged the Maharashtra unit of Bharatiya Krishak Samaj to pursue the request with the State Government through the appropriate channels.',
    ],
  },
  policy: {
    heading: 'Farmer policy issues discussed',
    body: 'The discussion covered water resources, water conservation, electricity for farmers, farmer subsidies, crop insurance, market linkages and agricultural technology. The Karnataka presentation particularly emphasised the need for a dedicated policy and mechanism to provide dependable and affordable electricity for agricultural use.',
    topics: [
      'Water resources',
      'Water conservation',
      'Electricity for farmers',
      'Farmer subsidies',
      'Crop insurance',
      'Market linkages',
      'Agricultural technology',
    ],
  },
  programme: [
    { time: '9:00 AM–10:00 AM', dateTime: '2026-12-27T09:00:00+05:30', item: 'Delegate registration' },
    {
      time: '10:00 AM–11:15 AM',
      dateTime: '2026-12-27T10:00:00+05:30',
      item: 'Dr. Panjabrao Deshmukh Jayanti — inaugural session',
    },
    { time: '11:30 AM–1:30 PM', dateTime: '2026-12-27T11:30:00+05:30', item: 'National policy discussion' },
    { time: '1:30 PM–2:30 PM', dateTime: '2026-12-27T13:30:00+05:30', item: 'Working lunch' },
    { time: '2:30 PM onwards', dateTime: '2026-12-27T14:30:00+05:30', item: 'State-wise agrarian challenges forum' },
  ],
  biography:
    'Dr. Panjabrao (Bhausaheb) Deshmukh was born on 27 December 1898 in Papal, Amravati district, Maharashtra. He established the Shri Shivaji Education Society in 1932 and founded Bharat Krushak Samaj in 1955. He served as India’s first Union Minister for Agriculture and worked to advance agricultural education, research and extension, with the farmer as the intended beneficiary.',
  mediaIntro:
    'The photo gallery records the opening ceremony, addresses from the dais, felicitation moments, discussions and delegates at the convention.',
  video: {
    src: `${ASSET_BASE}/national-convention-2026-event-clip.mp4`,
    poster: `${ASSET_BASE}/event-clip-poster.jpg`,
    heading: 'Event video clip',
    note: 'A short video clip from the convention, included as part of the event record.',
  },
  postersIntro:
    'The English and Hindi invitation posters issued for the convention remain available as archived event documents.',
  related: {
    href: 'https://www.bkswbengal.org/national-convention-2026',
    body: 'Read the event report on the Bharatiya Krishak Samaj, West Bengal website.',
    cta: 'Open the BKS West Bengal event report →',
  },
  home: {
    badge: 'EVENT REPORT',
    title: 'Bharatiya Krishak Samaj National Convention 2026',
    subtitle: 'Dr. Panjabrao Deshmukh Jayanti Celebration',
    details: '27 December 2026 · Chhatrapati Sambhajinagar, Maharashtra',
    highlight:
      'State Unit Presidents of Bharatiya Krishak Samaj from Haryana, Karnataka, Uttar Pradesh and West Bengal were present.',
    cta: 'View Event Report →',
    addressHeading: 'Address to the Gathering',
    addressBody:
      'Shri Krishan Bir Chaudhary, National President of Bharatiya Krishak Samaj, presided over the convention and gave a detailed response to the issues raised during the session.',
  },
};
