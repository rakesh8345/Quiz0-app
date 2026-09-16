const Question = require('../models/Question');

const defaultQuestions = [
  // HTML
  {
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
    title: 'Which HTML tag is used to define an internal style sheet?',
    category: 'HTML',
    difficulty: 'Easy',
    options: ['<style>', '<css>', '<script>', '<stylesheet>'],
    correctAnswer: '<style>',
    explanation: 'The <style> element is placed inside the <head> section to define document styles.',
  },
  {
    title: 'Which HTML element is used to specify a footer for a document or section?',
    category: 'HTML',
    difficulty: 'Easy',
    options: ['<footer>', '<bottom>', '<section-footer>', '<foot>'],
    correctAnswer: '<footer>',
    explanation: 'The <footer> tag represents a footer for its nearest sectioning content or root.',
  },
  {
    title: 'Which attribute is used to provide an alternative text for an image in HTML?',
    category: 'HTML',
    difficulty: 'Easy',
    options: ['alt', 'src', 'title', 'description'],
    correctAnswer: 'alt',
    explanation: 'The alt attribute specifies an alternate text for an area or image if it cannot be displayed.',
  },

  // CSS
  {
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
    title: 'Which property is used to change the text color in CSS?',
    category: 'CSS',
    difficulty: 'Easy',
    options: ['color', 'text-color', 'font-color', 'fgcolor'],
    correctAnswer: 'color',
    explanation: 'The color property sets the foreground color of an element text content.',
  },
  {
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

  // JavaScript
  {
    title: 'Which keyword is used to declare a block-scoped variable in JavaScript?',
    category: 'JavaScript',
    difficulty: 'Easy',
    options: ['let', 'var', 'global', 'dim'],
    correctAnswer: 'let',
    explanation: 'let and const declare block-scoped variables, unlike var which is function-scoped.',
  },
  {
    title: 'What is the output of typeof null in JavaScript?',
    category: 'JavaScript',
    difficulty: 'Medium',
    options: ['object', 'null', 'undefined', 'number'],
    correctAnswer: 'object',
    explanation: 'In JavaScript, typeof null returns "object", which is a historical behavior in JS.',
  },
  {
    title: 'Which method creates a new array with all elements that pass a test?',
    category: 'JavaScript',
    difficulty: 'Easy',
    options: ['filter()', 'map()', 'forEach()', 'reduce()'],
    correctAnswer: 'filter()',
    explanation: 'Array.prototype.filter() creates a shallow copy of a portion of a given array filtered by test condition.',
  },

  // React
  {
    title: 'What hook is used to manage local state in a React functional component?',
    category: 'React',
    difficulty: 'Easy',
    options: ['useState', 'useEffect', 'useContext', 'useReducer'],
    correctAnswer: 'useState',
    explanation: 'useState is a React Hook that lets you add a state variable to your functional component.',
  },
  {
    title: 'What hook is used to execute side effects in React functional components?',
    category: 'React',
    difficulty: 'Easy',
    options: ['useEffect', 'useState', 'useMemo', 'useCallback'],
    correctAnswer: 'useEffect',
    explanation: 'useEffect allows functional components to perform side effects like data fetching or subscriptions.',
  },

  // Node.js
  {
    title: 'Which core module in Node.js handles file system operations?',
    category: 'Node.js',
    difficulty: 'Easy',
    options: ['fs', 'http', 'path', 'os'],
    correctAnswer: 'fs',
    explanation: 'The Node.js fs module enables interacting with the file system.',
  },
  {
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
    explanation: 'The event loop allows Node.js to perform non-blocking I/O operations asynchronously.',
  },

  // MongoDB
  {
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
];

const autoSeedQuestions = async () => {
  try {
    const count = await Question.countDocuments();
    if (count === 0) {
      await Question.insertMany(defaultQuestions);
      console.log(`🌱 Auto-seeded ${defaultQuestions.length} default quiz questions into MongoDB database.`);
    }
  } catch (err) {
    console.warn(`Database auto-seed skipped: ${err.message}`);
  }
};

module.exports = {
  defaultQuestions,
  autoSeedQuestions,
};
