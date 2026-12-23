import type { FeaturedProject, AllProject } from './types';

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'featured1',
    name: 'projects.featured1.name',
    shortDesc: 'projects.featured1.shortDesc',
    fullDesc: 'projects.featured1.fullDesc',
    period: 'projects.featured1.period',
    highlights: [
      'projects.featured1.highlights.0',
      'projects.featured1.highlights.1',
      'projects.featured1.highlights.2',
      'projects.featured1.highlights.3'
    ],
    technologies: [
      'React',
      'Next.js (SSR)',
      'Styled Components',
      'React Hooks'
    ],
    coverArt: {
      accent: 'purple',
      monogram: 'M',
      company: 'projects.featured1.company',
      segment: 'projects.featured1.segment'
    }
  },
  {
    id: 'featured2',
    name: 'projects.featured2.name',
    shortDesc: 'projects.featured2.shortDesc',
    fullDesc: 'projects.featured2.fullDesc',
    period: 'projects.featured2.period',
    highlights: [
      'projects.featured2.highlights.0',
      'projects.featured2.highlights.1',
      'projects.featured2.highlights.2',
      'projects.featured2.highlights.3'
    ],
    technologies: ['Next.js', 'TypeScript', 'Styled Components', 'REST APIs'],
    coverArt: {
      accent: 'orange',
      monogram: 'E',
      company: 'projects.featured2.company',
      segment: 'projects.featured2.segment'
    }
  },
  {
    id: 'featured3',
    name: 'projects.featured3.name',
    shortDesc: 'projects.featured3.shortDesc',
    fullDesc: 'projects.featured3.fullDesc',
    period: 'projects.featured3.period',
    highlights: [
      'projects.featured3.highlights.0',
      'projects.featured3.highlights.1',
      'projects.featured3.highlights.2',
      'projects.featured3.highlights.3'
    ],
    technologies: ['React', 'TypeScript', 'VTEX IO', 'Sass'],
    coverArt: {
      accent: 'cyan',
      monogram: 'S',
      company: 'projects.featured3.company',
      segment: 'projects.featured3.segment'
    }
  }
];

export const allProjects: AllProject[] = [
  {
    id: 'featured1',
    name: 'projects.featured1.name',
    shortDesc: 'projects.featured1.shortDesc',
    technologies: [
      'React',
      'Next.js (SSR)',
      'Styled Components',
      'React Hooks'
    ],
    type: 'internal',
    coverArt: {
      accent: 'purple',
      monogram: 'M',
      company: 'projects.featured1.company',
      segment: 'projects.featured1.segment'
    }
  },
  {
    id: 'featured2',
    name: 'projects.featured2.name',
    shortDesc: 'projects.featured2.shortDesc',
    technologies: ['Next.js', 'TypeScript', 'Styled Components', 'REST APIs'],
    type: 'internal',
    coverArt: {
      accent: 'orange',
      monogram: 'E',
      company: 'projects.featured2.company',
      segment: 'projects.featured2.segment'
    }
  },
  {
    id: 'featured3',
    name: 'projects.featured3.name',
    shortDesc: 'projects.featured3.shortDesc',
    technologies: ['React', 'TypeScript', 'VTEX IO', 'Sass'],
    type: 'internal',
    coverArt: {
      accent: 'cyan',
      monogram: 'S',
      company: 'projects.featured3.company',
      segment: 'projects.featured3.segment'
    }
  },
  {
    id: 'project4',
    name: 'projects.project4.name',
    shortDesc: 'projects.project4.shortDesc',
    technologies: ['TypeScript', 'Vite', 'TailwindCSS', 'GraphQL'],
    link: 'https://event-platform-eosantos.vercel.app',
    github: 'https://github.com/eosantos/event-platform',
    type: 'study',
    coverArt: {
      accent: 'pink',
      monogram: 'P',
      company: 'projects.project4.name',
      segment: 'projects.project4.segment'
    }
  },
  {
    id: 'project5',
    name: 'projects.project5.name',
    shortDesc: 'projects.project5.shortDesc',
    technologies: ['React', 'Next.js', 'TypeScript'],
    link: '',
    github: 'https://github.com/eosantos/grao-food_v2',
    type: 'technicalChallenge',
    coverArt: {
      accent: 'yellow',
      monogram: 'G',
      company: 'projects.project5.name',
      segment: 'projects.project5.segment'
    }
  },
  {
    id: 'project6',
    name: 'projects.project6.name',
    shortDesc: 'projects.project6.shortDesc',
    technologies: ['React', 'Next.js', 'TypeScript', 'REST API'],
    link: '',
    github: 'https://github.com/eosantos/desenvolvedor-cadastra',
    type: 'technicalChallenge',
    coverArt: {
      accent: 'purple',
      monogram: 'C',
      company: 'projects.project6.name',
      segment: 'projects.project6.segment'
    }
  },
  {
    id: 'project7',
    name: 'projects.project7.name',
    shortDesc: 'projects.project7.shortDesc',
    technologies: ['React', 'Next.js', 'TypeScript', 'REST API'],
    link: '',
    github: 'https://github.com/eosantos/clima-tempo',
    type: 'technicalChallenge',
    coverArt: {
      accent: 'cyan',
      monogram: 'C',
      company: 'projects.project7.name',
      segment: 'projects.project7.segment'
    }
  },
  {
    id: 'project8',
    name: 'projects.project8.name',
    shortDesc: 'projects.project8.shortDesc',
    technologies: ['TypeScript', 'Vite', 'TailwindCSS', 'GraphQL'],
    link: 'https://ecommerce-reactjs-app.vercel.app/',
    github: 'https://github.com/eosantos/ecommerce-reactjs-app',
    type: 'technicalChallenge',
    coverArt: {
      accent: 'green',
      monogram: 'E',
      company: 'projects.project8.name',
      segment: 'projects.project8.segment'
    }
  },
  {
    id: 'project9',
    name: 'projects.project9.name',
    shortDesc: 'projects.project9.shortDesc',
    technologies: ['React', 'TypeScript', 'Vite', 'TailwindCSS'],
    link: 'https://marketplace-nfts-ten.vercel.app/',
    github: 'https://github.com/eosantos/marketplace-nfts',
    type: 'technicalChallenge',
    coverArt: {
      accent: 'orange',
      monogram: 'K',
      company: 'projects.project9.name',
      segment: 'projects.project9.segment'
    }
  }
];
