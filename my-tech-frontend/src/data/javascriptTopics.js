export const javascriptTopics = [
  {
    id: 'introduction',
    title: 'Introduction',
    content: 'JavaScript adds behavior to websites and also runs outside the browser in environments such as Node.js. The console is a useful place to experiment with expressions.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction',
    example: `console.log('Hello, JavaScript!')`,
  },
  {
    id: 'variables-and-types',
    title: 'Variables and types',
    content: 'Use const for a binding that will not be reassigned and let when it will. JavaScript has primitive values such as strings, numbers, booleans, null, and undefined, as well as objects. A const object can still have its properties changed.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types',
    example: `const name = 'Sam'
let score = 10
score = score + 5
console.log(name, score, typeof score) // Sam 15 number`,
  },
  {
    id: 'operators-and-comparisons',
    title: 'Operators and comparisons',
    content: 'Arithmetic operators calculate values; comparison operators produce booleans. Prefer strict equality (===) when you do not want implicit type conversion. Logical operators combine or select values.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators',
    example: `const age = 20
console.log(age + 1)                    // 21
console.log(5 === '5')                  // false
console.log(age >= 18 && age < 65)      // true`,
  },
  {
    id: 'strings',
    title: 'Strings',
    content: 'Strings represent text. Their methods return new strings rather than changing the original. Template literals can insert expressions using dollar sign and braces.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String',
    example: "const name = '  Sam  '\nconst cleanName = name.trim()\nconsole.log(`Hello, ${cleanName.toUpperCase()}!`) // Hello, SAM!",
  },
  {
    id: 'conditionals',
    title: 'Conditionals',
    content: 'Use if and else to choose a path based on a condition. Values such as false, 0, an empty string, null, and undefined are falsy; most other values are truthy.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling',
    example: `const score = 85
if (score >= 70) {
  console.log('Passed')
} else {
  console.log('Keep practicing')
}`,
  },
  {
    id: 'loops',
    title: 'Loops',
    content: 'Loops repeat work. A for...of loop visits the values of an iterable such as an array, while a traditional for loop gives you control over an index.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration',
    example: `const topics = ['arrays', 'objects', 'functions']
for (const topic of topics) {
  console.log(topic)
}`,
  },
  {
    id: 'functions',
    title: 'Functions',
    content: 'Functions group reusable logic, accept arguments, and can return results. Arrow functions are a concise alternative, but do not have their own this binding.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions',
    example: `function add(a, b) {
  return a + b
}
const double = value => value * 2
console.log(double(add(2, 3))) // 10`,
  },
  {
    id: 'scope-and-closures',
    title: 'Scope and closures',
    content: 'Scope determines where a variable is accessible. A closure lets a function remember variables from its enclosing scope, even after the outer function has returned.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures',
    example: `function makeCounter() {
  let count = 0
  return () => {
    count += 1
    return count
  }
}
const next = makeCounter()
console.log(next(), next()) // 1 2`,
  },
  {
    id: 'arrays',
    title: 'Arrays: basics',
    content: 'Arrays hold ordered values and use zero-based indexes. Read length to find the number of items. push adds to the end and changes the original array; pop removes and returns the last item.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
    example: `const fruits = ['apple', 'banana']
fruits.push('orange')
console.log(fruits[0], fruits.length) // apple 3
const last = fruits.pop()
console.log(last, fruits) // orange ['apple', 'banana']`,
  },
  {
    id: 'arrays-slice-splice',
    title: 'Arrays: slice and splice',
    content: 'slice returns a shallow copy of part of an array without changing the original. splice changes the original array by removing, replacing, or inserting elements.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice',
    example: `const colors = ['red', 'green', 'blue']
const firstTwo = colors.slice(0, 2)
colors.splice(1, 1, 'yellow')
console.log(firstTwo) // ['red', 'green']
console.log(colors)   // ['red', 'yellow', 'blue']`,
  },
  {
    id: 'arrays-map',
    title: 'Arrays: map',
    content: 'map calls a function for each element and returns a new array of the results. It does not change the original array by itself.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map',
    example: `const prices = [10, 20, 30]
const doubled = prices.map(price => price * 2)
console.log(doubled) // [20, 40, 60]
console.log(prices)  // [10, 20, 30]`,
  },
  {
    id: 'arrays-filter',
    title: 'Arrays: filter',
    content: 'filter returns a new array containing the elements for which the callback returns a truthy value. The original array remains unchanged.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter',
    example: `const scores = [45, 80, 95]
const passing = scores.filter(score => score >= 70)
console.log(passing) // [80, 95]`,
  },
  {
    id: 'arrays-find-and-check',
    title: 'Arrays: find, some, every',
    content: 'find returns the first matching element, or undefined if none matches. some checks whether at least one element matches; every checks whether all elements match.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find',
    example: `const scores = [45, 80, 95]
console.log(scores.find(score => score >= 70))  // 80
console.log(scores.some(score => score < 50))   // true
console.log(scores.every(score => score >= 70)) // false`,
  },
  {
    id: 'arrays-reduce',
    title: 'Arrays: reduce',
    content: 'reduce combines array elements into one result. Provide an initial accumulator value so the behavior is clear, including for an empty array.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce',
    example: `const prices = [10, 20, 30]
const total = prices.reduce((sum, price) => sum + price, 0)
console.log(total) // 60`,
  },
  {
    id: 'arrays-sort',
    title: 'Arrays: sorting',
    content: 'sort changes the original array. Copy it first if you need to keep the original, and provide a comparison function for numeric sorting.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort',
    example: `const numbers = [10, 2, 30]
const sorted = [...numbers].sort((a, b) => a - b)
console.log(sorted)  // [2, 10, 30]
console.log(numbers) // [10, 2, 30]`,
  },
  {
    id: 'objects',
    title: 'Objects: basics',
    content: 'Objects group named properties and values. Read or update a property using dot notation, or use brackets when the property name is stored in a variable.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects',
    example: `const user = { name: 'Sam', age: 25 }
const field = 'name'
user.age = 26
console.log(user.name, user[field], user.age) // Sam Sam 26`,
  },
  {
    id: 'objects-methods',
    title: 'Objects: methods and this',
    content: 'An object property can hold a function, called a method. In a regular method call, this refers to the object used for that call. Arrow functions do not create their own this.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this',
    example: `const user = {
  name: 'Sam',
  greet() {
    return 'Hello, ' + this.name
  },
}
console.log(user.greet()) // Hello, Sam`,
  },
  {
    id: 'objects-keys-values-entries',
    title: 'Objects: keys and values',
    content: 'Object.keys, Object.values, and Object.entries return arrays of an object’s own enumerable string-keyed properties, their values, or key-value pairs.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries',
    example: `const user = { name: 'Sam', age: 25 }
console.log(Object.keys(user))    // ['name', 'age']
console.log(Object.values(user))  // ['Sam', 25]
console.log(Object.entries(user)) // [['name', 'Sam'], ['age', 25]]`,
  },
  {
    id: 'destructuring-and-spread',
    title: 'Destructuring and spread',
    content: 'Destructuring extracts values from arrays or objects. Spread syntax can copy or combine arrays and objects, but the copy is shallow: nested objects remain shared.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring',
    example: `const user = { name: 'Sam', age: 25 }
const { name } = user
const updated = { ...user, age: 26 }
const topics = ['arrays', 'objects']
const moreTopics = [...topics, 'functions']
console.log(name, updated.age, moreTopics.length) // Sam 26 3`,
  },
  {
    id: 'references-and-copying',
    title: 'Objects: references and copies',
    content: 'Assigning an object to another variable shares the same object. Spread creates a new top-level object, but nested objects are still shared. Create new nested objects when you need independent nested changes.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Glossary/Shallow_copy',
    example: `const original = { name: 'Sam', address: { city: 'Austin' } }
const copy = { ...original, address: { ...original.address } }
copy.address.city = 'Dallas'
console.log(original.address.city) // Austin
console.log(copy.address.city)     // Dallas`,
  },
  {
    id: 'optional-chaining',
    title: 'Optional chaining and defaults',
    content: 'Optional chaining (?.) safely returns undefined when a value in the chain is null or undefined. The nullish coalescing operator (??) supplies a default only for null or undefined, not for values such as 0 or an empty string.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining',
    example: `const user = { name: 'Sam', points: 0 }
console.log(user.address?.city ?? 'Unknown') // Unknown
console.log(user.points ?? 10)               // 0`,
  },
  {
    id: 'callbacks',
    title: 'Callbacks',
    content: 'A callback is a function passed to another function to be called later or during its work. Array methods such as forEach use callbacks to process elements.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Glossary/Callback_function',
    example: `function greet(name, format) {
  return format(name)
}
const message = greet('Sam', name => 'Hello, ' + name)
console.log(message) // Hello, Sam`,
  },
  {
    id: 'promises',
    title: 'Promises',
    content: 'A Promise represents the eventual completion or failure of an asynchronous operation. Use then for a result and catch for errors, or use async and await.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises',
    example: `const request = Promise.resolve('Data loaded')
request
  .then(result => console.log(result))
  .catch(error => console.error(error))`,
  },
  {
    id: 'async-await',
    title: 'Async and await',
    content: 'An async function returns a Promise. await pauses that function until a Promise settles. Use try and catch to handle rejection inside the function.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function',
    example: `async function loadMessage() {
  try {
    const message = await Promise.resolve('Data loaded')
    console.log(message)
  } catch (error) {
    console.error('Could not load:', error)
  }
}
loadMessage()`,
  },
  {
    id: 'error-handling',
    title: 'Errors and exceptions',
    content: 'throw signals an error, and try...catch handles exceptions. Use finally for cleanup that should run whether the operation succeeds or fails.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch',
    example: `function divide(a, b) {
  if (b === 0) throw new Error('Cannot divide by zero')
  return a / b
}
try {
  console.log(divide(10, 0))
} catch (error) {
  console.error(error.message) // Cannot divide by zero
}`,
  },
  {
    id: 'json',
    title: 'JSON',
    content: 'JSON is a text format for exchanging structured data. JSON.stringify converts supported JavaScript values to JSON text; JSON.parse reads valid JSON text back into a value.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON',
    example: `const user = { name: 'Sam', active: true }
const text = JSON.stringify(user)
const parsed = JSON.parse(text)
console.log(text)        // {"name":"Sam","active":true}
console.log(parsed.name) // Sam`,
  },
  {
    id: 'dom-and-events',
    title: 'DOM and events',
    content: 'In a browser, the DOM represents the page as nodes. You can create elements and listen for events. When using React, prefer its declarative rendering and event handlers for elements React manages.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction',
    example: `const button = document.createElement('button')
button.textContent = 'Click me'
button.addEventListener('click', () => {
  console.log('Button clicked')
})
document.body.append(button)`,
  },
  {
    id: 'event-loop',
    title: 'Advanced: the event loop',
    content: 'JavaScript runs synchronous code on the call stack. After the current task completes, queued microtasks such as promise handlers run before the next task, such as a timer callback. A timer delay is a minimum wait, not a precise execution time.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop',
    example: `console.log('1: synchronous')
setTimeout(() => console.log('4: timer'), 0)
Promise.resolve().then(() => console.log('3: microtask'))
console.log('2: synchronous')`,
    sections: [{ title: 'Challenge', steps: ['Predict the output before running the example.', 'Add another promise handler inside the first one and predict when it runs.'] }],
  },
  {
    id: 'closures-and-private-state',
    title: 'Advanced: closures and private state',
    content: 'A closure retains access to its lexical environment. Each call to a factory creates a separate environment, which can keep private state. Closures retain the values they need, so long-lived listeners or timers may also keep objects in memory.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures',
    example: `function createCounter(initial = 0) {
  let value = initial
  return {
    increment() { value += 1; return value },
    getValue() { return value },
  }
}
const first = createCounter()
const second = createCounter(10)
console.log(first.increment(), second.increment()) // 1 11
console.log(first.getValue()) // 1`,
    sections: [{ title: 'Challenge', steps: ['Add a reset method without exposing value directly.', 'Create two counters and verify they remain independent.'] }],
  },
  {
    id: 'this-and-binding',
    title: 'Advanced: this and binding',
    content: 'For ordinary functions, this depends on how the function is called. bind creates a function with a fixed receiver; call and apply invoke a function with a chosen receiver. Arrow functions capture this from their enclosing scope instead.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this',
    example: `const account = {
  owner: 'Ava',
  describe(prefix) { return prefix + ': ' + this.owner },
}
const bound = account.describe.bind(account)
console.log(bound('Owner')) // Owner: Ava
console.log(account.describe.call({ owner: 'Ben' }, 'Owner')) // Owner: Ben`,
    sections: [{ title: 'Challenge', steps: ['Pass account.describe to another function and compare it with passing bound.', 'Explain why binding an arrow function does not change its captured this.'] }],
  },
  {
    id: 'prototypes-and-classes',
    title: 'Advanced: prototypes and classes',
    content: 'Objects can inherit properties through a prototype chain. JavaScript classes provide syntax for constructing objects and defining methods on a prototype; they do not copy methods into each instance. Prefer composition when inheritance does not model a real relationship.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain',
    example: `class Animal {
  constructor(name) { this.name = name }
  speak() { return this.name + ' makes a sound' }
}
class Dog extends Animal {
  speak() { return this.name + ' barks' }
}
const dog = new Dog('Milo')
console.log(dog.speak()) // Milo barks
console.log(dog instanceof Animal) // true`,
    sections: [{ title: 'Challenge', steps: ['Add a second Dog and compare their speak method references.', 'Inspect Object.getPrototypeOf(dog) and identify where speak is defined.'] }],
  },
  {
    id: 'coercion-and-equality',
    title: 'Advanced: coercion and equality',
    content: 'JavaScript sometimes converts values automatically. Strict equality avoids the type coercion performed by loose equality, but NaN and signed zero have special behavior. Object.is distinguishes positive and negative zero and treats NaN as equal to itself.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness',
    example: `console.log(0 == '0')           // true
console.log(0 === '0')          // false
console.log(NaN === NaN)        // false
console.log(Object.is(NaN, NaN)) // true
console.log(Object.is(0, -0))    // false`,
    sections: [{ title: 'Challenge', steps: ['Compare Number(""), Number("12"), and Number("hello").', 'Validate converted values explicitly rather than relying on surprising coercion.'] }],
  },
  {
    id: 'maps-and-sets',
    title: 'Advanced: Map and Set',
    content: 'Map stores key-value pairs with keys of any type. Set stores unique values. Both preserve insertion order during iteration; object keys in a Map or values in a Set are compared by identity, not by their contents.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections',
    example: `const words = ['red', 'blue', 'red']
const counts = new Map()
for (const word of words) {
  counts.set(word, (counts.get(word) ?? 0) + 1)
}
console.log([...counts]) // [['red', 2], ['blue', 1]]
console.log([...new Set(words)]) // ['red', 'blue']`,
    sections: [{ title: 'Challenge', steps: ['Count the frequency of each word in a sentence, ignoring case.', 'Test what happens when two separate objects with identical properties are used as keys.'] }],
  },
  {
    id: 'iterators-and-generators',
    title: 'Advanced: iterators and generators',
    content: 'An iterable supplies an iterator for for...of. Generator functions create iterators whose execution can pause at yield and resume on demand. This is useful for sequences that should be produced lazily.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators',
    example: `function* range(start, end) {
  for (let value = start; value < end; value += 1) {
    yield value
  }
}
for (const value of range(2, 5)) {
  console.log(value) // 2, then 3, then 4
}`,
    sections: [{ title: 'Challenge', steps: ['Write a generator that yields the first n Fibonacci numbers.', 'Call next() manually and inspect the value and done properties.'] }],
  },
  {
    id: 'promise-combinators',
    title: 'Advanced: promise concurrency',
    content: 'Promise.all waits for all inputs and rejects when one rejects; it does not cancel the other operations. Promise.allSettled reports each outcome. Promise.race settles with the first settled input, while Promise.any resolves with the first successful result.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise',
    example: `const requests = [
  Promise.resolve('first result'),
  Promise.reject(new Error('second failed')),
]
Promise.allSettled(requests).then(results => {
  for (const result of results) {
    if (result.status === 'fulfilled') console.log(result.value)
    else console.error(result.reason.message)
  }
})`,
    sections: [{ title: 'Challenge', steps: ['Try Promise.all with the same inputs and handle its rejection.', 'Explain why limiting concurrency may be necessary when processing thousands of requests.'] }],
  },
  {
    id: 'abort-controller',
    title: 'Advanced: cancel async requests',
    content: 'AbortController lets compatible APIs such as fetch stop work that is no longer needed. Cancellation rejects fetch with an AbortError; other network and HTTP errors still need handling. Aborting a client request does not guarantee that server-side work was undone.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController',
    example: `const controller = new AbortController()
const timer = setTimeout(() => controller.abort(), 3000)

fetch('https://jsonplaceholder.typicode.com/todos/1', { signal: controller.signal })
  .then(response => {
    if (!response.ok) throw new Error('HTTP ' + response.status)
    return response.json()
  })
  .then(data => console.log(data))
  .catch(error => {
    if (error.name === 'AbortError') console.log('Request cancelled')
    else console.error('Request failed:', error)
  })
  .finally(() => clearTimeout(timer))`,
    sections: [{ title: 'Challenge', steps: ['Call controller.abort() immediately and observe the cancellation.', 'Describe how cancellation helps prevent stale search results from replacing newer results.'] }],
  },
  {
    id: 'debounce',
    title: 'Advanced: debounce',
    content: 'Debouncing waits until calls stop for a chosen interval before running the latest call. It can reduce repeated work such as search requests, but does not cancel a request already in flight. Preserve the latest arguments and clean up timers when appropriate.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Glossary/Debounce',
    example: `function debounce(callback, wait) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => callback(...args), wait)
  }
}
const search = debounce(query => console.log('Searching:', query), 300)
search('r')
search('react') // Only this call runs after the wait`,
    sections: [{ title: 'Challenge', steps: ['Add a cancel method that clears the pending timer.', 'Compare debouncing with throttling and explain when each is useful.'] }],
  },
  {
    id: 'event-delegation',
    title: 'Advanced: event delegation',
    content: 'Many DOM events bubble from the target through ancestors. Delegation attaches one listener to a parent and checks which child initiated the event. Use closest and verify that the match belongs to the intended parent.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling',
    example: `const list = document.createElement('ul')
for (const label of ['One', 'Two']) {
  const item = document.createElement('li')
  const button = document.createElement('button')
  button.textContent = label
  item.append(button)
  list.append(item)
}
list.addEventListener('click', event => {
  const button = event.target.closest('button')
  if (button && list.contains(button)) console.log(button.textContent)
})
document.body.append(list)`,
    sections: [{ title: 'Challenge', steps: ['Add a new button after the listener is registered and verify that delegation still works.', 'Remove the list after experimenting to clean up the page.'] }],
  },
  {
    id: 'regular-expressions',
    title: 'Advanced: regular expressions',
    content: 'Regular expressions match text patterns. Anchors restrict where a match begins and ends; character classes define allowed characters. Keep patterns understandable, test edge cases, and avoid using complex expressions as the only validation for critical input.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions',
    example: `const codePattern = /^[A-Z]{2}-[0-9]{3}$/
console.log(codePattern.test('AB-123')) // true
console.log(codePattern.test('ab-123')) // false
console.log(codePattern.test('AB-1234')) // false`,
    sections: [{ title: 'Challenge', steps: ['Modify the pattern to allow three or four digits, then test valid and invalid examples.', 'Avoid global or sticky flags with repeated test calls unless you understand how lastIndex changes.'] }],
  },
  {
    id: 'modules',
    title: 'Advanced: ES modules',
    content: 'ES modules expose explicit imports and exports. Each module has its own scope, and imports are live bindings. Browsers load module scripts with type="module"; Node supports ES modules through .mjs or package configuration.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules',
    sections: [{
      title: 'Create a module',
      steps: ['Create the files below and run node app.mjs, or load an equivalent module through a local browser server.', 'Add another exported function and import it in app.mjs.'],
      code: `// math.mjs
export function square(value) { return value * value }

// app.mjs
import { square } from './math.mjs'
console.log(square(4)) // 16`,
    }],
  },
  {
    id: 'algorithmic-thinking',
    title: 'Advanced: algorithms and complexity',
    content: 'Time and space complexity describe how resource use grows with input size. A single pass through n items is typically O(n); a nested pass over all pairs is typically O(n²). Real performance also depends on the environment and data.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Glossary/Time_complexity',
    example: `function findDuplicate(values) {
  const seen = new Set()
  for (const value of values) {
    if (seen.has(value)) return value
    seen.add(value)
  }
  return undefined
}
console.log(findDuplicate([3, 1, 4, 1])) // 1`,
    sections: [{ title: 'Challenge', steps: ['Explain the expected time and additional space used by this solution.', 'Test empty input, no duplicates, and repeated values at different positions.'] }],
  },
  {
    id: 'advanced-capstone',
    title: 'Advanced project: searchable catalog',
    content: 'Build a small browser application that loads a catalog, filters results, and handles failures. Practice asynchronous control flow, DOM updates, and resource cleanup without relying on a framework.',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
    sections: [{ title: 'Project checklist', steps: ['Organize loading, filtering, and rendering into separate modules with clear responsibilities.', 'Debounce search input and cancel or ignore obsolete requests; check HTTP status and show errors.', 'Use safe DOM APIs such as textContent for untrusted text and support keyboard interaction.', 'Test empty results, failed requests, rapid input, and duplicate records.', 'Measure behavior with a larger dataset and document the tradeoffs of your implementation.'] }],
  },
]
