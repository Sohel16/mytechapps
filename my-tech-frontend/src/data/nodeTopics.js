export const nodeTopics = [
  {
    id: 'introduction',
    title: 'Introduction and setup',
    content: 'Node.js runs JavaScript outside a browser. Install an active LTS release from nodejs.org, then check node --version and npm --version in a terminal. Create a file named hello.mjs and run node hello.mjs. The .mjs extension tells Node to use ES modules.',
    docsUrl: 'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs',
    example: `console.log('Hello from Node.js!')
console.log('Node version:', process.version)`,
    sections: [{ title: 'Practice', steps: ['Change the greeting and run the file again.', 'Read the JavaScript learning path first if variables, functions, or promises are unfamiliar.'] }],
  },
  {
    id: 'runtime-and-architecture',
    title: 'Fundamentals: how Node works',
    content: 'Node combines the V8 JavaScript engine with Node APIs and libuv. JavaScript normally runs on one main thread, while Node delegates many I/O operations and some other work. Node is a runtime, not a browser: APIs such as document are not available by default.',
    docsUrl: 'https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop',
    sections: [{ title: 'Practice', steps: ['Explain the roles of V8, Node APIs, and the event loop in your own words.', 'Compare an I/O-heavy API with a CPU-heavy image-processing task.', 'Find the Node.js version and platform using process.version and process.platform.'] }],
  },
  {
    id: 'modules-and-packages',
    title: 'Modules and packages',
    content: 'Modules split code into files. Node supports ES modules (import/export) and CommonJS (require/module.exports); .mjs always uses ES modules. npm manages third-party dependencies. Run npm init -y to create package.json, npm install package-name to add a dependency, and npm ci to install exactly from a committed lockfile.',
    docsUrl: 'https://nodejs.org/api/esm.html',
    sections: [{
      title: 'Create and import a module',
      steps: ['Create a folder with the two files below, then run node app.mjs.', 'Keep package.json and package-lock.json in version control, but do not commit node_modules.'],
      code: `// math.mjs
export function add(a, b) { return a + b }

// app.mjs
import { add } from './math.mjs'
console.log(add(2, 3))`,
    }],
  },
  {
    id: 'commonjs-and-esm',
    title: 'Fundamentals: CommonJS and ES modules',
    content: 'CommonJS uses require and module.exports; ES modules use import and export. Files ending in .cjs are CommonJS and .mjs are ES modules. For .js files, package.json type affects interpretation. Avoid mixing module systems without understanding their interoperability rules.',
    docsUrl: 'https://nodejs.org/api/modules.html',
    sections: [{
      title: 'CommonJS example',
      steps: ['Create the two files below in the same practice directory and run node app.cjs.', 'Compare this with the ES module example in Modules and packages.'],
      code: `// math.cjs
function multiply(a, b) { return a * b }
module.exports = { multiply }

// app.cjs
const { multiply } = require('./math.cjs')
console.log(multiply(3, 4)) // 12`,
    }],
  },
  {
    id: 'npm-scripts',
    title: 'npm scripts and dependencies',
    content: 'Scripts in package.json give a project repeatable commands. Runtime dependencies are needed by the application; development dependencies are for tools such as test runners. Use npm install -D for development-only packages and review packages before adding them.',
    docsUrl: 'https://docs.npmjs.com/cli/using-npm/scripts',
    sections: [{
      title: 'Define a start command',
      steps: ['Add the scripts property to package.json and create app.mjs.', 'Run npm start. Use npm run followed by the name for other scripts.'],
      code: `{
  "scripts": {
    "start": "node app.mjs",
    "test": "node --test"
  }
}`,
    }],
  },
  {
    id: 'package-versions',
    title: 'Fundamentals: dependency versions',
    content: 'package.json declares acceptable dependency ranges; package-lock.json records a resolved dependency tree for reproducible installs. A caret range can allow compatible updates under semantic versioning, but a version number alone does not guarantee safety or compatibility.',
    docsUrl: 'https://docs.npmjs.com/about-semantic-versioning',
    sections: [{ title: 'Practice', steps: ['In a separate practice project, inspect package.json and package-lock.json after installing a package.', 'Compare npm install with npm ci, which requires a matching lockfile and replaces the existing installation.', 'Review changelogs, run tests, and audit dependencies before deploying upgrades.'] }],
  },
  {
    id: 'buffers-and-encoding',
    title: 'Fundamentals: buffers and encoding',
    content: 'A Buffer stores bytes. Text encodings such as UTF-8 map characters to bytes, so string length and byte length can differ. Decode bytes with the correct encoding and validate binary input rather than assuming it is text.',
    docsUrl: 'https://nodejs.org/api/buffer.html',
    example: `import { Buffer } from 'node:buffer'
const text = 'café'
const bytes = Buffer.from(text, 'utf8')
console.log('Characters:', [...text].length)
console.log('Bytes:', bytes.length)
console.log('Decoded:', bytes.toString('utf8'))`,
    sections: [{ title: 'Practice', steps: ['Compare the byte length of plain ASCII text and text with accented characters.', 'Explain why byte limits and character limits are not always interchangeable.'] }],
  },
  {
    id: 'urls-and-query-parameters',
    title: 'Fundamentals: URLs and query parameters',
    content: 'The built-in WHATWG URL API parses and builds URLs. URLSearchParams handles query-string encoding. Treat URLs supplied by users as untrusted; do not blindly fetch arbitrary destinations from a server.',
    docsUrl: 'https://nodejs.org/api/url.html',
    example: `const url = new URL('https://example.com/search')
url.searchParams.set('q', 'node streams')
url.searchParams.set('page', '2')
console.log(url.href)
console.log(url.searchParams.get('q'))`,
    sections: [{ title: 'Practice', steps: ['Add a query parameter containing spaces and inspect its encoded form.', 'Parse a URL and inspect its protocol, hostname, pathname, and parameters.'] }],
  },
  {
    id: 'async-and-event-loop',
    title: 'Async code and the event loop',
    content: 'Node can start I/O without blocking while it waits for the result. Promises represent eventual results; await pauses the current async function, not the whole process. CPU-heavy synchronous work can still block the event loop and delay other requests.',
    docsUrl: 'https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop',
    example: `import { setTimeout as delay } from 'node:timers/promises'

async function main() {
  console.log('Starting')
  await delay(100)
  console.log('Finished')
}
main().catch(console.error)`,
    sections: [{ title: 'Practice', steps: ['Start two independent delays before awaiting Promise.all; compare the elapsed time with awaiting them one after the other.'] }],
  },
  {
    id: 'promise-concurrency',
    title: 'Async: promises and concurrency',
    content: 'Start independent asynchronous operations before awaiting Promise.all to let them overlap. Promise.all rejects if any input rejects but does not cancel the others; Promise.allSettled reports each outcome. Limit concurrency when processing large numbers of operations.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all',
    example: `import { setTimeout as delay } from 'node:timers/promises'

async function load(label, milliseconds) {
  await delay(milliseconds)
  return label
}
const results = await Promise.all([load('first', 100), load('second', 100)])
console.log(results)`,
    sections: [{ title: 'Practice', steps: ['Compare the duration of Promise.all with awaiting the operations one at a time.', 'Replace one result with a rejection and handle it with Promise.allSettled.', 'Design a concurrency limit before applying this pattern to thousands of requests.'] }],
  },
  {
    id: 'timers-and-microtasks',
    title: 'Async: timers and microtasks',
    content: 'A timer schedules a callback no earlier than its delay; actual timing depends on the event loop. Promise callbacks are microtasks. Node also has process.nextTick and setImmediate, whose scheduling differs by context, so do not depend on unspecified relative ordering.',
    docsUrl: 'https://nodejs.org/en/learn/asynchronous-work/understanding-setimmediate',
    example: `console.log('start')
Promise.resolve().then(() => console.log('promise'))
setTimeout(() => console.log('timer'), 0)
console.log('end')`,
    sections: [{ title: 'Practice', steps: ['Predict the order of the synchronous messages and the promise callback.', 'Explain why a zero-delay timer is not a precise clock.', 'Read the linked guide before depending on ordering among Node scheduling APIs.'] }],
  },
  {
    id: 'abort-and-timeouts',
    title: 'Async: cancellation and timeouts',
    content: 'AbortController lets compatible APIs stop work that is no longer needed. Cancellation is cooperative: it only affects operations that support the signal and does not undo work already performed. Always handle cancellation and other failures.',
    docsUrl: 'https://nodejs.org/api/globals.html#class-abortcontroller',
    example: `import { setTimeout as delay } from 'node:timers/promises'

const controller = new AbortController()
const pending = delay(5000, 'finished', { signal: controller.signal })
controller.abort()
try {
  console.log(await pending)
} catch (error) {
  if (error.name === 'AbortError') console.log('Cancelled')
  else throw error
}`,
    sections: [{ title: 'Practice', steps: ['Remove controller.abort() and observe the successful result.', 'Use a signal with fetch to bound how long a request may wait.'] }],
  },
  {
    id: 'errors',
    title: 'Errors and validation',
    content: 'Validate input at boundaries and handle failures where you can add useful context. Use try/catch around awaited operations, return an appropriate error to callers, and avoid exposing stack traces or secrets to clients.',
    docsUrl: 'https://nodejs.org/api/errors.html',
    example: `function divide(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) {
    throw new Error('Provide finite numbers and a nonzero divisor')
  }
  return a / b
}
try {
  console.log(divide(10, 0))
} catch (error) {
  console.error(error.message)
}`,
  },
  {
    id: 'files-and-paths',
    title: 'Files and paths',
    content: 'The built-in fs/promises module reads and writes files asynchronously. Resolve paths intentionally: relative paths depend on the working directory. Never use an untrusted filename directly to access arbitrary server files.',
    docsUrl: 'https://nodejs.org/api/fs.html',
    example: `import { writeFile, readFile } from 'node:fs/promises'
import { join } from 'node:path'

const file = join(process.cwd(), 'notes.txt')
await writeFile(file, 'Learning Node.js\\n', 'utf8')
console.log(await readFile(file, 'utf8'))`,
    sections: [{ title: 'Practice', steps: ['Run this in a practice directory: it overwrites notes.txt there.', 'Change the message, then read the file again.'] }],
  },
  {
    id: 'json-files',
    title: 'Files: reading and validating JSON',
    content: 'JSON.parse can throw for invalid input and parsed values can have unexpected shapes. Validate the properties you need before using them. Read only files you expect and surface meaningful errors to the caller.',
    docsUrl: 'https://nodejs.org/api/fs.html#fspromisesreadfilepath-options',
    example: `import { readFile } from 'node:fs/promises'

try {
  const config = JSON.parse(await readFile('settings.json', 'utf8'))
  if (typeof config.name !== 'string' || !config.name.trim()) {
    throw new Error('settings.json must contain a nonempty name')
  }
  console.log('Hello,', config.name)
} catch (error) {
  console.error('Could not load settings:', error.message)
  process.exitCode = 1
}`,
    sections: [{ title: 'Practice', steps: ['Create settings.json containing {"name":"Ava"} in a practice directory, then run the example.', 'Try invalid JSON and a missing name to observe both error cases.'] }],
  },
  {
    id: 'file-paths-and-urls',
    title: 'Files: paths and module locations',
    content: 'process.cwd() points to the working directory, which can differ depending on where a command is run. In ES modules, import.meta.url identifies the current module; fileURLToPath converts its URL to a filesystem path. Use path utilities instead of manually concatenating separators.',
    docsUrl: 'https://nodejs.org/api/esm.html#importmetaurl',
    example: `import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const currentFile = fileURLToPath(import.meta.url)
const moduleDirectory = dirname(currentFile)
console.log('Working directory:', process.cwd())
console.log('Module file:', currentFile)
console.log('Nearby file:', join(moduleDirectory, 'data.txt'))`,
    sections: [{ title: 'Practice', steps: ['Run the same file from different working directories and compare the paths.', 'Explain why user-provided filenames need validation and access controls.'] }],
  },
  {
    id: 'environment-and-cli',
    title: 'Environment and command-line input',
    content: 'Environment variables configure a process without hardcoding deployment-specific values. Command-line arguments are available in process.argv. Validate configuration at startup and keep real credentials in a secret manager or an untracked environment file.',
    docsUrl: 'https://nodejs.org/api/process.html',
    example: `const name = process.argv[2] || 'learner'
const greeting = process.env.GREETING || 'Hello'
console.log(greeting + ', ' + name + '!')`,
    sections: [{ title: 'Practice', steps: ['Run node app.mjs Sam, then change GREETING in your shell and rerun it.', 'Do not put real passwords in source code or commit .env files.'] }],
  },
  {
    id: 'configuration-validation',
    title: 'Configuration: validate at startup',
    content: 'Read configuration from environment variables, validate it before starting a service, and fail clearly when required values are missing or invalid. Environment variables are strings. Do not log credentials or commit environment files containing secrets.',
    docsUrl: 'https://nodejs.org/api/environment_variables.html',
    example: `const portText = process.env.PORT ?? '3000'
const port = Number(portText)
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer from 1 to 65535')
}
console.log('Configured port:', port)`,
    sections: [{ title: 'Practice', steps: ['Run with a valid PORT, then with an invalid value and observe the error.', 'For a real service, validate required database and frontend settings without printing their secret values.'] }],
  },
  {
    id: 'events',
    title: 'Events',
    content: 'EventEmitter lets an object notify listeners when something happens. Listeners execute synchronously when an event is emitted. Handle error events explicitly and remove listeners that are no longer needed.',
    docsUrl: 'https://nodejs.org/api/events.html',
    example: `import { EventEmitter } from 'node:events'
const bus = new EventEmitter()
bus.on('completed', task => console.log('Done:', task))
bus.emit('completed', 'read a file')`,
  },
  {
    id: 'event-emitter-errors',
    title: 'Events: listeners and errors',
    content: 'EventEmitter listeners run synchronously in registration order. An emitted error event without an error listener throws. Remove listeners when they are no longer needed, and avoid using event emission as a substitute for awaited error handling.',
    docsUrl: 'https://nodejs.org/api/events.html#error-events',
    example: `import { EventEmitter } from 'node:events'
const emitter = new EventEmitter()
const onMessage = message => console.log('Received:', message)
emitter.on('message', onMessage)
emitter.on('error', error => console.error('Event error:', error.message))
emitter.emit('message', 'hello')
emitter.off('message', onMessage)
emitter.emit('error', new Error('Example failure'))`,
    sections: [{ title: 'Practice', steps: ['Emit another message after removing the listener and verify that it is not logged.', 'Explain why errors from asynchronous listener work require their own handling.'] }],
  },
  {
    id: 'streams',
    title: 'Streams and large files',
    content: 'Streams process data in chunks instead of loading an entire file into memory. pipeline connects streams, propagates errors, and handles backpressure. Use separate input and output files.',
    docsUrl: 'https://nodejs.org/api/stream.html',
    example: `import { createReadStream, createWriteStream } from 'node:fs'
import { pipeline } from 'node:stream/promises'

await pipeline(
  createReadStream('input.txt'),
  createWriteStream('copy.txt')
)
console.log('Copied')`,
    sections: [{ title: 'Practice', steps: ['Create input.txt in your practice directory and run the example. It overwrites copy.txt.', 'Try a missing input file and observe the error.'] }],
  },
  {
    id: 'transform-streams',
    title: 'Streams: transforms and backpressure',
    content: 'A transform stream consumes input and produces output, which allows processing chunks as they pass through. pipeline forwards failures and handles backpressure. A stream chunk is not necessarily a complete line or record.',
    docsUrl: 'https://nodejs.org/api/stream.html#streampipelinesource-transforms-destination-callback',
    example: `import { Readable, Transform, Writable } from 'node:stream'
import { pipeline } from 'node:stream/promises'

const upper = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase())
  },
})
const output = new Writable({
  write(chunk, encoding, callback) {
    process.stdout.write(chunk)
    callback()
  },
})
await pipeline(Readable.from(['hello ', 'node\\n']), upper, output)`,
    sections: [{ title: 'Practice', steps: ['Change the sample chunks and observe the output.', 'For real UTF-8 data, use a streaming decoder before transforming text because a multibyte character can span chunks.', 'Explain why a proper CSV or line parser must handle records spanning chunks.'] }],
  },
  {
    id: 'http-server',
    title: 'HTTP fundamentals',
    content: 'An HTTP server receives requests and returns status codes, headers, and response bodies. Node includes an HTTP server; frameworks can add routing and middleware. This example listens only on your computer.',
    docsUrl: 'https://nodejs.org/en/learn/getting-started/anatomy-of-an-http-transaction',
    example: `import http from 'node:http'

const server = http.createServer((request, response) => {
  if (request.method === 'GET' && request.url === '/health') {
    response.writeHead(200, { 'Content-Type': 'application/json' })
    response.end(JSON.stringify({ status: 'ok' }))
    return
  }
  response.writeHead(404)
  response.end('Not found')
})
server.listen(3000, '127.0.0.1', () => console.log('http://127.0.0.1:3000'))`,
    sections: [{ title: 'Practice', steps: ['Open http://127.0.0.1:3000/health, then try another path. Stop the server with Ctrl+C.'] }],
  },
  {
    id: 'http-methods-and-status',
    title: 'HTTP: methods and status codes',
    content: 'HTTP methods describe intent: GET reads, POST commonly creates, PUT replaces, PATCH partially updates, and DELETE removes. Status codes communicate outcomes, such as 200 for success, 201 for creation, 400 for invalid input, 404 for a missing resource, and 500 for an unexpected server failure.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods',
    sections: [{ title: 'Practice', steps: ['Design routes and response codes for listing, creating, updating, and deleting tasks.', 'Decide what should happen for an invalid body or a missing task.', 'Remember that GET should not change server state, and document your API’s behavior.'] }],
  },
  {
    id: 'building-an-api',
    title: 'Building an Express API',
    content: 'Express routes map a method and path to a handler. Middleware can parse JSON before a route runs. Validate client input and send a clear status code; in-memory data in this example is lost when the process restarts.',
    docsUrl: 'https://expressjs.com/en/starter/basic-routing.html',
    sections: [{
      title: 'Build a small API',
      steps: ['In a new practice folder run npm init -y and npm install express.', 'Save this as app.mjs, run node app.mjs, and open http://127.0.0.1:3000/tasks.', 'Send POST /tasks with a JSON body such as {"title":"Learn Node"}.'],
      code: `import express from 'express'
const app = express()
app.use(express.json())
const tasks = []

app.get('/tasks', (req, res) => res.json(tasks))
app.post('/tasks', (req, res) => {
  if (typeof req.body?.title !== 'string' || !req.body.title.trim()) {
    return res.status(400).json({ error: 'Title is required' })
  }
  const task = { id: tasks.length + 1, title: req.body.title.trim() }
  tasks.push(task)
  res.status(201).json(task)
})
app.listen(3000, '127.0.0.1', () => console.log('Listening on port 3000'))`,
    }],
  },
  {
    id: 'express-parameters-and-validation',
    title: 'Express: route parameters and validation',
    content: 'Route parameters and query parameters are untrusted strings. Validate format and bounds before using them, return useful client errors, and avoid constructing SQL or file paths from raw input. This example uses a small in-memory list.',
    docsUrl: 'https://expressjs.com/en/guide/routing.html',
    example: `import express from 'express'
const app = express()
const tasks = [{ id: 1, title: 'Learn routes' }]

app.get('/tasks/:id', (req, res) => {
  const rawId = req.params.id
  if (!/^[1-9][0-9]*$/.test(rawId)) {
    return res.status(400).json({ error: 'Invalid task ID' })
  }
  const id = Number(rawId)
  if (!Number.isSafeInteger(id)) return res.status(400).json({ error: 'Invalid task ID' })
  const task = tasks.find(item => item.id === id)
  if (!task) return res.status(404).json({ error: 'Task not found' })
  res.json(task)
})
app.listen(3000, '127.0.0.1', () => console.log('Listening on port 3000'))`,
    sections: [{ title: 'Practice', steps: ['Install Express in a practice project and request /tasks/1, /tasks/2, and /tasks/abc.', 'Add a validated query parameter to limit list results.', 'Stop the practice server with Ctrl+C.'] }],
  },
  {
    id: 'express-router',
    title: 'Express: routers and project structure',
    content: 'Express Router groups related routes and middleware. A small project can separate HTTP routing, business logic, and database access without making the structure more complicated than needed. Keep error handling and validation consistent across routes.',
    docsUrl: 'https://expressjs.com/en/guide/routing.html#express-router',
    sections: [{
      title: 'Split a router into its own file',
      steps: ['Install Express in a practice project, create these two .mjs files, and run node app.mjs.', 'Visit http://127.0.0.1:3000/api/tasks, then stop the server with Ctrl+C.'],
      code: `// tasks.mjs
import { Router } from 'express'
const router = Router()
router.get('/', (req, res) => res.json([{ id: 1, title: 'Practice' }]))
export default router

// app.mjs
import express from 'express'
import tasks from './tasks.mjs'
const app = express()
app.use('/api/tasks', tasks)
app.listen(3000, '127.0.0.1')`,
    }],
  },
  {
    id: 'middleware-and-errors',
    title: 'Middleware and API errors',
    content: 'Express runs middleware in registration order. A middleware function can pass control with next(), while a four-argument error handler can provide consistent responses. Register error handling after the routes.',
    docsUrl: 'https://expressjs.com/en/guide/error-handling.html',
    sections: [{
      title: 'Add an error handler',
      steps: ['Add this after your routes in the Express example.', 'Log errors on the server, but send a generic message to clients rather than exposing internal details.'],
      code: `app.use((err, req, res, next) => {
  console.error(err)
  if (res.headersSent) return next(err)
  res.status(500).json({ error: 'Internal server error' })
})`,
    }],
  },
  {
    id: 'cors-and-browser-requests',
    title: 'HTTP: CORS and browser requests',
    content: 'CORS is a browser-enforced mechanism that controls whether frontend JavaScript can read cross-origin responses. It is not authentication or protection against non-browser clients. Some requests trigger a preflight OPTIONS request; configure only the origins and credentials your app needs.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS',
    sections: [{ title: 'Practice', steps: ['Identify the frontend and API origins, including protocol, host, and port.', 'Configure an explicit trusted origin using a maintained CORS middleware and test a browser request.', 'If using cookies, review credential settings, CSRF defenses, and cookie attributes; do not combine credentialed requests with a wildcard origin.'] }],
  },
  {
    id: 'pagination-and-api-design',
    title: 'API design: pagination and contracts',
    content: 'Large collections should be paginated with a bounded page size and a stable ordering. Offset pagination is simple but may shift as records change; cursor-based pagination can work better for frequently changing datasets. Document request parameters, response shapes, and error cases.',
    docsUrl: 'https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design',
    sections: [{ title: 'Practice', steps: ['Design GET /tasks with a validated page size and deterministic ordering by creation time and ID.', 'Document how an empty page, invalid cursor, and maximum page size are represented.', 'Compare offset and cursor pagination while records are inserted or deleted.'] }],
  },
  {
    id: 'fetch-and-external-apis',
    title: 'Calling external APIs',
    content: 'Modern Node includes fetch for HTTP requests. Check response.ok because an HTTP error status does not by itself reject the promise. Use a timeout, handle network errors, and respect the service’s rate limits.',
    docsUrl: 'https://nodejs.org/en/learn/getting-started/fetch',
    example: `try {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos/1', {
    signal: AbortSignal.timeout(5000),
  })
  if (!response.ok) throw new Error('HTTP ' + response.status)
  console.log(await response.json())
} catch (error) {
  console.error('Request failed:', error.message)
}`,
  },
  {
    id: 'retries-and-idempotency',
    title: 'HTTP: retries and idempotency',
    content: 'A timeout does not prove that the server did not process a request. Retrying a non-idempotent operation can create duplicates. Use bounded retries with backoff and jitter for transient failures, and use server-supported idempotency keys when retrying operations such as payments.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Glossary/Idempotent',
    sections: [{ title: 'Practice', steps: ['Classify a read request and a create request by their expected retry behavior.', 'Design a server-side idempotency-key policy, including storage, expiry, and how to handle conflicting request bodies.', 'Respect Retry-After when appropriate, set a timeout, and stop retrying permanent client errors.'] }],
  },
  {
    id: 'databases',
    title: 'Databases and SQL',
    content: 'A database persists data across restarts. Use a connection pool, parameterized queries, and database constraints. Keep credentials outside source control, and use transactions when multiple writes must succeed or fail together.',
    docsUrl: 'https://node-postgres.com/features/queries',
    sections: [{
      title: 'Query PostgreSQL',
      steps: ['Install pg in a practice project and set DATABASE_URL to a test database you control.', 'Create a users table with id and name columns before running the example.', 'The $1 placeholder keeps user input separate from the SQL command.'],
      code: `import pg from 'pg'
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })
try {
  const result = await pool.query('SELECT id, name FROM users WHERE id = $1', [1])
  console.log(result.rows)
} finally {
  await pool.end()
}`,
    }],
  },
  {
    id: 'database-transactions',
    title: 'Databases: transactions',
    content: 'A transaction makes related database changes succeed or fail together. All statements in a PostgreSQL transaction must use the same checked-out client. Roll back on failure, release the client, and use constraints and appropriate isolation for concurrent operations.',
    docsUrl: 'https://node-postgres.com/features/transactions',
    sections: [{
      title: 'Run two inserts atomically',
      steps: ['Use a separate practice database, install pg, and set DATABASE_URL.', 'Create a table with: CREATE TABLE notes (id integer PRIMARY KEY, body text NOT NULL);', 'Run this once in that empty table. Running it again produces a duplicate-key error and rolls back.'],
      code: `import pg from 'pg'
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })
let client
try {
  client = await pool.connect()
  await client.query('BEGIN')
  await client.query('INSERT INTO notes (id, body) VALUES ($1, $2)', [1, 'First'])
  await client.query('INSERT INTO notes (id, body) VALUES ($1, $2)', [2, 'Second'])
  await client.query('COMMIT')
  console.log('Both notes saved')
} catch (error) {
  if (client) {
    try { await client.query('ROLLBACK') }
    catch (rollbackError) { console.error('Rollback failed:', rollbackError) }
  }
  console.error('Transaction failed:', error.message)
  process.exitCode = 1
} finally {
  if (client) client.release()
  await pool.end()
}`,
    }],
  },
  {
    id: 'database-migrations',
    title: 'Databases: schema migrations',
    content: 'Migrations record incremental schema changes so environments can be updated predictably. Plan compatibility between application versions and schema changes, test on a separate database, and back up and rehearse recovery before production changes.',
    docsUrl: 'https://www.postgresql.org/docs/current/ddl-alter.html',
    sections: [{ title: 'Practice', steps: ['Create a small versioned migration that adds an optional column in a practice database.', 'Apply it to a new database and to an existing test database; verify the result and record which migrations ran.', 'Plan how to roll forward or recover if a migration fails, especially for destructive changes.'] }],
  },
  {
    id: 'testing',
    title: 'Testing with Node',
    content: 'Automated tests check behavior and make refactoring safer. Node includes a test runner and assertions. Test successful cases and important failures, and isolate tests from production data or services.',
    docsUrl: 'https://nodejs.org/api/test.html',
    sections: [{
      title: 'Write and run a test',
      steps: ['Save this as math.test.mjs and run node --test.', 'Change the expected value to see a failing test, then restore it.'],
      code: `import { test } from 'node:test'
import assert from 'node:assert/strict'

const add = (a, b) => a + b
test('adds two numbers', () => {
  assert.equal(add(2, 3), 5)
})`,
    }],
  },
  {
    id: 'testing-async',
    title: 'Testing: async behavior and failures',
    content: 'The Node test runner waits for a returned promise or async test. Assert success and rejection paths, and isolate tests so they do not depend on execution order or real production services.',
    docsUrl: 'https://nodejs.org/api/test.html',
    sections: [{
      title: 'Test an async function',
      steps: ['Save this as async.test.mjs and run node --test async.test.mjs.', 'Add a test for another invalid input.'],
      code: `import { test } from 'node:test'
import assert from 'node:assert/strict'

async function double(value) {
  if (!Number.isFinite(value)) throw new TypeError('Expected a number')
  return value * 2
}
test('doubles a number', async () => {
  assert.equal(await double(4), 8)
})
test('rejects invalid input', async () => {
  await assert.rejects(double('4'), { name: 'TypeError' })
})`,
    }],
  },
  {
    id: 'testing-http',
    title: 'Testing: HTTP integration',
    content: 'Integration tests exercise multiple pieces together. Bind a test server to an ephemeral local port, make requests, assert status and response data, and close the server even when assertions fail. Use a separate test database for database-backed routes.',
    docsUrl: 'https://nodejs.org/api/test.html',
    sections: [{
      title: 'Test a local server',
      steps: ['Save this as server.test.mjs and run node --test server.test.mjs.', 'Add a missing-route case and assert its status.'],
      code: `import { test } from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { once } from 'node:events'

test('health endpoint responds', async () => {
  const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ status: 'ok' }))
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  try {
    const response = await fetch('http://127.0.0.1:' + server.address().port + '/health')
    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), { status: 'ok' })
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()))
  }
})`,
    }],
  },
  {
    id: 'security',
    title: 'API security basics',
    content: 'Treat all input as untrusted. Use maintained dependencies, HTTPS, parameterized SQL, request size limits, and least-privilege database credentials. Authentication identifies a user; authorization checks what that user may do. Never build your own password hashing or session scheme.',
    docsUrl: 'https://expressjs.com/en/advanced/best-practice-security.html',
    sections: [{ title: 'Practice', steps: ['Review the Express security checklist and apply it to a practice API.', 'Use established password hashing and authentication libraries, and never log secrets or passwords.', 'Limit repeated sensitive requests and configure allowed browser origins for your deployment.'] }],
  },
  {
    id: 'authentication-and-authorization',
    title: 'Security: authentication and authorization',
    content: 'Authentication verifies identity; authorization decides whether that identity can perform an action on a specific resource. Use established, maintained authentication and session libraries rather than implementing a custom scheme. Check access on every protected server route.',
    docsUrl: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html',
    sections: [{ title: 'Practice', steps: ['Design routes where each user can only read or modify their own tasks.', 'Use a maintained password-hashing library and secure session mechanism; never store or log plaintext passwords.', 'Test missing credentials, expired sessions, and access to another user’s records.', 'Protect sensitive endpoints against repeated attempts and follow the session library’s security guidance.'] }],
  },
  {
    id: 'security-input-and-limits',
    title: 'Security: input and resource limits',
    content: 'Validate input type, size, format, and allowed values at the server boundary. Limit request bodies, request rates, upload sizes, and execution time. Use parameterized queries, least-privilege credentials, and safe error messages.',
    docsUrl: 'https://expressjs.com/en/advanced/best-practice-security.html',
    sections: [{ title: 'Practice', steps: ['Set a suitable JSON body limit and reject malformed or oversized input.', 'Add rate limiting appropriate to your deployment and review whether a shared store is required across instances.', 'For uploads, restrict file size and type, store files outside executable paths, and validate content.', 'Test boundary values and verify errors do not reveal internal details.'] }],
  },
  {
    id: 'dependency-security',
    title: 'Security: dependencies and secrets',
    content: 'Third-party packages become part of your application’s supply chain. Review package maintenance and release notes, use lockfiles, update deliberately, and monitor advisories. Store secrets outside source control and rotate exposed credentials.',
    docsUrl: 'https://docs.npmjs.com/auditing-package-dependencies-for-security-vulnerabilities',
    sections: [{ title: 'Practice', steps: ['Run an audit in a practice project and review findings rather than applying breaking updates blindly.', 'Check whether a dependency is actually needed and whether it is maintained.', 'Verify real environment files, private keys, and credentials are excluded from version control.'] }],
  },
  {
    id: 'debugging-and-operations',
    title: 'Debugging and operations',
    content: 'Use meaningful logs, automated tests, and the Node inspector to diagnose problems. For production, configure a health endpoint, monitor failures and latency, keep dependencies updated, and close servers and database connections during shutdown.',
    docsUrl: 'https://nodejs.org/en/learn/getting-started/debugging',
    sections: [{ title: 'Practice', steps: ['Run node --inspect app.mjs and connect a debugger locally.', 'Add a health endpoint and log an error without including credentials or personal data.', 'Review the Hosting & Deployment learning path before exposing a service publicly.'] }],
  },
  {
    id: 'worker-threads',
    title: 'Advanced: worker threads',
    content: 'Worker threads execute JavaScript in parallel and can help with CPU-intensive work. They add startup and communication costs, so use a bounded worker pool for repeated tasks and measure before introducing them. Ordinary asynchronous I/O generally does not require workers.',
    docsUrl: 'https://nodejs.org/api/worker_threads.html',
    sections: [{
      title: 'Run a calculation in a worker',
      steps: ['Create the two files below in the same practice directory, then run node app.mjs.', 'Compare this with performing the same calculation on the main thread.'],
      code: `// worker.mjs
import { parentPort, workerData } from 'node:worker_threads'
let total = 0
for (let i = 0; i <= workerData.limit; i += 1) total += i
parentPort.postMessage(total)

// app.mjs
import { Worker } from 'node:worker_threads'
const worker = new Worker(new URL('./worker.mjs', import.meta.url), {
  workerData: { limit: 1000000 },
})
worker.on('message', value => console.log('Result:', value))
worker.on('error', error => {
  console.error('Worker failed:', error)
  process.exitCode = 1
})
worker.on('exit', code => {
  if (code !== 0) {
    console.error('Worker exited with code', code)
    process.exitCode = 1
  }
})`,
    }],
  },
  {
    id: 'child-processes',
    title: 'Advanced: child processes',
    content: 'Child processes run separate programs. execFile starts an executable without a shell by default, while spawn streams output and is useful for larger output or long-running processes. Validate inputs and avoid building shell commands from untrusted text.',
    docsUrl: 'https://nodejs.org/api/child_process.html',
    example: `import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)
try {
  const { stdout } = await execFileAsync(process.execPath, ['--version'])
  console.log('Child Node version:', stdout.trim())
} catch (error) {
  console.error('Child process failed:', error.message)
  process.exitCode = 1
}`,
    sections: [{ title: 'Practice', steps: ['Run the example and compare the result with node --version.', 'Explain why passing a fixed executable and an argument array is safer than constructing a shell command from user input.'] }],
  },
  {
    id: 'performance-and-memory',
    title: 'Advanced: performance and memory',
    content: 'Measure latency, throughput, memory, and event-loop delay before optimizing. Large synchronous loops, excessive JSON processing, and unbounded queues can delay requests or exhaust memory. Profiling identifies the actual bottleneck; optimize and remeasure one change at a time.',
    docsUrl: 'https://nodejs.org/en/learn/diagnostics/poor-performance',
    example: `import { performance } from 'node:perf_hooks'

const start = performance.now()
let total = 0
for (let i = 0; i < 100000; i += 1) total += i
console.log('Result:', total)
console.log('Elapsed milliseconds:', performance.now() - start)`,
    sections: [{ title: 'Practice', steps: ['Run the example several times and note that timings vary.', 'Use the Node inspector or a profiler on a representative workload.', 'Consider streams, bounded concurrency, caching, or worker threads only after identifying the bottleneck.'] }],
  },
  {
    id: 'caching',
    title: 'Advanced: caching and consistency',
    content: 'Caching avoids repeated work by reusing results, but cached data can become stale. Choose cache keys, size limits, expiry, invalidation, and behavior on cache failures. An in-memory cache is local to one process and disappears on restart.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching',
    sections: [{ title: 'Practice', steps: ['Identify data that can tolerate being stale and define a maximum acceptable age.', 'Compare an in-process cache with a shared cache when running multiple application instances.', 'Plan invalidation after updates and test cache misses, expiry, and failure.'] }],
  },
  {
    id: 'queues-and-background-jobs',
    title: 'Advanced: queues and background jobs',
    content: 'A job queue moves long-running work out of the request path and lets workers retry failures. Delivery may happen more than once, so handlers should be idempotent and jobs need bounded retries, timeouts, monitoring, and a failure-handling strategy.',
    docsUrl: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling',
    sections: [{ title: 'Practice', steps: ['Design an email or report-generation job using fictional data and a stable job ID.', 'Define how the worker acknowledges success and what happens after repeated failures.', 'Test duplicate delivery, retry after a crash, and shutdown while work is in progress.'] }],
  },
  {
    id: 'logging-and-observability',
    title: 'Operations: logs, metrics, and tracing',
    content: 'Logs record events, metrics summarize measurements over time, and traces follow work across services. Use structured logs and request identifiers, monitor errors and latency, and avoid logging passwords, tokens, or unnecessary personal data.',
    docsUrl: 'https://opentelemetry.io/docs/concepts/observability-primer/',
    example: `const event = {
  level: 'info',
  message: 'Task processed',
  taskId: 123,
  durationMs: 42,
}
console.log(JSON.stringify(event))`,
    sections: [{ title: 'Practice', steps: ['Choose a request ID and include it in related server logs without exposing secrets.', 'Track response latency, error rate, and database health.', 'Set an actionable alert for sustained failures and document how to investigate it.'] }],
  },
  {
    id: 'graceful-shutdown',
    title: 'Operations: graceful shutdown',
    content: 'On shutdown, stop accepting new requests, allow in-flight work to finish, and close database and queue connections. Handle shutdown errors and configure an orchestrator timeout appropriate to your workload.',
    docsUrl: 'https://nodejs.org/api/http.html#serverclosecallback',
    example: `import http from 'node:http'

const server = http.createServer((req, res) => res.end('OK'))
server.on('error', error => {
  console.error('Server error:', error)
  process.exitCode = 1
})
server.listen(3000, '127.0.0.1', () => console.log('Listening on port 3000'))

let closing = false
function shutdown() {
  if (closing) return
  closing = true
  console.log('Closing server')
  server.close(error => {
    if (error) {
      console.error('Shutdown failed:', error)
      process.exitCode = 1
    }
  })
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)`,
    sections: [{ title: 'Practice', steps: ['Run the server locally and stop it with Ctrl+C.', 'Add cleanup for any database pool or worker your application owns.', 'Test shutdown with an active request and configure a deployment-specific deadline.'] }],
  },
  {
    id: 'deployment-checklist',
    title: 'Operations: deployment checklist',
    content: 'A production deployment needs more than a listening server. Build and test from a lockfile, configure secrets securely, apply reviewed migrations, monitor the service, and verify backups and recovery. Use the Hosting & Deployment path for provider-specific steps.',
    docsUrl: 'https://nodejs.org/en/learn/getting-started/nodejs-the-difference-between-development-and-production',
    sections: [{ title: 'Practice', steps: ['Use a currently supported Node.js LTS version and run automated checks in CI.', 'Configure the service port, trusted origin, database, and secrets for a staging environment.', 'Test health checks, graceful shutdown, rollback, migration compatibility, and a database restore.', 'Deploy a small change, inspect logs and metrics, and document the release procedure.'] }],
  },
  {
    id: 'capstone',
    title: 'Capstone: task API',
    content: 'Bring the concepts together by building a task API with a persistent database. Start locally with sample data, then add tests and deployment configuration.',
    docsUrl: 'https://nodejs.org/en/learn',
    sections: [{ title: 'Build it step by step', steps: ['Create a Node project and add Express and PostgreSQL.', 'Design a tasks table and implement create, list, update, and delete routes with input validation and parameterized queries.', 'Add authentication and verify users can access only their own tasks using established libraries.', 'Test success, validation, authorization, and database failure cases against a separate test database.', 'Document setup and environment variables, then deploy a staging copy and check logs and backups.'] }],
  },
]
