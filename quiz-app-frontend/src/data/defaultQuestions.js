export const defaultQuestions = [
  // HTML
  {
    _id: 'html-1',
    title: 'What does HTML stand for?',
    category: 'HTML',
    difficulty: 'Easy',
    options: [
      'Hyper Text Markup Language',
      'High Text Marking Language',
      'Hyper Transfer Markup Language',
      'Home Tool Markup Language',
    ],
    correctAnswer: 'Hyper Text Markup Language',
    explanation: 'HTML is the standard markup language used to structure content on web pages.',
  },
  {
    _id: 'html-2',
    title: 'Which HTML tag is used to define an internal style sheet?',
    category: 'HTML',
    difficulty: 'Easy',
    options: ['<style>', '<css>', '<script>', '<stylesheet>'],
    correctAnswer: '<style>',
    explanation: 'The <style> element is placed inside the <head> section to define document styles.',
  },
  {
    _id: 'html-3',
    title: 'Which HTML element is used to specify a footer for a document or section?',
    category: 'HTML',
    difficulty: 'Easy',
    options: ['<footer>', '<bottom>', '<section-footer>', '<foot>'],
    correctAnswer: '<footer>',
    explanation: 'The <footer> tag represents a footer for its nearest sectioning content or root.',
  },
  {
    _id: 'html-4',
    title: 'Which attribute is used to provide an alternative text for an image in HTML?',
    category: 'HTML',
    difficulty: 'Easy',
    options: ['alt', 'src', 'title', 'description'],
    correctAnswer: 'alt',
    explanation: 'The alt attribute specifies an alternate text for an area or image if it cannot be displayed.',
  },

  // CSS
  {
    _id: 'css-1',
    title: 'What does CSS stand for?',
    category: 'CSS',
    difficulty: 'Easy',
    options: [
      'Cascading Style Sheets',
      'Creative Style System',
      'Computer Style Sheets',
      'Colorful Style Sheets',
    ],
    correctAnswer: 'Cascading Style Sheets',
    explanation: 'CSS stands for Cascading Style Sheets, used to format the layout of web pages.',
  },
  {
    _id: 'css-2',
    title: 'Which property is used to change the text color in CSS?',
    category: 'CSS',
    difficulty: 'Easy',
    options: ['color', 'text-color', 'font-color', 'fgcolor'],
    correctAnswer: 'color',
    explanation: 'The color property sets the foreground color of an element text content.',
  },
  {
    _id: 'css-3',
    title: 'How do you center an element horizontally using CSS Flexbox?',
    category: 'CSS',
    difficulty: 'Medium',
    options: [
      'justify-content: center;',
      'align-items: center;',
      'text-align: middle;',
      'margin: auto 0;',
    ],
    correctAnswer: 'justify-content: center;',
    explanation: 'justify-content defines how the browser distributes space between and around content items along the main axis.',
  },
  {
    _id: 'css-4',
    title: 'Which CSS property controls the stacking order of positioned elements?',
    category: 'CSS',
    difficulty: 'Medium',
    options: ['z-index', 'layer-index', 'stack-order', 'position-layer'],
    correctAnswer: 'z-index',
    explanation: 'z-index sets the z-order of a positioned element and its descendants or flex/grid items.',
  },

  // JavaScript
  {
    _id: 'js-1',
    title: 'Which keyword is used to declare a block-scoped variable in JavaScript?',
    category: 'JavaScript',
    difficulty: 'Easy',
    options: ['let', 'var', 'global', 'dim'],
    correctAnswer: 'let',
    explanation: 'let and const declare block-scoped variables, unlike var which is function-scoped.',
  },
  {
    _id: 'js-2',
    title: 'What is the output of typeof null in JavaScript?',
    category: 'JavaScript',
    difficulty: 'Medium',
    options: ['object', 'null', 'undefined', 'number'],
    correctAnswer: 'object',
    explanation: 'In JavaScript, typeof null returns "object", which is a historical behavior in JS.',
  },
  {
    _id: 'js-3',
    title: 'Which method creates a new array with all elements that pass a test?',
    category: 'JavaScript',
    difficulty: 'Easy',
    options: ['filter()', 'map()', 'forEach()', 'reduce()'],
    correctAnswer: 'filter()',
    explanation: 'Array.prototype.filter() creates a shallow copy of a portion of a given array, filtered down to just the elements from the given array that pass the test.',
  },
  {
    _id: 'js-4',
    title: 'What does Promise.all() do in JavaScript?',
    category: 'JavaScript',
    difficulty: 'Hard',
    options: [
      'Fulfills when all promises resolve, or rejects when any promise rejects',
      'Returns the fastest resolving promise',
      'Executes promises in sequential synchronous order',
      'Retries failed promises automatically',
    ],
    correctAnswer: 'Fulfills when all promises resolve, or rejects when any promise rejects',
    explanation: 'Promise.all accepts an iterable of promises and fulfills with an array of resolved values when all resolve, or rejects on first rejection.',
  },

  // React
  {
    _id: 'react-1',
    title: 'What hook is used to manage local state in a React functional component?',
    category: 'React',
    difficulty: 'Easy',
    options: ['useState', 'useEffect', 'useContext', 'useReducer'],
    correctAnswer: 'useState',
    explanation: 'useState is a React Hook that lets you add a state variable to your functional component.',
  },
  {
    _id: 'react-2',
    title: 'What hook is used to execute side effects in React functional components?',
    category: 'React',
    difficulty: 'Easy',
    options: ['useEffect', 'useState', 'useMemo', 'useCallback'],
    correctAnswer: 'useEffect',
    explanation: 'useEffect allows functional components to perform side effects like data fetching or subscriptions.',
  },
  {
    _id: 'react-3',
    title: 'What is the purpose of React.memo?',
    category: 'React',
    difficulty: 'Medium',
    options: [
      'Higher-order component that prevents unnecessary re-renders if props haven\'t changed',
      'Hook for storing values in browser localStorage',
      'Method to memorize database queries in React',
      'State management reducer replacement',
    ],
    correctAnswer: 'Higher-order component that prevents unnecessary re-renders if props haven\'t changed',
    explanation: 'React.memo skips rendering the component if its props have not changed.',
  },

  // Node.js
  {
    _id: 'node-1',
    title: 'Which core module in Node.js handles file system operations?',
    category: 'Node.js',
    difficulty: 'Easy',
    options: ['fs', 'http', 'path', 'os'],
    correctAnswer: 'fs',
    explanation: 'The Node.js fs module enables interacting with the file system in a way modeled on standard POSIX functions.',
  },
  {
    _id: 'node-2',
    title: 'What is the event loop in Node.js responsible for?',
    category: 'Node.js',
    difficulty: 'Medium',
    options: [
      'Handling non-blocking asynchronous I/O operations in a single-threaded runtime',
      'Managing multi-threaded UI animations',
      'Compiling TypeScript to JavaScript',
      'Parsing incoming SQL migrations',
    ],
    correctAnswer: 'Handling non-blocking asynchronous I/O operations in a single-threaded runtime',
    explanation: 'The event loop allows Node.js to perform non-blocking I/O operations by offloading operations to the system kernel whenever possible.',
  },

  // MongoDB
  {
    _id: 'mongo-1',
    title: 'What type of database is MongoDB?',
    category: 'MongoDB',
    difficulty: 'Easy',
    options: [
      'NoSQL Document Store',
      'Relational SQL Database',
      'Column-family Database',
      'Key-Value Store only',
    ],
    correctAnswer: 'NoSQL Document Store',
    explanation: 'MongoDB is a document-oriented NoSQL database that stores data in JSON-like BSON documents.',
  },
  {
    _id: 'mongo-2',
    title: 'Which method is used in Mongoose to find documents matching a query condition?',
    category: 'MongoDB',
    difficulty: 'Easy',
    options: ['find()', 'search()', 'get()', 'query()'],
    correctAnswer: 'find()',
    explanation: 'Model.find() finds all documents in the collection that match the provided filter.',
  },
];

export const getFallbackQuestions = (category, difficulty, count = 10) => {
  let filtered = defaultQuestions;
  if (category && category !== 'All') {
    filtered = filtered.filter(
      (q) => q.category.toLowerCase() === category.toLowerCase()
    );
  }
  if (difficulty && difficulty !== 'All') {
    filtered = filtered.filter(
      (q) => q.difficulty.toLowerCase() === difficulty.toLowerCase()
    );
  }

  // If filtered is empty for strict difficulty, fallback to category questions
  if (filtered.length === 0 && category && category !== 'All') {
    filtered = defaultQuestions.filter(
      (q) => q.category.toLowerCase() === category.toLowerCase()
    );
  }

  // If still empty, return all questions
  if (filtered.length === 0) {
    filtered = defaultQuestions;
  }

  // Shuffle and slice to count
  const shuffled = [...filtered].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, shuffled.length));
};
