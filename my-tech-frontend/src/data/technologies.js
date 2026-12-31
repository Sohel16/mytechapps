import { reactTopics } from './reactTopics'
import { javascriptTopics } from './javascriptTopics'
import { hostingTopics } from './hostingTopics'
import { nodeTopics } from './nodeTopics'
import { dataEngineeringTopics } from './dataEngineeringTopics'

export const technologies = [
  {
    id: 'react',
    name: 'React.js',
    icon: '⚛️',
    description: 'A JavaScript library for building user interfaces with component-based architecture',
    color: '#266a7a',
    docsUrl: 'https://react.dev/learn',
    topics: reactTopics,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    icon: '🟢',
    description: 'JavaScript runtime built on Chrome V8 engine for building scalable server-side applications',
    color: '#426c4d',
    docsUrl: 'https://nodejs.org/en/learn',
    exampleInstructions: 'Save the example as a .mjs file and run it with Node.js unless the lesson says otherwise:',
    topics: nodeTopics,
  },
  {
    id: 'data-engineering',
    name: 'Data Engineering',
    icon: '🗂️',
    description: 'Learn to build reliable data pipelines, warehouses, and analytics systems',
    color: '#695a87',
    docsUrl: 'https://www.postgresql.org/docs/current/tutorial.html',
    topics: dataEngineeringTopics,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: '🟨',
    description: 'A programming language for creating interactive websites and applications',
    color: '#8a5a20',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
    exampleInstructions: 'Run this example in your browser’s developer console:',
    topics: javascriptTopics,
  },
  {
    id: 'hosting',
    name: 'Hosting & Deployment',
    icon: '☁️',
    description: 'Step-by-step guides to deploy and operate full-stack apps on Railway and AWS',
    color: '#526a83',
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
    color: '#426987',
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
