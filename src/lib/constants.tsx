import { Briefcase, Code, FolderKanban, User } from 'lucide-react';
import {
  TbBrandAws,
  TbBrandDocker,
  TbBrandGolang,
  TbBrandGraphql,
  TbBrandJavascript,
  TbBrandNodejs,
  TbBrandPython,
  TbBrandReact,
  TbBrandReactNative,
  TbBrandTypescript,
  TbSql,
} from 'react-icons/tb';

export const openSourceWorkItemsData = [
  {
    gradient: 'bg-gradient-to-b from-cyan-300 to-cyan-400',
    text: 'text-cyan-900',
    span: 'col-span-1 lg:col-span-4',
    title: 'Beautiful Todos',
    linkTo: 'https://github.com/russelldias98/beautiful-todos',
    skills: ['React', 'NextJS', 'tRPC', 'NodeJS', 'TypeScript', 'PostgreSQL'],
    description: 'A focused task manager designed to make capturing and completing everyday work feel effortless.',
  },
  {
    gradient: 'bg-gradient-to-b from-red-300 to-red-400',
    text: 'text-red-900',
    span: 'col-span-1 lg:col-span-2',
    title: 'Binary Search in TypeScript',
    linkTo: 'https://github.com/russelldias98/binary-search-typescript',
    skills: ['TypeScript', 'JavaScript', 'Algorithm'],
    description: 'A concise, typed implementation of binary search with an emphasis on clarity and fundamentals.',
  },
  {
    gradient: 'bg-gradient-to-b from-green-300 to-green-400',
    text: 'text-green-900',
    span: 'col-span-1 lg:col-span-2',
    title: 'Array Chunk in TypeScript',
    linkTo: 'https://github.com/russelldias98/array-chunk-typescript',
    skills: ['TypeScript', 'JavaScript', 'Algorithm'],
    description:
      'A small TypeScript utility for splitting arrays into predictable, fixed-size groups.',
  },
  {
    gradient: 'bg-gradient-to-b from-orange-300 to-orange-400',
    text: 'text-orange-900',
    span: 'col-span-1 lg:col-span-4',
    title: 'User Auth with GraphQL',
    linkTo: 'https://github.com/russelldias98/User-Auth-GraphQL-Apollo',
    skills: [
      'Apollo',
      'NodeJS',
      'GraphQL',
      'MongoDB',
      'Redis',
      'Docker',
      'Nginx',
    ],
    description:
      'A complete authentication reference using GraphQL, Apollo, Redis, and containerized services.',
  },
  {
    gradient: 'bg-gradient-to-b from-purple-300 to-purple-400',
    text: 'text-purple-900',
    span: 'col-span-1 lg:col-span-4',
    title: 'Fastboot Tool',
    linkTo: 'https://github.com/russelldias98/fastboot-tool',
    skills: ['Linux', 'Shell', 'Bash', 'Android', 'Fastboot', 'ADB'],
    description:
      'A Linux command-line workflow for safely flashing recovery and boot images to Android devices with Fastboot.',
  },
  {
    gradient: 'bg-gradient-to-b from-blue-300 to-blue-400',
    text: 'text-blue-900',
    span: 'col-span-1 lg:col-span-2',
    title: 'Flash My zImage',
    linkTo: 'https://github.com/russelldias98/flash-my-zImage',
    skills: ['Linux', 'Shell', 'Bash', 'Android', 'Fastboot', 'ADB'],
    description:
      'A one-command utility for packaging a compiled Android kernel into a flashable ZIP.',
  },
  {
    gradient: 'bg-gradient-to-b from-slate-300 to-slate-400',
    text: 'text-slate-900',
    span: 'col-span-1 lg:col-span-6',
    title: 'Kernel Tool',
    linkTo: 'https://github.com/russelldias98/Kernel-Tool',
    skills: ['Linux', 'Shell', 'Bash', 'Android', 'Fastboot', 'ADB'],
    description:
      'A Linux toolkit for unpacking, repacking, and creating flashable Android kernel images.'
  },
];
export const workItemsData = [
  {
    gradient: 'bg-gradient-to-b from-red-300 to-red-400',
    text: 'text-red-900',
    span: 'col-span-1 lg:col-span-6',
    company: 'Databricks',
    linkTo: 'https://databricks.com/',
    skills: ['React', 'Golang', 'TypeScript', 'PostgreSQL', 'Growth Engineering'],
    description:
      'Working on the Neon product and Lakebase inside Databricks, across growth experiences, product systems, and database infrastructure.',
    image: '/databricks-mark.png',
    currentJob: true,
    tagClassName: 'bg-red-100',
  },
  {
    gradient: 'bg-gradient-to-b from-green-300 to-green-400',
    text: 'text-green-900',
    span: 'col-span-1 lg:col-span-6',
    company: 'Neon',
    linkTo: 'https://neon.tech/',
    skills: ['React', 'Golang', 'TypeScript', 'PostgreSQL'],
    description:
      'Helped build the product experience for serverless Postgres—making branching, autoscaling, and separated storage and compute feel approachable to developers.',
    image: '/mockups/neon.png',
    currentJob: false,
    tagClassName: 'bg-green-100',
  },
  {
    gradient: 'bg-gradient-to-b from-blue-300 to-blue-400',
    text: 'text-blue-900',
    span: 'col-span-1 lg:col-span-3',
    company: 'YLabs (Cyberrwanda)',
    linkTo: 'https://cyberrwanda.org/',
    skills: [
      'React',
      'React Native',
      'NextJS',
      'AWS Serverless',
      'NodeJS',
      'TypeScript',
      'GraphQL',
      'PostgreSQL',
    ],
    description:
      'Built web and mobile experiences that give young people in Rwanda trusted health education, practical skills, and access to essential products and services.',
    image: '/mockups/cyberrwanda.png',
  },
  {
    gradient: 'bg-gradient-to-b from-purple-300 to-purple-400',
    text: 'text-purple-900',
    span: 'col-span-1 lg:col-span-3',
    company: 'Thena',
    linkTo: 'https://thena.ai/',
    skills: ['React', 'NextJS', 'TypeScript', 'NodeJS', 'MongoDB'],
    description:
      'Engineered a customer operations platform that turns high-volume Slack conversations into organized, trackable, and measurable support workflows.',
    image: '/mockups/thena.png',
  },
  {
    gradient: 'bg-gradient-to-b from-cyan-300 to-cyan-400',
    text: 'text-cyan-900',
    span: 'col-span-1 lg:col-span-2',
    company: 'Taloflow',
    linkTo: 'https://taloflow.ai/',
    skills: ['React', 'NextJS', 'MongoDB', 'GraphQL'],
    description:
      'Built a technology-evaluation workflow that transforms complex requirements into structured vendor comparisons in minutes.',
    image: '/mockups/taloflow.png',
  },
  {
    gradient: 'bg-gradient-to-b from-red-300 to-red-400',
    text: 'text-red-900',
    span: 'col-span-1 lg:col-span-4',
    company: 'FluxForms',
    linkTo: 'https://fluxforms.xyz/',
    skills: ['React', 'Node', 'TypeScript', 'PostgreSQL', 'NextJS'],
    description:
      'Created a no-code form and analytics product that helps teams collect structured data and understand results without a custom reporting stack.',
    image: '/mockups/fluxforms.png',
  },
  {
    gradient: 'bg-gradient-to-b from-blue-300 to-blue-400',
    text: 'text-blue-900',
    span: 'col-span-1 lg:col-span-3',
    company: 'Archimydes',
    linkTo: 'https://archimydes.dev/',
    skills: [
      'React',
      'React Native',
      'NextJS',
      'AWS Serverless',
      'NodeJS',
      'TypeScript',
      'GraphQL',
      'PostgreSQL',
    ],
    description:
      'Delivered scalable web and mobile products for an engineering consultancy working across software development, integrations, and digital transformation.',
    image: '/mockups/archimydes.png',
  },
  {
    gradient: 'bg-gradient-to-b from-yellow-300 to-yellow-400',
    text: 'text-yellow-900',
    span: 'col-span-1 lg:col-span-3',
    company: 'Conwaste',
    linkTo:
      'https://play.google.com/store/apps/details?id=com.conwaste.app&hl=en&gl=US',
    skills: ['React', 'NextJS', 'TypeScript', 'NodeJS', 'MongoDB'],
    description:
      'Built a municipal waste app for Puerto Rico with collection schedules, disposal guidance, and issue reporting in one accessible mobile experience.',
    image: '/mockups/conwaste.png',
  },
];

export const headerItemData = [
  {
    title: 'About',
    link: '/#about',
    icon: <User className="w-4 h-4" />,
  },
  {
    title: 'Experience',
    link: '/#experience',
    icon: <Briefcase className="w-4 h-4" />,
  },
  {
    title: 'Systems',
    link: '/#systems',
    icon: <FolderKanban className="w-4 h-4" />,
  },
  {
    title: 'Open Source',
    link: '/open-source',
    icon: <Code className="w-4 h-4" />,
  },
];

export const skillsData = [
  {
    title: 'React.js',
    icon: <TbBrandReact className="mr-2 h-4 w-4" />,
  },
  {
    title: 'JavaScript',
    icon: <TbBrandJavascript className="mr-2 h-4 w-4" />,
  },
  {
    title: 'TypeScript',
    icon: <TbBrandTypescript className="mr-2 h-4 w-4" />,
  },
  {
    title: 'Node.js',
    icon: <TbBrandNodejs className="mr-2 h-4 w-4" />,
  },
  {
    title: 'GraphQL',
    icon: <TbBrandGraphql className="mr-2 h-4 w-4" />,
  },
  {
    title: 'React Native',
    icon: <TbBrandReactNative className="mr-2 h-4 w-4" />,
  },
  {
    title: 'Python',
    icon: <TbBrandPython className="mr-2 h-4 w-4" />,
  },
  {
    title: 'Golang',
    icon: <TbBrandGolang className="mr-2 h-4 w-4" />,
  },
  {
    title: 'AWS',
    icon: <TbBrandAws className="mr-2 h-4 w-4" />,
  },
  {
    title: 'Docker',
    icon: <TbBrandDocker className="mr-2 h-4 w-4" />,
  },
  {
    title: 'SQL',
    icon: <TbSql className="mr-2 h-4 w-4" />,
  },
];

export const skillColors = [
  {
    bgColor: 'bg-blue-100 border border-blue-200',
    textColor: 'text-blue-900',
  },
  {
    bgColor: 'bg-yellow-100 border border-yellow-200',
    textColor: 'text-yellow-900',
  },
  {
    bgColor: 'bg-indigo-100 border border-indigo-200',
    textColor: 'text-indigo-900',
  },
  {
    bgColor: 'bg-green-100 border border-green-200',
    textColor: 'text-green-900',
  },
  {
    bgColor: 'bg-pink-100 border border-pink-200',
    textColor: 'text-pink-900',
  },
  {
    bgColor: 'bg-cyan-100 border border-cyan-200',
    textColor: 'text-cyan-900',
  },
  {
    bgColor: 'bg-orange-100 border border-orange-200',
    textColor: 'text-orange-900',
  },
  {
    bgColor: 'bg-teal-100 border border-teal-200',
    textColor: 'text-teal-900',
  },
  {
    bgColor: 'bg-purple-100 border border-purple-200',
    textColor: 'text-purple-900',
  },
  {
    bgColor: 'bg-slate-100 border border-slate-200 ',
    textColor: 'text-slate-900',
  },
  {
    bgColor: 'bg-red-100 border border-red-200 ',
    textColor: 'text-red-900',
  },
];
