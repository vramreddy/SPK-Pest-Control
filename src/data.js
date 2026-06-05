import termiteIcon from './assets/termite.png';
import cockroachIcon from './assets/cockroach.png';
import rodentIcon from './assets/rodent.png';
import bedBugIcon from './assets/bed-bug.png';
import antIcon from './assets/ant.png';
import processInspectIcon from './assets/process-inspect.svg';
import processTreatIcon from './assets/process-treat.svg';
import processProtectIcon from './assets/process-protect.svg';


export const quickFacts = ['Same-day response', 'Eco-safe options', 'Home and commercial support'];

export const services = [
  {
    slug: 'termite-control',
    title: 'Termite Control',
    description:
      'Protect your home and property with targeted termite inspection and long-term prevention plans.',
    badge: '01',
    icon: termiteIcon,
    focus: 'Protect structures from hidden damage with inspections, treatment, and prevention planning.',
  },
  {
    slug: 'cockroach-control',
    title: 'Cockroach Control',
    description:
      'Eliminate hidden cockroach infestations in kitchens, cabinets, and commercial food spaces.',
    badge: '02',
    icon: cockroachIcon,
    focus: 'Remove hard-to-find activity in kitchens, food prep areas, storage spaces, and drains.',
  },
  {
    slug: 'rodent-control',
    title: 'Rodent Control',
    description:
      'Stop rat activity with safe removal, entry-point sealing guidance, and clean-up recommendations.',
    badge: '03',
    icon: rodentIcon,
    focus: 'Reduce rodent entry points and support safe removal with practical prevention steps.',
  },
  {
    slug: 'bed-bug-extermination',
    title: 'Bed Bug Extermination',
    description:
      'Discreet and effective treatment for bedrooms, hostels, rentals, and hospitality spaces.',
    badge: '05',
    icon: bedBugIcon,
    focus: 'Treat mattresses, beds, and sleeping areas with minimal disruption and clear follow-up.',
  },
  {
    slug: 'ant-control',
    title: 'Ant Control',
    description:
      'Stop ant trails at the source and keep workspaces and homes clean with practical treatment steps.',
    badge: '06',
    icon: antIcon,
    focus: 'Stop trail activity at the source and keep domestic and commercial spaces clean.',
  },
];

export const serviceBySlug = services.reduce((map, service) => {
  map[service.slug] = service;
  return map;
}, {});

export const serviceDetails = {
  'termite-control': {
    signs: ['Mud tubes on walls', 'Hollow-sounding wood', 'Paint bubbling or peeling'],
    includes: ['Inspection and infestation mapping', 'Targeted termiticide treatment', 'Prevention guidance for gaps and damp zones'],
  },
  'cockroach-control': {
    signs: ['Night-time activity', 'Droppings in cupboards', 'Odor in hidden gaps'],
    includes: ['Kitchen and drain focus', 'Crack and crevice treatment', 'Sanitation and storage guidance'],
  },
  'rodent-control': {
    signs: ['Gnaw marks', 'Droppings near food storage', 'Scratching sounds in ceilings or walls'],
    includes: ['Entry-point checks', 'Safe removal plan', 'Follow-up prevention advice'],
  },
  'bed-bug-extermination': {
    signs: ['Itchy bites after sleep', 'Tiny blood spots on bedding', 'Dark marks along mattress seams'],
    includes: ['Bedroom-focused treatment', 'Mattress and frame inspection', 'Clear follow-up preparation tips'],
  },
  'ant-control': {
    signs: ['Visible trails along walls', 'Ants around food areas', 'Frequent re-entry from the same spot'],
    includes: ['Trail source treatment', 'Interior and perimeter focus', 'Practical prevention guidance'],
  },
};

export const serviceFaqs = {
  'termite-control': [
    {
      question: 'How do I know if termites are active?',
      answer: 'Mud tubes, hollow wood, and peeling paint are common signs that need inspection quickly.',
    },
    {
      question: 'Is termite treatment safe for my family?',
      answer: 'Treatment is planned around the property layout and safety requirements, with clear preparation guidance.',
    },
  ],
  'cockroach-control': [
    {
      question: 'Why do cockroaches return after cleaning?',
      answer: 'They usually hide in drains, cracks, and warm cabinet spaces, so source treatment is needed.',
    },
    {
      question: 'Can you treat commercial kitchens?',
      answer: 'Yes. The plan can be adapted for kitchens, storage, and food handling areas.',
    },
  ],
  'rodent-control': [
    {
      question: 'What attracts rodents into a property?',
      answer: 'Food access, hidden gaps, and cluttered storage areas are common reasons rodents enter.',
    },
    {
      question: 'Do you also help prevent re-entry?',
      answer: 'Yes. Entry-point checks and prevention guidance are part of the service approach.',
    },
  ],
  'mosquito-control': [
    {
      question: 'Where do mosquitoes usually breed?',
      answer: 'Standing water, shaded corners, and poorly drained outdoor spaces are the main problem areas.',
    },
    {
      question: 'Will outdoor spaces be covered?',
      answer: 'Yes. The treatment can focus on terraces, gardens, and other high-activity outdoor zones.',
    },
  ],
  'bed-bug-extermination': [
    {
      question: 'How do bed bugs spread?',
      answer: 'They often move through luggage, furniture, and shared sleeping spaces.',
    },
    {
      question: 'Do I need to prepare the bedroom first?',
      answer: 'Yes. You will get simple preparation steps so treatment can target the bed and surrounding area properly.',
    },
  ],
  'ant-control': [
    {
      question: 'Why do ant trails keep appearing?',
      answer: 'Ants often return to the same source when food and entry points remain open.',
    },
    {
      question: 'Can ant control be used in offices?',
      answer: 'Yes. The service can be applied to homes, offices, and commercial spaces.',
    },
  ],
};

export const locations = [
  'Chuttugunta',
  'Lalapet',
  'Manipuram',
  'Old Guntur',
  'Gorantla',
  'Pattabhi Puram',
  'Arundelpet',
  'Auto Nagar',
  'Nehru Nagar',
  'Balaji Nagar',
  'Jakir Hussain Nagar',
  'Syamala Nagar',
  'Reddy Palem',
  'Gujjana Gundla',
  'Vasavi Nagar',
  'Vasavi Nagar',
];

export const processSteps = [
  {
    title: 'Inspect',
    icon: processInspectIcon,
    text: 'We identify the infestation pattern, entry points, and the affected zones before any treatment begins.',
  },
  {
    title: 'Treat',
    icon: processTreatIcon,
    text: 'We apply a targeted plan matched to the pest type, property size, and safety requirements.',
  },
  {
    title: 'Protect',
    icon: processProtectIcon,
    text: 'We share follow-up guidance and prevention tips to help reduce the chance of repeat problems.',
  },
];

export const testimonials = [
  {
    quote:
      'Fast response, clear communication, and the treatment was handled without disrupting the house.',
    name: 'Residential client, Guntur',
  },
  {
    quote:
      'The team understood our commercial kitchen issue quickly and handled it with a practical plan.',
    name: 'Restaurant owner, Guntur',
  },
  {
    quote:
      'They focused on prevention as much as removal, which made the whole experience feel reliable.',
    name: 'Apartment resident, Old Guntur',
  },
];
