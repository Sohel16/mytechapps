import { reactTopics } from './reactTopics'
import { javascriptTopics } from './javascriptTopics'
import { hostingTopics } from './hostingTopics'

export const technologies = [
  {
    id: 'react',
    name: 'React.js',
    icon: '⚛️',
    description: 'A JavaScript library for building user interfaces with component-based architecture',
    color: '#61dafb',
    docsUrl: 'https://react.dev/learn',
    topics: reactTopics,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    icon: '🟢',
    description: 'JavaScript runtime built on Chrome V8 engine for building scalable server-side applications',
    color: '#68a063',
    docsUrl: 'https://nodejs.org/en/learn',
    topics: [
      {
        id: 'introduction',
        title: 'Introduction',
        content: 'Node.js runs JavaScript outside the browser. It is commonly used to build web servers, command-line tools, and applications that work with files or databases.',
      },
      {
        id: 'modules-and-packages',
        title: 'Modules and packages',
        content: 'Modules organize code into reusable files. npm manages packages and records a project’s dependencies and scripts in package.json.',
      },
      {
        id: 'building-an-api',
        title: 'Building an API',
        content: 'An API receives requests and sends responses. In an Express application, routes map HTTP methods and paths to functions that handle each request.',
      },
    ],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: '🟨',
    description: 'A programming language for creating interactive websites and applications',
    color: '#b45309',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
    exampleInstructions: 'Run this example in your browser’s developer console:',
    topics: javascriptTopics,
  },
  {
    id: 'hosting',
    name: 'Hosting & Deployment',
    icon: '☁️',
    description: 'Step-by-step guides to deploy and operate full-stack apps on Railway and AWS',
    color: '#4f46e5',
    docsUrl: 'https://docs.railway.com/deployments/monorepo',
    resourceLabel: 'Read the provider documentation ↗',
    defaultTopicId: 'aws-overview',
    groups: [
      {
        id: 'aws',
        label: 'AWS',
        topicIds: ['aws-overview', 'overview', 'prepare-app', 'aws-networking', 'aws-database', 'aws-container', 'aws-api', 'aws-frontend', 'aws-launch'],
      },
      {
        id: 'railway',
        label: 'Railway',
        topicIds: ['railway-project', 'overview', 'prepare-app', 'railway-backend', 'railway-frontend', 'railway-schema', 'railway-verify'],
      },
    ],
    topics: hostingTopics,
  },
  {
    id: 'python',
    name: 'Python',
    icon: '🐍',
    description: 'A versatile programming language for backend development, data science, and automation',
    color: '#3776ab',
    docsUrl: 'https://docs.python.org/3/tutorial/',
    topics: [
      {
        id: 'introduction',
        title: 'Introduction',
        content: 'Python is a general-purpose programming language used for web development, automation, data analysis, and more. Its syntax emphasizes readability.',
      },
      {
        id: 'variables-and-types',
        title: 'Variables and types',
        content: 'Variables give names to values. Common Python types include strings for text, numbers for calculations, lists for ordered collections, and dictionaries for key-value data.',
      },
      {
        id: 'functions',
        title: 'Functions',
        content: 'Functions group reusable instructions under a name. Define a function with def, pass it arguments, and use return to provide a result to the caller.',
      },
    ],
  },
]
