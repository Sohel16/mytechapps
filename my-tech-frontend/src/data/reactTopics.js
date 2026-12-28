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
]
