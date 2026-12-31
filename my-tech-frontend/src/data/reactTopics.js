export const reactTopics = [
  {
    id: 'introduction',
    title: 'Introduction',
    content: 'React builds user interfaces from components. A component is a function that returns a description of what should appear on the screen. React updates the page when its data changes.',
    docsUrl: 'https://react.dev/learn',
    example: `export default function App() {
  return <h1>Hello, React!</h1>
}`,
  },
  {
    id: 'jsx',
    title: 'JSX',
    content: 'JSX lets you describe UI with HTML-like syntax inside JavaScript. Use curly braces for JavaScript expressions, className for CSS classes, and a single parent element or fragment for multiple elements.',
    docsUrl: 'https://react.dev/learn/writing-markup-with-jsx',
    example: `export default function App() {
  const name = 'Sam'

  return (
    <>
      <h1 className="title">Hello, {name}!</h1>
      <p>Welcome to React.</p>
    </>
  )
}`,
  },
  {
    id: 'components-and-props',
    title: 'Components and props',
    content: 'Components let you reuse UI. A parent passes data to a child through props. Treat props as read-only; the parent owns the values it passes down.',
    docsUrl: 'https://react.dev/learn/passing-props-to-a-component',
    example: `function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>
}

export default function App() {
  return <Greeting name="Sam" />
}`,
  },
  {
    id: 'children-and-composition',
    title: 'Children and composition',
    content: 'The children prop contains whatever a parent places between a component’s opening and closing tags. This makes reusable layouts and wrappers possible.',
    docsUrl: 'https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children',
    example: `function Card({ children }) {
  return <section className="card">{children}</section>
}

export default function App() {
  return (
    <Card>
      <h1>My profile</h1>
      <p>Learning React</p>
    </Card>
  )
}`,
  },
  {
    id: 'conditional-rendering',
    title: 'Conditional rendering',
    content: 'Use regular JavaScript conditions to choose which JSX to return. A ternary expression is useful when there are two alternatives.',
    docsUrl: 'https://react.dev/learn/conditional-rendering',
    example: `export default function App() {
  const isLoggedIn = true
  return <p>{isLoggedIn ? 'Welcome back!' : 'Please log in.'}</p>
}`,
  },
  {
    id: 'lists-and-keys',
    title: 'Lists and keys',
    content: 'Use map to render a collection. Give each item a stable key from its data so React can match items correctly when the list changes.',
    docsUrl: 'https://react.dev/learn/rendering-lists',
    example: `const lessons = [
  { id: 'jsx', title: 'JSX' },
  { id: 'state', title: 'State' },
]

export default function App() {
  return (
    <ul>
      {lessons.map(lesson => <li key={lesson.id}>{lesson.title}</li>)}
    </ul>
  )
}`,
  },
  {
    id: 'state-and-events',
    title: 'State and events',
    content: 'Event handlers respond to user actions. useState stores information between renders; its setter schedules an update. Use the previous-state form when the next value depends on the previous one.',
    docsUrl: 'https://react.dev/learn/state-a-components-memory',
    example: `import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <button onClick={() => setCount(previous => previous + 1)}>
      Count: {count}
    </button>
  )
}`,
  },
  {
    id: 'updating-objects-and-arrays',
    title: 'Updating objects and arrays',
    content: 'Treat objects and arrays in state as read-only. Create a new object or array when updating them so React receives a new value instead of a mutated existing one.',
    docsUrl: 'https://react.dev/learn/updating-arrays-in-state',
    example: `import { useState } from 'react'

export default function App() {
  const [items, setItems] = useState(['React'])

  function addTopic() {
    setItems(previous => [...previous, 'Node.js'])
  }

  return (
    <>
      <button onClick={addTopic}>Add topic</button>
      <p>{items.join(', ')}</p>
    </>
  )
}`,
  },
  {
    id: 'forms',
    title: 'Forms and controlled inputs',
    content: 'A controlled input gets its value from state and updates that state in onChange. Handle form submission with onSubmit, and prevent the default navigation when handling it in JavaScript.',
    docsUrl: 'https://react.dev/reference/react-dom/components/input#controlling-an-input-with-a-state-variable',
    example: `import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setGreeting('Hello, ' + name + '!')
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name: <input value={name} onChange={event => setName(event.target.value)} />
      </label>
      <button type="submit">Greet</button>
      <p>{greeting}</p>
    </form>
  )
}`,
  },
  {
    id: 'sharing-state',
    title: 'Sharing state',
    content: 'When components need to stay in sync, move their shared state to their closest common parent. Pass the value and any update handlers down through props.',
    docsUrl: 'https://react.dev/learn/sharing-state-between-components',
    example: `import { useState } from 'react'

function NameInput({ name, onNameChange }) {
  return <input aria-label="Name" value={name} onChange={event => onNameChange(event.target.value)} />
}

export default function App() {
  const [name, setName] = useState('')
  return (
    <>
      <NameInput name={name} onNameChange={setName} />
      <p>Hello, {name || 'friend'}!</p>
    </>
  )
}`,
  },
  {
    id: 'effects',
    title: 'Effects and cleanup',
    content: 'useEffect synchronizes a component with an external system, such as a timer or subscription. Return a cleanup function to undo the work when dependencies change or the component unmounts. Effects are not needed for values you can calculate during rendering.',
    docsUrl: 'https://react.dev/learn/synchronizing-with-effects',
    example: `import { useEffect, useState } from 'react'

export default function App() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setSeconds(previous => previous + 1), 1000)
    return () => clearInterval(timer)
  }, [])

  return <p>Seconds elapsed: {seconds}</p>
}`,
  },
  {
    id: 'fetching-data',
    title: 'Fetching data',
    content: 'A request can load data from an API. Track loading and error states, check the response status, and cancel an obsolete request during cleanup. Frameworks or data libraries often provide more complete data-fetching solutions.',
    docsUrl: 'https://react.dev/reference/react/useEffect#fetching-data-with-effects',
    example: `import { useEffect, useState } from 'react'

export default function App() {
  const [result, setResult] = useState({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos/1', {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('Request failed')
        const todo = await response.json()
        setResult({ status: 'success', todo })
      } catch (error) {
        if (error.name !== 'AbortError') setResult({ status: 'error' })
      }
    }

    load()
    return () => controller.abort()
  }, [])

  if (result.status === 'loading') return <p>Loading...</p>
  if (result.status === 'error') return <p>Could not load the todo.</p>
  return <p>{result.todo.title}</p>
}`,
  },
  {
    id: 'refs',
    title: 'Refs',
    content: 'useRef holds a value that survives renders without triggering a re-render when changed. Attach a ref to an element when you need an imperative action, such as focusing an input.',
    docsUrl: 'https://react.dev/learn/referencing-values-with-refs',
    example: `import { useRef } from 'react'

export default function App() {
  const inputRef = useRef(null)

  return (
    <>
      <input ref={inputRef} aria-label="Your name" />
      <button onClick={() => inputRef.current.focus()}>Focus input</button>
    </>
  )
}`,
  },
  {
    id: 'context',
    title: 'Context',
    content: 'Context lets a parent provide a value to components deeper in the tree without passing it through every intermediate component. Use it for shared information such as a theme.',
    docsUrl: 'https://react.dev/learn/passing-data-deeply-with-context',
    example: `import { createContext, useContext } from 'react'

const ThemeContext = createContext('light')

function Message() {
  const theme = useContext(ThemeContext)
  return <p>Current theme: {theme}</p>
}

export default function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Message />
    </ThemeContext.Provider>
  )
}`,
  },
  {
    id: 'reducers',
    title: 'Reducers',
    content: 'useReducer groups state update logic in a reducer function. Dispatch an action describing what happened, and return the next state without mutating the old state.',
    docsUrl: 'https://react.dev/learn/extracting-state-logic-into-a-reducer',
    example: `import { useReducer } from 'react'

function reducer(count, action) {
  if (action.type === 'increment') return count + 1
  if (action.type === 'reset') return 0
  return count
}

export default function App() {
  const [count, dispatch] = useReducer(reducer, 0)
  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>Add</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </>
  )
}`,
  },
  {
    id: 'custom-hooks',
    title: 'Custom hooks',
    content: 'Custom hooks extract reusable stateful logic into functions whose names start with use. Each component calling a custom hook gets its own state. Call hooks at the top level, not inside conditions or loops.',
    docsUrl: 'https://react.dev/learn/reusing-logic-with-custom-hooks',
    example: `import { useState } from 'react'

function useToggle(initialValue = false) {
  const [isOn, setIsOn] = useState(initialValue)
  const toggle = () => setIsOn(previous => !previous)
  return [isOn, toggle]
}

export default function App() {
  const [isOn, toggle] = useToggle()
  return <button onClick={toggle}>{isOn ? 'On' : 'Off'}</button>
}`,
  },
  {
    id: 'error-boundaries',
    title: 'Error boundaries',
    content: 'Error boundaries show fallback UI when a descendant throws while rendering. They do not catch errors in event handlers or most asynchronous code; handle those errors where they occur. React currently uses a class component to define an error boundary.',
    docsUrl: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary',
    example: `import { Component } from 'react'

class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('A component failed to render:', error)
  }

  render() {
    if (this.state.hasError) return <p>Something went wrong.</p>
    return this.props.children
  }
}

function Profile() {
  throw new Error('Example render error')
}

export default function App() {
  return <ErrorBoundary><Profile /></ErrorBoundary>
}`,
  },
  {
    id: 'suspense-and-lazy',
    title: 'Suspense and lazy loading',
    content: 'React.lazy loads a component when it is first rendered, while Suspense shows a fallback during the wait. This self-contained example simulates loading a module; in a real project, use lazy(() => import("./Component")) to load a separate file.',
    docsUrl: 'https://react.dev/reference/react/lazy',
    example: `import { lazy, Suspense } from 'react'

const Profile = lazy(() => Promise.resolve({
  default: function Profile() {
    return <p>Profile loaded!</p>
  },
}))

export default function App() {
  return (
    <Suspense fallback={<p>Loading profile...</p>}>
      <Profile />
    </Suspense>
  )
}`,
  },
  {
    id: 'memoization',
    title: 'Memoization',
    content: 'useMemo can cache the result of a calculation between renders until its dependencies change. It is a performance optimization, not a requirement for correctness; add it when measurement shows a calculation is expensive.',
    docsUrl: 'https://react.dev/reference/react/useMemo',
    example: `import { useMemo, useState } from 'react'

const lessons = ['Components', 'State', 'Effects']

export default function App() {
  const [query, setQuery] = useState('')
  const matching = useMemo(
    () => lessons.filter(item => item.toLowerCase().includes(query.toLowerCase())),
    [query],
  )

  return (
    <>
      <input aria-label="Filter lessons" value={query} onChange={event => setQuery(event.target.value)} />
      <ul>{matching.map(item => <li key={item}>{item}</li>)}</ul>
    </>
  )
}`,
  },
  {
    id: 'render-and-state-snapshots',
    title: 'Advanced: renders and state snapshots',
    content: 'Each render receives a snapshot of state. Event handlers created by that render capture its values, even after an update is requested. When several updates depend on the previous value, pass updater functions so React applies them in order.',
    docsUrl: 'https://react.dev/learn/state-as-a-snapshot',
    example: `import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  function addThree() {
    setCount(value => value + 1)
    setCount(value => value + 1)
    setCount(value => value + 1)
    console.log('Snapshot:', count)
  }
  return <button onClick={addThree}>Count: {count}</button>
}`,
    sections: [{ title: 'Challenge', steps: ['Replace the updater functions with setCount(count + 1). Explain why the result changes.', 'Explain why the log shows the value from the current render.'] }],
  },
  {
    id: 'state-identity-and-keys',
    title: 'Advanced: state identity and keys',
    content: 'React associates state with a component’s position, type, and key in the render tree. Changing a key gives React a new identity and resets that subtree. Stable keys are also important when list items move, are inserted, or are removed.',
    docsUrl: 'https://react.dev/learn/preserving-and-resetting-state',
    example: `import { useState } from 'react'

function Editor({ name }) {
  const [draft, setDraft] = useState('')
  return <label>{name}: <input value={draft} onChange={event => setDraft(event.target.value)} /></label>
}

export default function App() {
  const [name, setName] = useState('Ava')
  return (
    <>
      <button onClick={() => setName(name === 'Ava' ? 'Ben' : 'Ava')}>Switch person</button>
      <Editor key={name} name={name} />
    </>
  )
}`,
    sections: [{ title: 'Challenge', steps: ['Type a draft, switch people, and observe the reset.', 'Remove the key and explain why the draft now stays.'] }],
  },
  {
    id: 'derived-state',
    title: 'Advanced: derive instead of duplicate',
    content: 'Values that can be calculated from existing props or state normally belong in the render, not in another state variable synchronized by an Effect. This avoids inconsistent copies and unnecessary renders.',
    docsUrl: 'https://react.dev/learn/you-might-not-need-an-effect',
    example: `import { useState } from 'react'

const products = [
  { id: 1, name: 'Keyboard', price: 40 },
  { id: 2, name: 'Mouse', price: 20 },
]

export default function App() {
  const [query, setQuery] = useState('')
  const matches = products.filter(product => product.name.toLowerCase().includes(query.toLowerCase()))
  const total = matches.reduce((sum, product) => sum + product.price, 0)
  return (
    <>
      <input aria-label="Search products" value={query} onChange={event => setQuery(event.target.value)} />
      <p>{matches.length} matches, total: {total}</p>
    </>
  )
}`,
    sections: [{ title: 'Challenge', steps: ['Add a maximum-price input and derive the filtered list from both inputs.', 'Explain when measuring might justify useMemo for this calculation.'] }],
  },
  {
    id: 'effect-dependencies',
    title: 'Advanced: Effect dependencies',
    content: 'An Effect must list the reactive values it reads. React cleans up the previous Effect before running it again with changed dependencies. Do not remove a dependency to silence the linter; restructure the Effect or move unrelated work into an event handler.',
    docsUrl: 'https://react.dev/learn/removing-effect-dependencies',
    example: `import { useEffect, useState } from 'react'

export default function App() {
  const [seconds, setSeconds] = useState(1)
  const [ticks, setTicks] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setTicks(value => value + 1), seconds * 1000)
    return () => clearInterval(timer)
  }, [seconds])
  return (
    <>
      <button onClick={() => setSeconds(value => value === 1 ? 2 : 1)}>Interval: {seconds}s</button>
      <p>Ticks: {ticks}</p>
    </>
  )
}`,
    sections: [{ title: 'Challenge', steps: ['Change the interval and verify the previous timer is cleaned up.', 'Explain why the state updater does not require ticks as a dependency.'] }],
  },
  {
    id: 'strict-mode',
    title: 'Advanced: Strict Mode',
    content: 'Strict Mode performs extra development-only checks, including re-rendering components and checking Effects for missing cleanup. To observe the extra initial Effect cycle, enable Strict Mode at the root of your app. Production behavior differs; make setup and cleanup safe rather than suppressing the checks.',
    docsUrl: 'https://react.dev/reference/react/StrictMode',
    example: `import { StrictMode, useEffect } from 'react'

function Listener() {
  useEffect(() => {
    function handleResize() { console.log('Width:', window.innerWidth) }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])
  return <p>Resize the browser and inspect the console.</p>
}

export default function App() {
  return <StrictMode><Listener /></StrictMode>
}`,
    sections: [{ title: 'Challenge', steps: ['With root Strict Mode enabled, temporarily remove cleanup in a development build and observe the duplicate listeners, then restore it.', 'Identify other external resources that require cleanup.'] }],
  },
  {
    id: 'memo-and-usecallback',
    title: 'Advanced: memo and useCallback',
    content: 'memo can skip a child render when its props are unchanged. useCallback can preserve a function reference until its dependencies change, making it useful when passing callbacks to a measured slow memoized child. Neither should be required for correctness.',
    docsUrl: 'https://react.dev/reference/react/useCallback',
    example: `import { memo, useCallback, useState } from 'react'

const IncrementButton = memo(function IncrementButton({ onIncrement }) {
  console.log('Child rendered')
  return <button onClick={onIncrement}>Increment</button>
})

export default function App() {
  const [count, setCount] = useState(0)
  const [theme, setTheme] = useState('light')
  const increment = useCallback(() => setCount(value => value + 1), [])
  return (
    <div>
      <button onClick={() => setTheme(value => value === 'light' ? 'dark' : 'light')}>Theme: {theme}</button>
      <p>Count: {count}</p>
      <IncrementButton onIncrement={increment} />
    </div>
  )
}`,
    sections: [{ title: 'Challenge', steps: ['Compare child renders when toggling the theme with and without useCallback.', 'Use React DevTools Profiler to measure real rendering work before adding optimizations.'] }],
  },
  {
    id: 'transitions',
    title: 'Advanced: transitions',
    content: 'useTransition marks eligible updates as non-urgent, allowing urgent interactions to remain responsive while React prepares a new render. A transition is not a worker thread and does not make a long synchronous calculation in an event handler non-blocking.',
    docsUrl: 'https://react.dev/reference/react/useTransition',
    example: `import { useState, useTransition } from 'react'

const items = Array.from({ length: 1000 }, (_, index) => 'Item ' + index)

export default function App() {
  const [input, setInput] = useState('')
  const [query, setQuery] = useState('')
  const [isPending, startTransition] = useTransition()
  function handleChange(event) {
    const value = event.target.value
    setInput(value)
    startTransition(() => setQuery(value))
  }
  return (
    <>
      <input aria-label="Search" value={input} onChange={handleChange} />
      {isPending && <p role="status">Updating results...</p>}
      <ul>{items.filter(item => item.includes(query)).map(item => <li key={item}>{item}</li>)}</ul>
    </>
  )
}`,
    sections: [{ title: 'Challenge', steps: ['Keep the controlled input update urgent and compare how the list update behaves.', 'Use a profiler to find whether the actual bottleneck is rendering or expensive synchronous work.'] }],
  },
  {
    id: 'deferred-values',
    title: 'Advanced: deferred values',
    content: 'useDeferredValue lets a part of the UI temporarily render an older value while React prepares the new one. It does not impose a fixed delay or automatically reduce network requests. Memoizing a slow child can help it skip renders while the deferred value is unchanged.',
    docsUrl: 'https://react.dev/reference/react/useDeferredValue',
    example: `import { memo, useDeferredValue, useState } from 'react'

const Results = memo(function Results({ query }) {
  const items = Array.from({ length: 500 }, (_, index) => 'Item ' + index)
  return <ul>{items.filter(item => item.includes(query)).map(item => <li key={item}>{item}</li>)}</ul>
})

export default function App() {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  return (
    <>
      <input aria-label="Search" value={query} onChange={event => setQuery(event.target.value)} />
      {query !== deferredQuery && <p role="status">Updating...</p>}
      <Results query={deferredQuery} />
    </>
  )
}`,
    sections: [{ title: 'Challenge', steps: ['Compare this approach with useTransition. Which state update is under your control?', 'Explain why this is not a replacement for debouncing API requests.'] }],
  },
  {
    id: 'reducer-and-context',
    title: 'Advanced: reducer with context',
    content: 'Combine a reducer with context to share state and actions through a component tree without passing them through every level. Keep the reducer pure and use stable IDs for list items. Split contexts if measurement shows that unrelated consumers render too often.',
    docsUrl: 'https://react.dev/learn/scaling-up-with-reducer-and-context',
    example: `import { createContext, useContext, useReducer, useState } from 'react'

const TasksContext = createContext(null)
function reducer(tasks, action) {
  if (action.type === 'add') return [...tasks, action.task]
  if (action.type === 'remove') return tasks.filter(task => task.id !== action.id)
  throw new Error('Unknown action: ' + action.type)
}
function TaskList() {
  const { tasks, dispatch } = useContext(TasksContext)
  return <ul>{tasks.map(task => (
    <li key={task.id}>{task.title} <button onClick={() => dispatch({ type: 'remove', id: task.id })}>Remove</button></li>
  ))}</ul>
}
export default function App() {
  const [tasks, dispatch] = useReducer(reducer, [])
  const [title, setTitle] = useState('')
  function addTask(event) {
    event.preventDefault()
    if (!title.trim()) return
    dispatch({ type: 'add', task: { id: crypto.randomUUID(), title: title.trim() } })
    setTitle('')
  }
  return (
    <TasksContext.Provider value={{ tasks, dispatch }}>
      <form onSubmit={addTask}>
        <input aria-label="Task" value={title} onChange={event => setTitle(event.target.value)} />
        <button>Add</button>
      </form>
      <TaskList />
    </TasksContext.Provider>
  )
}`,
    sections: [{ title: 'Challenge', steps: ['Add a toggle action for a completed flag and a filter for completed tasks.', 'Keep the reducer free of random ID generation and other side effects.'] }],
  },
  {
    id: 'external-stores',
    title: 'Advanced: external stores',
    content: 'useSyncExternalStore connects React to mutable data maintained outside React. The subscription must return an unsubscribe function, and getSnapshot must return a stable value when the underlying data has not changed. Server-rendered apps also need an appropriate server snapshot.',
    docsUrl: 'https://react.dev/reference/react/useSyncExternalStore',
    example: `import { useSyncExternalStore } from 'react'

function subscribe(callback) {
  window.addEventListener('online', callback)
  window.addEventListener('offline', callback)
  return () => {
    window.removeEventListener('online', callback)
    window.removeEventListener('offline', callback)
  }
}
function getSnapshot() { return navigator.onLine }
function getServerSnapshot() { return true }

export default function App() {
  const online = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return <p>Browser reports: {online ? 'online' : 'offline'}</p>
}`,
    sections: [{ title: 'Challenge', steps: ['Toggle your browser’s offline mode and observe the result.', 'Explain why browser online status does not guarantee that a particular API is reachable.'] }],
  },
  {
    id: 'accessible-ids',
    title: 'Advanced: accessible IDs',
    content: 'useId generates an ID suitable for associating accessibility attributes with elements, including across server rendering and hydration. It is not a replacement for stable data IDs used as list keys.',
    docsUrl: 'https://react.dev/reference/react/useId',
    example: `import { useId } from 'react'

function PasswordField() {
  const hintId = useId()
  return (
    <label>
      Password
      <input type="password" aria-describedby={hintId} />
      <span id={hintId}>Use a unique password.</span>
    </label>
  )
}
export default function App() {
  return <><PasswordField /><PasswordField /></>
}`,
    sections: [{ title: 'Challenge', steps: ['Inspect both inputs and verify that each describes its own hint.', 'Practice keyboard navigation and use an accessible name for every interactive control.'] }],
  },
  {
    id: 'form-actions',
    title: 'Advanced: form actions',
    content: 'React 19 useActionState associates an action with state and exposes whether the action is pending. Validate input and handle expected failures in the action. Server-side validation remains necessary for real applications.',
    docsUrl: 'https://react.dev/reference/react/useActionState',
    example: `import { useActionState } from 'react'

async function saveName(previousState, formData) {
  const name = String(formData.get('name') || '').trim()
  if (!name) return { message: 'Enter a name.' }
  await new Promise(resolve => setTimeout(resolve, 500))
  return { message: 'Saved locally: ' + name }
}
export default function App() {
  const [state, action, pending] = useActionState(saveName, { message: '' })
  return (
    <form action={action}>
      <label>Name <input name="name" /></label>
      <button disabled={pending}>{pending ? 'Saving...' : 'Save'}</button>
      <p role="status">{state.message}</p>
    </form>
  )
}`,
    sections: [{ title: 'Challenge', steps: ['Add a maximum name length and return an accessible validation message.', 'Replace the simulated operation with a test API and handle network and server errors.'] }],
  },
  {
    id: 'profiling-and-testing',
    title: 'Advanced: profiling and testing',
    content: 'Measure before optimizing. React DevTools Profiler helps identify expensive commits, while user-focused tests verify observable behavior rather than implementation details. Test keyboard interaction, loading, errors, cleanup, and async state changes.',
    docsUrl: 'https://react.dev/reference/react/Profiler',
    sections: [{ title: 'Challenge', steps: ['Profile a slow interaction using React DevTools and identify the components involved.', 'Write a test that submits a form and checks the visible success or error state using your project’s test tools.', 'Change one optimization at a time and compare measurements in a production-like build.'] }],
  },
  {
    id: 'state-update-queue',
    title: 'State management: update queue and batching',
    content: 'React batches state updates, so the state variable in an event handler stays the snapshot from that render. A replacement such as setCount(5) and an updater such as setCount(value => value + 1) are processed in queue order. Updaters must be pure because React may call them more than once in development.',
    docsUrl: 'https://react.dev/learn/queueing-a-series-of-state-updates',
    example: `import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  function update() {
    setCount(count + 5)
    setCount(value => value + 1)
    setCount(value => value * 2)
  }
  return <button onClick={update}>Count: {count}</button>
}`,
    sections: [{ title: 'Practice', steps: ['Starting at zero, predict the result of one click before running the code.', 'Replace the second update with setCount(count + 1), then explain how that changes the queue.', 'Use updater functions when the next value depends on pending state.'] }],
  },
  {
    id: 'state-lazy-initialization',
    title: 'State management: initialization and reset',
    content: 'React uses the initial state only when a component is initialized. Pass an initializer function to useState to avoid recomputing an expensive initial value on every render. Initializers must be pure; changing the initial argument later does not reset existing state.',
    docsUrl: 'https://react.dev/reference/react/useState#avoiding-recreating-the-initial-state',
    example: `import { useState } from 'react'

function createInitialNumbers() {
  return Array.from({ length: 5 }, (_, index) => index + 1)
}
export default function App() {
  const [numbers, setNumbers] = useState(createInitialNumbers)
  return (
    <>
      <p>{numbers.join(', ')}</p>
      <button onClick={() => setNumbers(previous => [...previous, previous.length + 1])}>Add number</button>
      <button onClick={() => setNumbers(createInitialNumbers())}>Reset</button>
    </>
  )
}`,
    sections: [{ title: 'Practice', steps: ['Add numbers, then reset the list.', 'Compare passing createInitialNumbers with calling createInitialNumbers() inside useState.', 'Explain why reading changing external data inside an initializer can cause inconsistent rendering.'] }],
  },
  {
    id: 'state-nested-updates',
    title: 'State management: nested object updates',
    content: 'State objects should be treated as read-only. When updating a nested value, create new objects along the changed path while preserving unchanged values. A shallow spread at only the top level does not make nested objects independent.',
    docsUrl: 'https://react.dev/learn/updating-objects-in-state',
    example: `import { useState } from 'react'

export default function App() {
  const [profile, setProfile] = useState({
    name: 'Ava',
    address: { city: 'Chicago', country: 'USA' },
  })
  function changeCity(event) {
    const city = event.target.value
    setProfile(previous => ({
      ...previous,
      address: { ...previous.address, city },
    }))
  }
  return (
    <>
      <label>City <input value={profile.address.city} onChange={changeCity} /></label>
      <p>{profile.name}: {profile.address.city}, {profile.address.country}</p>
    </>
  )
}`,
    sections: [{ title: 'Practice', steps: ['Add a country input without losing the city or name.', 'Identify every object that must be copied when the city changes.', 'Consider flattening deeply nested state when updates become difficult.'] }],
  },
  {
    id: 'state-array-operations',
    title: 'State management: array updates',
    content: 'Use non-mutating operations to add, update, and remove items in state. Map replaces the changed item; filter removes items; spread creates a new array. Use stable IDs as keys so item state follows the correct item when the order changes.',
    docsUrl: 'https://react.dev/learn/updating-arrays-in-state',
    example: `import { useState } from 'react'

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Practice state', done: false },
    { id: 2, title: 'Build a form', done: false },
  ])
  function toggle(id) {
    setTasks(previous => previous.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ))
  }
  function remove(id) {
    setTasks(previous => previous.filter(task => task.id !== id))
  }
  return <ul>{tasks.map(task => (
    <li key={task.id}>
      <label><input type="checkbox" checked={task.done} onChange={() => toggle(task.id)} /> {task.title}</label>
      <button onClick={() => remove(task.id)}>Remove</button>
    </li>
  ))}</ul>
}`,
    sections: [{ title: 'Practice', steps: ['Add a form that creates tasks with unique stable IDs.', 'Add a button to reverse the list without mutating the existing array.', 'Verify toggling and deleting still affect the correct task after reordering.'] }],
  },
  {
    id: 'state-structure',
    title: 'State management: choosing a structure',
    content: 'Keep state minimal and avoid contradictions. Group values that change together, derive values that can be calculated, and store an item ID rather than duplicating a selected object. Normalize deeply nested or frequently updated data when that simplifies updates.',
    docsUrl: 'https://react.dev/learn/choosing-the-state-structure',
    example: `import { useState } from 'react'

const products = [
  { id: 1, name: 'Keyboard', price: 40 },
  { id: 2, name: 'Mouse', price: 20 },
]
export default function App() {
  const [selectedId, setSelectedId] = useState(1)
  const selected = products.find(product => product.id === selectedId)
  return (
    <>
      {products.map(product => (
        <button key={product.id} onClick={() => setSelectedId(product.id)}>{product.name}</button>
      ))}
      <p>Selected: {selected ? selected.name + ' - $' + selected.price : 'None'}</p>
    </>
  )
}`,
    sections: [{ title: 'Practice', steps: ['Add a quantity state and derive the total price rather than storing it separately.', 'Consider what should happen when the selected product is removed.', 'List which values are source state and which are derived.'] }],
  },
  {
    id: 'state-ownership',
    title: 'State management: local, shared, and global',
    content: 'Keep state close to where it is used. Lift it to the nearest common parent when siblings must coordinate; use context when passing shared values through many layers becomes awkward. Context distributes values but does not itself define update rules or persist data.',
    docsUrl: 'https://react.dev/learn/sharing-state-between-components',
    example: `import { useState } from 'react'

function Counter({ label, count, onIncrement }) {
  return <button onClick={onIncrement}>{label}: {count}</button>
}
export default function App() {
  const [count, setCount] = useState(0)
  function increment() { setCount(previous => previous + 1) }
  return (
    <>
      <Counter label="First" count={count} onIncrement={increment} />
      <Counter label="Second" count={count} onIncrement={increment} />
    </>
  )
}`,
    sections: [{ title: 'Practice', steps: ['Click either counter and explain why both display the same value.', 'Give each counter independent state, then compare the behavior.', 'For larger applications, evaluate reducer/context or a maintained store library such as Redux Toolkit when shared-state needs justify it.'] }],
  },
  {
    id: 'state-reducer-workflow',
    title: 'State management: reducers and actions',
    content: 'A reducer centralizes transitions: it receives the current state and an action, then returns the next state without mutation or side effects. Dispatch descriptive events; perform network calls and generate IDs outside the reducer. Reducers are useful when several actions update related state.',
    docsUrl: 'https://react.dev/learn/extracting-state-logic-into-a-reducer',
    example: `import { useReducer } from 'react'

function reducer(state, action) {
  switch (action.type) {
    case 'incremented':
      return { ...state, count: state.count + 1 }
    case 'decremented':
      return { ...state, count: Math.max(0, state.count - 1) }
    case 'reset':
      return { ...state, count: 0 }
    default:
      throw new Error('Unknown action: ' + action.type)
  }
}
export default function App() {
  const [state, dispatch] = useReducer(reducer, { count: 0 })
  return (
    <>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'incremented' })}>Add</button>
      <button onClick={() => dispatch({ type: 'decremented' })}>Remove</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </>
  )
}`,
    sections: [{ title: 'Practice', steps: ['Add an action that increases the count by an amount supplied in the action.', 'Test the reducer with several actions, including decrementing zero.', 'Explain why generating random values or making network requests inside the reducer is unsafe.'] }],
  },
  {
    id: 'state-async-workflow',
    title: 'State management: async loading and races',
    content: 'Represent loading, success, and error explicitly so the UI cannot accidentally show contradictory states. When a selection changes, clean up the previous asynchronous operation or ignore its result so an older response cannot overwrite a newer one.',
    docsUrl: 'https://react.dev/reference/react/useEffect#fetching-data-with-effects',
    example: `import { useEffect, useState } from 'react'

export default function App() {
  const [id, setId] = useState(1)
  const [result, setResult] = useState({ status: 'loading' })
  useEffect(() => {
    let active = true
    const timer = setTimeout(() => {
      if (active) setResult({ status: 'success', name: 'Profile ' + id })
    }, id === 1 ? 800 : 200)
    return () => { active = false; clearTimeout(timer) }
  }, [id])
  function select(nextId) {
    if (nextId === id) return
    setResult({ status: 'loading' })
    setId(nextId)
  }
  return (
    <>
      <button onClick={() => select(1)}>Profile 1</button>
      <button onClick={() => select(2)}>Profile 2</button>
      <p role="status">{result.status === 'loading' ? 'Loading...' : result.name}</p>
    </>
  )
}`,
    sections: [{ title: 'Practice', steps: ['Select profile 1 and quickly switch to profile 2; verify an older result cannot replace the newer selection.', 'Replace the simulated timer with fetch, use AbortController for cleanup, and add an error state.', 'For larger apps, consider a data-fetching library that manages caching, retries, and stale data.'] }],
  },
  {
    id: 'state-persistence',
    title: 'State management: browser persistence',
    content: 'React state disappears when a component is removed or the page reloads. Persist non-sensitive preferences explicitly when needed. Browser storage can fail or contain invalid data, is accessible to scripts, and is not suitable for secrets.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage',
    example: `import { useState } from 'react'

const storageKey = 'react-learning-preference'
export default function App() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  function save() {
    try {
      localStorage.setItem(storageKey, name)
      setMessage('Saved on this browser.')
    } catch (error) {
      console.error('Could not save preference:', error)
      setMessage('Could not save the preference.')
    }
  }
  function load() {
    try {
      const saved = localStorage.getItem(storageKey)
      if (saved === null) {
        setMessage('No saved preference found.')
        return
      }
      setName(saved)
      setMessage('Loaded from this browser.')
    } catch (error) {
      console.error('Could not load preference:', error)
      setMessage('Could not load the preference.')
    }
  }
  return (
    <>
      <label>Display name <input value={name} onChange={event => setName(event.target.value)} /></label>
      <button onClick={save}>Save</button>
      <button onClick={load}>Load</button>
      <p role="status">{message}</p>
    </>
  )
}`,
    sections: [{ title: 'Practice', steps: ['Save a fictional display name, refresh, then click Load.', 'Add a button that removes only this example’s storage key and reports errors.', 'Do not store passwords or sensitive data in this example.'] }],
  },
  {
    id: 'state-undo-history',
    title: 'State management: undo history',
    content: 'Undo can be modeled as a history of immutable snapshots and a current position. Recording a new change after undo should discard the old future history. Bound history size in real applications to control memory usage.',
    docsUrl: 'https://react.dev/learn/updating-objects-in-state',
    example: `import { useState } from 'react'

export default function App() {
  const [history, setHistory] = useState({ values: [''], index: 0 })
  function change(event) {
    const value = event.target.value
    setHistory(previous => ({
      values: [...previous.values.slice(0, previous.index + 1), value],
      index: previous.index + 1,
    }))
  }
  function move(delta) {
    setHistory(previous => ({ ...previous, index: previous.index + delta }))
  }
  return (
    <>
      <label>Text <input value={history.values[history.index]} onChange={change} /></label>
      <button disabled={history.index === 0} onClick={() => move(-1)}>Undo</button>
      <button disabled={history.index === history.values.length - 1} onClick={() => move(1)}>Redo</button>
    </>
  )
}`,
    sections: [{ title: 'Practice', steps: ['Type a few characters, undo, then type again and verify the previous redo history is discarded.', 'Limit the history to a fixed number of snapshots.', 'Consider grouping rapid edits rather than keeping one snapshot per keystroke.'] }],
  },
  {
    id: 'advanced-capstone',
    title: 'Advanced project: task dashboard',
    content: 'Build a task dashboard that combines composition, reducers, async data, accessibility, and measured performance. Use a test API or local fixtures before connecting real user data.',
    docsUrl: 'https://react.dev/learn',
    sections: [{ title: 'Project checklist', steps: ['Create task list, filter, form, and detail components with stable keys and accessible labels.', 'Use a reducer for task actions and derive filtered results instead of duplicating state.', 'Load and save data with loading, error, and retry states; handle obsolete requests safely.', 'Add keyboard-friendly interactions and test success and failure flows.', 'Profile a large task list and apply memoization or a transition only where measurements justify it.'] }],
  },
]
