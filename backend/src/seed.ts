import { connectDatabase } from "./config/db";
import { Quiz } from "./models/Quiz";
import { Question } from "./models/Question";
import mongoose from "mongoose";

type QuestionSeed = {
  questionText: string;
  options: [string, string, string, string];
  correctAnswer: number;
  explanation: string;
};

const categoryQuestions: Record<string, QuestionSeed[]> = {
  JavaScript: [
    { questionText: "Which keyword declares a block-scoped variable that can be reassigned?", options: ["const", "let", "static", "final"], correctAnswer: 1, explanation: "let declares a block-scoped binding that can be reassigned." },
    { questionText: "What does `typeof null` return in JavaScript?", options: ["null", "undefined", "object", "number"], correctAnswer: 2, explanation: "This is a longstanding JavaScript behavior: typeof null is object." },
    { questionText: "Which array method creates a new array by transforming each element?", options: ["filter()", "forEach()", "map()", "find()"], correctAnswer: 2, explanation: "map() returns a new array containing each callback result." },
    { questionText: "What is the result of `2 + '2'`?", options: ["4", "22", "NaN", "TypeError"], correctAnswer: 1, explanation: "When one operand is a string, + performs string concatenation." },
    { questionText: "Which value represents an intentionally absent object property value?", options: ["void", "undefined", "null", "NaN"], correctAnswer: 2, explanation: "null is commonly used to represent an intentional absence of value." },
    { questionText: "Which syntax creates an arrow function?", options: ["function => {}", "() => {}", "-> {}", "=> function()"], correctAnswer: 1, explanation: "Arrow functions use the => token after their parameter list." },
    { questionText: "Which Promise method runs when a promise is fulfilled or rejected?", options: ["catch()", "finally()", "then()", "resolve()"], correctAnswer: 1, explanation: "finally() runs after settlement regardless of the outcome." },
    { questionText: "Which operator checks value and type equality?", options: ["==", "===", "=", "!==="], correctAnswer: 1, explanation: "The strict equality operator === does not coerce operand types." },
    { questionText: "What does `Array.isArray([])` return?", options: ["true", "false", "undefined", "[]"], correctAnswer: 0, explanation: "Array.isArray checks whether a value is an array." },
    { questionText: "Which keyword is used to pause an async function until a promise settles?", options: ["defer", "wait", "await", "yield"], correctAnswer: 2, explanation: "await pauses the async function and unwraps the settled promise value." },
  ],
  TypeScript: [
    { questionText: "What does TypeScript add to JavaScript?", options: ["Static type checking", "A new browser engine", "A database", "CSS modules"], correctAnswer: 0, explanation: "TypeScript adds a type system that checks code before runtime." },
    { questionText: "Which type describes a value that may be a string or a number?", options: ["string & number", "string | number", "string, number", "Either<string, number>"], correctAnswer: 1, explanation: "The | operator creates a union type." },
    { questionText: "Which modifier makes a class property accessible only within its class?", options: ["public", "protected", "private", "static"], correctAnswer: 2, explanation: "private limits access to the declaring class." },
    { questionText: "What is the usual TypeScript compiler configuration filename?", options: ["tsconfig.json", "typescript.config", "ts.json", "config.ts"], correctAnswer: 0, explanation: "The TypeScript compiler reads project settings from tsconfig.json." },
    { questionText: "Which keyword defines a type alias?", options: ["type", "alias", "typedef", "shape"], correctAnswer: 0, explanation: "The type keyword declares a type alias." },
    { questionText: "What does `unknown` require before a value can be used as a string?", options: ["No checks", "A type guard or assertion", "A cast to any", "A runtime import"], correctAnswer: 1, explanation: "unknown is safe: narrow or assert the type before using it." },
    { questionText: "Which syntax marks an optional interface property?", options: ["name!", "name?", "optional name", "name*"], correctAnswer: 1, explanation: "A question mark makes a property optional." },
    { questionText: "What is the return type of a function that never completes normally?", options: ["void", "null", "never", "unknown"], correctAnswer: 2, explanation: "never represents values that never occur, such as a thrown function result." },
    { questionText: "Which generic syntax declares a type parameter named T?", options: ["[T]", "<T>", "(T)", "{T}"], correctAnswer: 1, explanation: "Generic parameters are declared in angle brackets, such as <T>." },
    { questionText: "What does `strict: true` enable in tsconfig?", options: ["Strict type-checking options", "Minification", "Runtime type checks", "Source maps only"], correctAnswer: 0, explanation: "strict enables a family of stricter compile-time checks." },
  ],
  "React.js": [
    { questionText: "Which hook stores local component state?", options: ["useEffect", "useMemo", "useState", "useRef"], correctAnswer: 2, explanation: "useState adds state to a function component." },
    { questionText: "Why should list elements have a stable key?", options: ["To style them", "To help React identify items between renders", "To make them clickable", "To prevent all rerenders"], correctAnswer: 1, explanation: "Keys let React match list items as the list changes." },
    { questionText: "Which hook is intended for synchronizing with external systems?", options: ["useEffect", "useState", "useId", "useContext"], correctAnswer: 0, explanation: "useEffect runs synchronization logic after rendering." },
    { questionText: "What should a React component return?", options: ["A DOM node directly", "A React element or null", "Only a string", "A promise in every case"], correctAnswer: 1, explanation: "Components return React elements (or null) to describe UI." },
    { questionText: "How are props best described?", options: ["Mutable global state", "Inputs passed from a parent", "A browser event", "CSS variables"], correctAnswer: 1, explanation: "Props are read-only inputs provided by a parent component." },
    { questionText: "Which hook reads a value from React context?", options: ["useReducer", "useContext", "useCallback", "useLayoutEffect"], correctAnswer: 1, explanation: "useContext subscribes a component to a context value." },
    { questionText: "What is a controlled input?", options: ["One whose value is driven by React state", "An input with disabled CSS", "An input with no label", "A server-only input"], correctAnswer: 0, explanation: "A controlled input gets its value from state and updates via an event handler." },
    { questionText: "When does an effect cleanup function run?", options: ["Only before the first render", "Before rerunning the effect and on unmount", "Only after a click", "Never"], correctAnswer: 1, explanation: "Cleanup runs before the next effect and when the component unmounts." },
    { questionText: "What does lifting state up mean?", options: ["Moving shared state to a common ancestor", "Putting state in CSS", "Saving state to a database", "Creating more component files"], correctAnswer: 0, explanation: "A common parent can coordinate state shared by multiple children." },
    { questionText: "Which syntax is commonly used to embed JavaScript expressions in JSX?", options: ["`${}`", "{{ }}", "{ }", "<% %>"], correctAnswer: 2, explanation: "JSX uses curly braces to include JavaScript expressions." },
  ],
  "Node.js": [
    { questionText: "What is Node.js?", options: ["A JavaScript runtime", "A database language", "A CSS framework", "A web browser"], correctAnswer: 0, explanation: "Node.js runs JavaScript outside the browser using the V8 engine." },
    { questionText: "Which built-in module provides file system operations?", options: ["http", "path", "fs", "events"], correctAnswer: 2, explanation: "The fs module provides file system APIs." },
    { questionText: "What does npm primarily manage?", options: ["Node packages and scripts", "Browser tabs", "Database schemas", "CSS colors"], correctAnswer: 0, explanation: "npm installs packages and runs project scripts." },
    { questionText: "What is the purpose of package.json?", options: ["Store project metadata and dependencies", "Store user passwords", "Configure a router", "Replace JavaScript files"], correctAnswer: 0, explanation: "package.json describes a Node project, including dependencies and scripts." },
    { questionText: "Which object commonly represents the current process?", options: ["globalThis", "process", "runtime", "module"], correctAnswer: 1, explanation: "Node exposes process for information and control of the current process." },
    { questionText: "What does non-blocking I/O help Node handle efficiently?", options: ["Many concurrent I/O operations", "Only CPU-heavy tasks", "CSS rendering", "Static typing"], correctAnswer: 0, explanation: "The event loop can continue while asynchronous I/O is pending." },
    { questionText: "Which module is commonly used to create an HTTP server?", options: ["http", "crypto", "os", "assert"], correctAnswer: 0, explanation: "Node's built-in http module can create HTTP servers." },
    { questionText: "What does `process.env` contain?", options: ["Environment variables", "HTTP responses", "Installed modules", "Current database rows"], correctAnswer: 0, explanation: "Environment variables are exposed as strings through process.env." },
    { questionText: "What is middleware in Express?", options: ["A function in the request-response pipeline", "A database index", "A Node version", "A template file"], correctAnswer: 0, explanation: "Middleware can inspect or modify requests and responses before continuing." },
    { questionText: "Which command typically installs dependencies from package.json?", options: ["npm start", "npm install", "node package.json", "npm compile"], correctAnswer: 1, explanation: "npm install resolves and installs project dependencies." },
  ],
  MongoDB: [
    { questionText: "How does MongoDB primarily store records?", options: ["Documents", "CSV rows only", "Keyed HTML", "Compiled classes"], correctAnswer: 0, explanation: "MongoDB stores BSON documents inside collections." },
    { questionText: "What is the default unique identifier field in a MongoDB document?", options: ["id", "_key", "_id", "uuid"], correctAnswer: 2, explanation: "MongoDB documents have a unique _id field." },
    { questionText: "What is a collection?", options: ["A group of documents", "A database user", "An index key", "A network port"], correctAnswer: 0, explanation: "A collection stores related documents." },
    { questionText: "What is Mongoose?", options: ["An ODM for MongoDB and Node.js", "A SQL database", "A browser API", "A CSS library"], correctAnswer: 0, explanation: "Mongoose provides schemas and modeling tools for MongoDB in Node.js." },
    { questionText: "What is the purpose of an index?", options: ["Improve query lookup performance", "Encrypt every field", "Replace a collection", "Increase document size"], correctAnswer: 0, explanation: "Indexes can make matching and sorting queries faster." },
    { questionText: "Which MongoDB operator matches values in an array of candidates?", options: ["$set", "$in", "$push", "$unset"], correctAnswer: 1, explanation: "$in matches a field against any value in a specified array." },
    { questionText: "What does `findOne()` return when a document matches?", options: ["The first matching document", "Every matching document", "A collection", "An index"], correctAnswer: 0, explanation: "findOne returns one matching document or null." },
    { questionText: "Which data format is BSON most closely related to?", options: ["JSON", "CSV", "XML", "YAML"], correctAnswer: 0, explanation: "BSON is a binary representation of JSON-like documents." },
    { questionText: "What is a replica set used for?", options: ["Redundancy and high availability", "Styling documents", "Renaming collections", "Compressing JavaScript"], correctAnswer: 0, explanation: "Replica sets maintain multiple copies for fault tolerance and availability." },
    { questionText: "What does a Mongoose schema define?", options: ["Document structure and validation", "Network firewall rules", "Frontend routes", "Server hardware"], correctAnswer: 0, explanation: "Schemas describe document fields, types, and validation rules." },
  ],
  "General Knowledge": [
    { questionText: "Which planet is the largest in our solar system?", options: ["Earth", "Jupiter", "Saturn", "Neptune"], correctAnswer: 1, explanation: "Jupiter is the largest planet in the solar system." },
    { questionText: "What is the capital city of Japan?", options: ["Kyoto", "Osaka", "Tokyo", "Hiroshima"], correctAnswer: 2, explanation: "Tokyo is the capital of Japan." },
    { questionText: "Which gas do plants absorb during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], correctAnswer: 2, explanation: "Plants take in carbon dioxide and use it to build sugars during photosynthesis." },
    { questionText: "How many sides does a hexagon have?", options: ["Five", "Six", "Seven", "Eight"], correctAnswer: 1, explanation: "A hexagon is a six-sided polygon." },
    { questionText: "Which ocean is the largest by area?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correctAnswer: 3, explanation: "The Pacific Ocean is the world's largest ocean." },
    { questionText: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], correctAnswer: 2, explanation: "Gold's chemical symbol is Au, from the Latin aurum." },
    { questionText: "Which instrument measures atmospheric pressure?", options: ["Thermometer", "Barometer", "Hygrometer", "Anemometer"], correctAnswer: 1, explanation: "A barometer measures atmospheric pressure." },
    { questionText: "In which direction does the Sun rise?", options: ["North", "South", "East", "West"], correctAnswer: 2, explanation: "Earth's rotation makes the Sun appear to rise in the east." },
    { questionText: "Which is the smallest prime number?", options: ["0", "1", "2", "3"], correctAnswer: 2, explanation: "Two is the smallest prime and the only even prime." },
    { questionText: "What is the process by which liquid water becomes vapor?", options: ["Condensation", "Evaporation", "Freezing", "Deposition"], correctAnswer: 1, explanation: "Evaporation changes liquid water into water vapor." },
  ],
};

const difficultyByIndex = ["Easy", "Medium", "Hard"] as const;
const titleByIndex = ["Foundations", "Core Concepts", "Challenge"] as const;

async function seed(): Promise<void> {
  await connectDatabase();
  let inserted = 0;
  for (const [category, questions] of Object.entries(categoryQuestions)) {
    for (let index = 0; index < difficultyByIndex.length; index += 1) {
      const difficulty = difficultyByIndex[index];
      const title = `${category} ${titleByIndex[index]}`;
      const duration = index === 0 ? 10 : index === 1 ? 12 : 15;
      const quiz = await Quiz.findOneAndUpdate(
        { title },
        {
          $set: {
            title,
            description: `Practice ${category} with this ${difficulty.toLowerCase()} 10-question quiz.`,
            category,
            difficulty,
            duration,
            isActive: true,
          },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true },
      );
      if (!quiz) throw new Error(`Could not create or update seed quiz "${title}".`);
      await Question.deleteMany({ quizId: quiz.id });
      const savedQuestions = await Question.insertMany(
        questions.map((question) => ({ ...question, quizId: quiz.id, marks: 1 })),
      );
      quiz.questions = savedQuestions.map((question) => question._id);
      await quiz.save();
      inserted += 1;
    }
  }
  console.info(`Seeded ${inserted} quizzes across ${Object.keys(categoryQuestions).length} categories.`);
  await mongoose.disconnect();
}

seed().catch(async (error: unknown) => {
  console.error("Quiz seeding failed:", error);
  await mongoose.disconnect();
  process.exitCode = 1;
});
