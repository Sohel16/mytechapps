export const hostingTopics = [
  {
    id: 'overview',
    title: 'Start here: hosting overview',
    content: 'This guide follows a React/Vite frontend, a Node/Express API, and a PostgreSQL database in one GitHub repository. Railway is the simpler starting point; the AWS path uses separate managed services and requires more networking and operational work.',
    docsUrl: 'https://docs.railway.com/deployments/monorepo',
    sections: [
      {
        title: 'How the pieces connect',
        steps: [
          'A visitor opens the frontend over HTTPS. The browser then calls the API using its public HTTPS URL.',
          'The API validates requests and connects to PostgreSQL over a private network. The browser must never connect directly to the database.',
          'Railway can host the frontend, API, and database as separate services. On AWS this guide uses CloudFront and S3, an ECS Fargate service behind an Application Load Balancer, and Amazon RDS.',
          'Start with a test or staging environment and sample data. Review each provider’s current pricing, quotas, backups, and security settings before deploying.',
        ],
      },
    ],
  },
  {
    id: 'prepare-app',
    title: 'Prepare the application',
    content: 'Check the application and repository before creating cloud resources.',
    docsUrl: 'https://vite.dev/guide/env-and-mode',
    sections: [
      {
        title: 'Preparation checklist',
        steps: [
          'Push the frontend and backend folders, package.json files, lockfiles, and database schema to GitHub. Do not commit .env files, credentials, or node_modules. If a secret was exposed, rotate it.',
          'Install a compatible Node.js version locally, run npm ci in each app directory, and verify npm run build in the frontend and npm start in the backend.',
          'Make the API listen on process.env.PORT and expose a health endpoint. This project provides GET /api/health, which confirms the web server responds but does not check the database.',
          'Configure the backend DATABASE_URL, JWT_SECRET, and FRONTEND_URL separately from the frontend VITE_API_URL. Only publish values safe for anyone to see in VITE_ variables; Vite includes them in the browser bundle at build time.',
          'Plan database initialization, migration, backups, and recovery. The included setup.sql creates tables once; it is not an idempotent migration and must not be rerun blindly against an existing database.',
        ],
      },
    ],
  },
  {
    id: 'railway-project',
    title: 'Railway: project and database',
    content: 'Create a Railway project with a backend service, PostgreSQL service, and a frontend Website from the same GitHub repository.',
    docsUrl: 'https://docs.railway.com/databases/postgresql',
    sections: [
      {
        title: 'Create the services',
        steps: [
          'Sign in to Railway, create a project from your GitHub repository, and authorize repository access. Use a staging environment while testing.',
          'Set the backend service root directory to my-tech-backend, then set the start command to npm start if it is not detected. Confirm the deployment uses the intended branch.',
          'Add PostgreSQL from the project canvas. Wait until it is running and confirm that it has persistent storage; configure backups and test a restore according to your plan.',
          'Keep PostgreSQL on Railway’s private network. The backend can reference the database service without making the database publicly accessible.',
        ],
      },
    ],
  },
  {
    id: 'railway-backend',
    title: 'Railway: configure the API',
    content: 'Connect the API to the database and create its public HTTPS endpoint.',
    docsUrl: 'https://railway.com/guides/express',
    sections: [
      {
        title: 'Backend settings',
        steps: [
          'In the backend Variables tab set DATABASE_URL to a reference to the PostgreSQL service, such as ${{Postgres.DATABASE_URL}}. Replace Postgres with your actual service name.',
          'Set JWT_SECRET to a long, unique random secret using Railway’s variables UI. Do not put it in Git or a VITE_ variable.',
          'Set FRONTEND_URL to the exact public frontend origin, including https:// and without a trailing slash. If the frontend domain is not available yet, set this after creating the Website and redeploy.',
          'The API prefers DATABASE_URL over DB_HOST, DB_PORT, DB_NAME, DB_USER, and DB_PASSWORD; use one approach consistently. Railway supplies PORT automatically.',
          'Deploy, then in Settings > Networking generate a public domain. Open https://YOUR-API-DOMAIN/api/health and check the deployment logs if it fails.',
        ],
      },
    ],
  },
  {
    id: 'railway-frontend',
    title: 'Railway: deploy the frontend',
    content: 'A Vite build produces static files; it needs a static website host rather than the development server.',
    docsUrl: 'https://docs.railway.com/websites',
    sections: [
      {
        title: 'Create a Website',
        steps: [
          'From the project canvas add a Website connected to the same GitHub repository. Set its root directory to my-tech-frontend.',
          'Configure npm run build as the build command if needed and dist as the output directory. Use Railway’s static Website mode; do not use npm run dev as the production server.',
          'Set the Website build variable VITE_API_URL to the API’s public HTTPS origin, for example https://YOUR-API-DOMAIN. Do not append /api because this app adds the path itself.',
          'Deploy and record the Website HTTPS URL. Set the backend FRONTEND_URL to that exact origin, then redeploy the backend if required.',
          'Confirm the Website serves index.html as its SPA fallback, so refreshing a route such as /login or /technologies/react/introduction works. Railway Websites normally detect Vite SPA fallback; configure it explicitly if needed.',
        ],
      },
    ],
  },
  {
    id: 'railway-schema',
    title: 'Railway: initialize the database',
    content: 'A running database does not automatically contain your application tables. Initialize a new, empty database before testing signup.',
    docsUrl: 'https://docs.railway.com/cli/connect',
    sections: [
      {
        title: 'Run the schema once',
        steps: [
          'Verify the selected Railway project and environment are the intended staging database. Never run setup.sql against production without confirming its existing schema and taking a backup.',
          'Install the Railway CLI and PostgreSQL client tools such as psql on your computer, sign in with railway login, and link your local folder to the correct Railway project and environment.',
          'From your local my-tech-backend folder, run railway connect Postgres, replacing Postgres with your database service name. Railway can open a tunnel when the database has no public TCP proxy; keep the database private.',
          'Inside psql, run \\i setup.sql once against the selected database. Confirm the users and feedback tables exist with \\dt, then exit with \\q.',
          'For later changes, use versioned migrations instead of rerunning this initial schema. If the schema already exists, inspect it and plan a migration rather than dropping tables.',
        ],
      },
    ],
  },
  {
    id: 'railway-verify',
    title: 'Railway: test and troubleshoot',
    content: 'Test each connection independently before sharing the application.',
    docsUrl: 'https://docs.railway.com/observability',
    sections: [
      {
        title: 'Verify the deployment',
        steps: [
          'Open the API /api/health URL directly. If it fails, inspect the backend build and deployment logs, root directory, start command, port, and public domain.',
          'Open the frontend and refresh a nested route. If refreshing returns 404, fix the Website SPA fallback and redeploy.',
          'Use a test account to check signup, login, and feedback. If the browser reports a network or CORS error, verify the built VITE_API_URL, backend FRONTEND_URL, HTTPS, and redeployments.',
          'If the API returns a server error, inspect backend logs without sharing credentials. Check the PostgreSQL service, DATABASE_URL reference, schema, and JWT_SECRET. The health endpoint alone does not prove database connectivity.',
          'Add a custom domain and follow Railway’s DNS instructions if desired. Set spending alerts, monitor service and database usage, and verify backups and recovery.',
        ],
      },
    ],
  },
  {
    id: 'aws-overview',
    title: 'AWS: architecture and costs',
    content: 'One AWS architecture serves the frontend with private S3 and CloudFront, runs the API on ECS Fargate behind an Application Load Balancer, and stores data in a private RDS PostgreSQL database.',
    docsUrl: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html',
    sections: [
      {
        title: 'Before you build',
        steps: [
          'Choose one AWS Region for ECS, the load balancer, ECR, and RDS. CloudFront is global; its custom-domain certificate must be in us-east-1.',
          'Estimate costs for Fargate, the load balancer, RDS, storage, NAT gateways, CloudFront, and data transfer. Budgets alert you but do not automatically cap spending.',
          'Enable MFA, use a least-privilege IAM identity instead of the root user for daily work, and create a billing budget and alerts.',
          'Use separate staging resources and sample data first. This guide outlines one production-style architecture, not a free-tier guarantee.',
        ],
      },
    ],
  },
  {
    id: 'aws-networking',
    title: 'AWS: VPC and security groups',
    content: 'Place public and private resources in a VPC spanning at least two Availability Zones.',
    docsUrl: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-task-networking.html',
    sections: [
      {
        title: 'Create the network',
        steps: [
          'Create a VPC with DNS support, public subnets for the internet-facing load balancer, and private subnets for Fargate tasks and the RDS database across at least two Availability Zones.',
          'Route public subnets to an internet gateway. Give private task subnets outbound access via NAT or configure all required VPC endpoints for ECR, S3, logs, and secrets; NAT and endpoints can incur charges.',
          'Create a load-balancer security group allowing inbound HTTPS on 443 from the internet. Optionally allow HTTP on 80 only to redirect to HTTPS.',
          'Create a task security group allowing inbound application traffic on port 5000 only from the load-balancer security group.',
          'Create a database security group allowing inbound PostgreSQL on port 5432 only from the task security group and, when needed, a controlled migration task security group. Do not expose RDS publicly.',
        ],
      },
    ],
  },
  {
    id: 'aws-database',
    title: 'AWS: RDS PostgreSQL',
    content: 'Provision a private database and configure secure connectivity from the API.',
    docsUrl: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html',
    sections: [
      {
        title: 'Database setup',
        steps: [
          'Create an RDS PostgreSQL database in the VPC’s private database subnets. Choose the database security group, disable public access, enable encryption and automated backups, and select suitable retention and availability settings.',
          'Store credentials in AWS Secrets Manager, not in Git or frontend variables. Use a least-privilege application database user and separate migration credentials.',
          'Configure the Node PostgreSQL client to verify TLS using the current RDS CA bundle and hostname. The project’s current database configuration does not explicitly configure certificate verification; implement and test this before production.',
          'Apply setup.sql once to a new empty database through a controlled task or administrator connection inside the VPC, using a secure credential. For existing data use versioned migrations and test restore procedures.',
          'Record the private RDS endpoint, port, database name, and secret reference for the ECS configuration. Do not put a private database address in the browser.',
        ],
      },
    ],
  },
  {
    id: 'aws-container',
    title: 'AWS: package and publish the API',
    content: 'Package the backend as a container and publish it to a private Amazon ECR repository.',
    docsUrl: 'https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-push-ecr-image.html',
    sections: [
      {
        title: 'Create the container image',
        steps: [
          'Install Docker and the AWS CLI locally, configure a least-privilege AWS identity, and create a private ECR repository in your chosen Region.',
          'In my-tech-backend, create a .dockerignore excluding node_modules, .env, .env.*, .git, and logs. This keeps local dependencies and secrets out of the build context.',
          'Create a Dockerfile like the one below in my-tech-backend. Update the Node image to a supported version appropriate for your dependencies, and test the image locally without putting secrets in it.',
          'Follow the ECR console’s View push commands to authenticate Docker, build, tag, and push the image. Keep the image URI for the ECS task definition.',
        ],
        code: `FROM node:22-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
ENV NODE_ENV=production
USER node
CMD ["npm", "start"]`,
      },
    ],
  },
  {
    id: 'aws-api',
    title: 'AWS: ECS and load balancer',
    content: 'Run the backend container on Fargate and expose it through an HTTPS load balancer.',
    docsUrl: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/create-service-console-v2.html',
    sections: [
      {
        title: 'Create the API service',
        steps: [
          'Create a CloudWatch log group and an ECS cluster. Create a Fargate task definition with the ECR image, container port 5000, PORT=5000, and a task execution role that can pull the image, write logs, and read the required secrets.',
          'Inject DATABASE_URL and JWT_SECRET from Secrets Manager into the container. Set FRONTEND_URL to the exact HTTPS frontend origin. Give the app only the IAM permissions it actually needs.',
          'Create an internet-facing Application Load Balancer in the public subnets with its security group. Create an IP-type target group on port 5000 with /api/health as the health check.',
          'Create an ECS service in the private task subnets, attach the task security group, and connect it to the target group. Confirm private tasks have the required outbound routes and healthy targets.',
          'Request or import an ACM certificate in the same Region as the load balancer. Add an HTTPS listener on 443 and forward to the target group; point an API DNS name to the load balancer. Optionally redirect HTTP to HTTPS.',
          'Test https://YOUR-API-DOMAIN/api/health and inspect ECS and load balancer logs when tasks or health checks fail. This check does not verify database access.',
        ],
      },
    ],
  },
  {
    id: 'aws-frontend',
    title: 'AWS: S3 and CloudFront',
    content: 'Build the frontend with the public API URL, then serve it through CloudFront while keeping the S3 bucket private.',
    docsUrl: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html',
    sections: [
      {
        title: 'Publish the frontend',
        steps: [
          'In my-tech-frontend, set VITE_API_URL to the public API HTTPS origin in your build environment, then run npm ci and npm run build. Vite embeds this value at build time; rebuild when it changes.',
          'Create a private S3 bucket with public access blocked and upload the contents of dist to the bucket root. Do not enable a public website endpoint for this private-origin design.',
          'Create a CloudFront distribution using the S3 bucket’s REST origin and Origin Access Control (OAC). Apply the generated bucket policy so only the distribution can read the files; set index.html as the default root object.',
          'Configure SPA routing with a viewer-request rewrite for frontend navigation routes to /index.html. Do not rewrite API calls or static asset requests; test that missing assets still return an error.',
          'For a custom frontend domain, request or import an ACM certificate in us-east-1, add the domain and certificate to CloudFront, and create the matching DNS record. Wait for distribution deployment and certificate validation.',
          'Set the backend FRONTEND_URL to the exact frontend HTTPS origin, deploy a new ECS task, and confirm the API’s TLS certificate matches its public domain.',
        ],
      },
    ],
  },
  {
    id: 'aws-launch',
    title: 'AWS: launch and operations',
    content: 'Verify the complete application and plan for maintenance before inviting real users.',
    docsUrl: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html',
    sections: [
      {
        title: 'Test and operate',
        steps: [
          'Open the frontend over HTTPS and refresh a nested route. Confirm the browser calls the intended API URL; inspect network requests for TLS, CORS, or mixed-content errors.',
          'Use a test account to exercise signup, login, and feedback. Confirm rows reach the intended RDS database and inspect CloudWatch logs without exposing secrets.',
          'Configure CloudWatch alarms for task health and errors, review billing alerts, enable database backups, and practice restoring to a separate database.',
          'Review security before public use: least-privilege IAM, private database access, input validation, authentication and authorization, rate limiting, secret rotation, and dependency updates.',
          'Automate builds and deployments after the manual path works. Document how to roll back the frontend, ECS image, and database changes; do not assume an app rollback reverses a migration.',
          'Delete unneeded test resources when finished. Stopped tasks do not necessarily remove charges for the load balancer, database, NAT gateways, storage, or other provisioned services.',
        ],
      },
    ],
  },
]
