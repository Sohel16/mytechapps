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
]
