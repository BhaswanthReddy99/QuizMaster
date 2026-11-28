import mongoose from "mongoose";
import { connectDatabase } from "./config/db";
import { Question } from "./models/Question";
import { Quiz } from "./models/Quiz";

type QuestionSeed = {
  questionText: string;
  options: [string, string, string, string];
  correctAnswer: number;
  explanation: string;
};

type QuizSeed = {
  category: string;
  title: string;
  description: string;
  questions: QuestionSeed[];
};

const quizSeeds: QuizSeed[] = [
  {
    category: "HTML5",
    title: "HTML5 Essentials",
    description: "Practice semantic markup, forms, and modern HTML features.",
    questions: [
      { questionText: "Which declaration identifies an HTML5 document?", options: ["<!doctype html>", "<html version=\"5\">", "<!html5>", "<doctype version=\"5\">"], correctAnswer: 0, explanation: "The short doctype declaration tells browsers to use standards mode for HTML." },
      { questionText: "Which element is intended for a group of site navigation links?", options: ["<aside>", "<nav>", "<menuitem>", "<summary>"], correctAnswer: 1, explanation: "The nav element represents a major section of navigation links." },
      { questionText: "What should meaningful image alternative text describe?", options: ["The image's relevant content or purpose", "The image file size", "The image's CSS dimensions", "The photographer's browser"], correctAnswer: 0, explanation: "Alt text communicates the image's important information to users who cannot see it." },
      { questionText: "How is a label associated with an input using HTML?", options: ["Match label for to input id", "Match label name to input class", "Put the input id on the form", "Add a title to the fieldset"], correctAnswer: 0, explanation: "A label's for value should match the id of its form control." },
      { questionText: "Which element represents the primary content of a page?", options: ["<main>", "<footer>", "<head>", "<template>"], correctAnswer: 0, explanation: "The main element contains the page's dominant content, excluding repeated site-wide content." },
      { questionText: "Which attribute makes a form control mandatory before submission?", options: ["needed", "validate", "required", "mustfill"], correctAnswer: 2, explanation: "The boolean required attribute enables native required-field validation." },
      { questionText: "Which element declares the document character encoding?", options: ["<meta charset=\"utf-8\">", "<encoding value=\"utf-8\">", "<head lang=\"utf-8\">", "<script charset=\"utf-8\">"], correctAnswer: 0, explanation: "A meta element with charset declares the document's character encoding." },
      { questionText: "Which element embeds video without requiring a plugin?", options: ["<movie>", "<media>", "<video>", "<embed-video>"], correctAnswer: 2, explanation: "The video element provides native browser support for embedded video." },
      { questionText: "How can JavaScript read data-user-id=\"42\" from an element?", options: ["element.dataset.userId", "element.data.user-id", "element.attributes.userId", "element.userData.id"], correctAnswer: 0, explanation: "Custom data attributes are exposed through dataset using camel-cased names." },
      { questionText: "Which statement best describes a section element?", options: ["A thematic grouping of content, usually with a heading", "A generic replacement for every div", "A region that must contain a form", "A hidden metadata container"], correctAnswer: 0, explanation: "Section groups related thematic content and should generally have a heading." },
    ],
  },
  {
    category: "CSS3",
    title: "CSS3 Essentials",
    description: "Test layout, selectors, responsive rules, and modern CSS.",
    questions: [
      { questionText: "Which CSS feature applies styles conditionally based on viewport width?", options: ["A media query", "A keyframe", "A font face", "A custom property"], correctAnswer: 0, explanation: "Media queries apply style rules when media features such as viewport width match." },
      { questionText: "In a flex row, which property distributes items along the main axis?", options: ["align-items", "justify-content", "align-content", "place-self"], correctAnswer: 1, explanation: "For a row flex container, justify-content distributes items along the horizontal main axis." },
      { questionText: "Which declaration creates a CSS Grid container?", options: ["display: grid", "position: grid", "layout: grid", "grid: display"], correctAnswer: 0, explanation: "Setting display to grid establishes a grid formatting context." },
      { questionText: "With box-sizing: border-box, what does the declared width include?", options: ["Content only", "Content and padding, but not border", "Content, padding, and border", "Margin only"], correctAnswer: 2, explanation: "Border-box measures the declared size to include content, padding, and border." },
      { questionText: "Which selector normally has the highest specificity?", options: [".menu", "nav", "#menu", "*"], correctAnswer: 2, explanation: "An ID selector has higher specificity than a class, element, or universal selector." },
      { questionText: "What is 1rem relative to by default?", options: ["The root element's font size", "The parent element's width", "The viewport height", "The current line height"], correctAnswer: 0, explanation: "The rem unit is relative to the computed font size of the root element." },
      { questionText: "Which selector targets an element while the pointer is over it?", options: [":focus", "::before", ":hover", ":visited"], correctAnswer: 2, explanation: "The :hover pseudo-class matches an element while it is being pointed at." },
      { questionText: "How is a CSS custom property named?", options: ["--brand-color", "$brand-color", "@brand-color", "brand_color"], correctAnswer: 0, explanation: "Custom property names begin with two hyphens and are read with var()." },
      { questionText: "Which positioning mode can stick an element after it reaches a scroll threshold?", options: ["static", "sticky", "absolute", "inherit"], correctAnswer: 1, explanation: "Sticky positioning behaves relatively until its inset threshold is reached." },
      { questionText: "Which function can provide a flexible grid track with a minimum and maximum?", options: ["minmax()", "flexrange()", "tracksize()", "fitcontent()"], correctAnswer: 0, explanation: "Grid's minmax() function defines a track's minimum and maximum sizing limits." },
    ],
  },
  {
    category: "JavaScript",
    title: "JavaScript Essentials",
    description: "Practice core language features used in interactive web pages.",
    questions: [
      { questionText: "Which declaration prevents reassignment of the variable binding?", options: ["let", "var", "const", "static"], correctAnswer: 2, explanation: "A const binding cannot be reassigned, though an object it references may still be mutable." },
      { questionText: "Which operator compares values without type coercion?", options: ["==", "===", "=", "=>"], correctAnswer: 1, explanation: "Strict equality compares both type and value without coercion." },
      { questionText: "Which array method returns a new array from callback results?", options: ["forEach()", "map()", "find()", "some()"], correctAnswer: 1, explanation: "map() creates a new array containing the callback result for each element." },
      { questionText: "What does await do inside an async function?", options: ["Waits for a promise to settle and yields its result", "Creates a new thread", "Converts a value to JSON", "Stops the browser event loop"], correctAnswer: 0, explanation: "await pauses that async function until the promise settles, without blocking the main thread." },
      { questionText: "Which method converts a JSON string into a JavaScript value?", options: ["JSON.stringify()", "JSON.parse()", "JSON.decode()", "JSON.object()"], correctAnswer: 1, explanation: "JSON.parse() parses valid JSON text into a JavaScript value." },
      { questionText: "Which method registers a browser event handler?", options: ["addEventListener()", "onEvent()", "listenEvent()", "attachHandler()"], correctAnswer: 0, explanation: "addEventListener registers a callback for a specified event type." },
      { questionText: "What does optional chaining with ?. do when the left side is nullish?", options: ["Throws a syntax error", "Stops access and returns undefined", "Creates an empty object", "Retries the property lookup"], correctAnswer: 1, explanation: "Optional chaining short-circuits to undefined when the preceding value is null or undefined." },
      { questionText: "What does Promise.all() do if one input promise rejects?", options: ["Rejects with that failure", "Waits forever", "Ignores all failures", "Converts every result to null"], correctAnswer: 0, explanation: "Promise.all rejects as soon as one of its input promises rejects." },
      { questionText: "What does typeof null return in JavaScript?", options: ["\"null\"", "\"undefined\"", "\"object\"", "\"boolean\""], correctAnswer: 2, explanation: "For historical compatibility, typeof null returns the string \"object\"." },
      { questionText: "Which declaration is block-scoped and can be reassigned?", options: ["const", "let", "class", "import"], correctAnswer: 1, explanation: "let creates a block-scoped binding that can be reassigned." },
    ],
  },
  {
    category: "XML/JSON",
    title: "XML and JSON Essentials",
    description: "Check your understanding of structured web data formats.",
    questions: [
      { questionText: "How many document elements must a well-formed XML document have?", options: ["Exactly one root element", "At least two root elements", "No root element", "One root for each attribute"], correctAnswer: 0, explanation: "An XML document must have exactly one document element containing the other elements." },
      { questionText: "Are XML element names case-sensitive?", options: ["No, XML lowercases them", "Yes, opening and closing names must match case", "Only in attributes", "Only when namespaces are used"], correctAnswer: 1, explanation: "XML names are case-sensitive, so start and end tags must match exactly." },
      { questionText: "Which entity represents the less-than character in XML text?", options: ["&lt;", "&less;", "&#less;", "&<;"], correctAnswer: 0, explanation: "The predefined XML entity &lt; represents the less-than character." },
      { questionText: "How should an XML attribute value be written?", options: ["Without delimiters", "Inside quotes", "Inside parentheses", "After a semicolon"], correctAnswer: 1, explanation: "XML attribute values must be enclosed in single or double quotes." },
      { questionText: "How must JSON object property names be quoted?", options: ["With double quotes", "With single quotes only", "Quotes are never allowed", "With backticks"], correctAnswer: 0, explanation: "Standard JSON requires object property names to be strings enclosed in double quotes." },
      { questionText: "Which syntax is invalid in standard JSON?", options: ["A number", "A boolean", "A trailing comma after the last property", "A string value"], correctAnswer: 2, explanation: "Standard JSON does not allow trailing commas or comments." },
      { questionText: "Which method parses JSON text?", options: ["JSON.parse()", "JSON.stringify()", "JSON.toObject()", "JSON.read()"], correctAnswer: 0, explanation: "JSON.parse() converts a valid JSON string into a JavaScript value." },
      { questionText: "Which method serializes a JavaScript value as JSON text?", options: ["JSON.parse()", "JSON.stringify()", "JSON.toStringObject()", "JSON.serializeText()"], correctAnswer: 1, explanation: "JSON.stringify() produces JSON text from a serializable JavaScript value." },
      { questionText: "Which brackets delimit a JSON array?", options: ["Curly braces {}", "Square brackets []", "Parentheses ()", "Angle brackets <>"], correctAnswer: 1, explanation: "JSON arrays are ordered lists written inside square brackets." },
      { questionText: "What is the main purpose of an XML namespace?", options: ["Avoid naming conflicts by qualifying element and attribute names", "Compress an XML document", "Turn XML into JavaScript", "Encrypt element text"], correctAnswer: 0, explanation: "Namespaces distinguish names that might otherwise collide across vocabularies." },
    ],
  },
  {
    category: "AJAX/Fetch",
    title: "AJAX and Fetch Essentials",
    description: "Practice asynchronous requests and browser data loading.",
    questions: [
      { questionText: "What is a common purpose of AJAX-style requests?", options: ["Exchange data without reloading the whole page", "Compile CSS on the server", "Replace the browser DOM", "Store passwords in the URL"], correctAnswer: 0, explanation: "Asynchronous requests let a page update data without a full navigation." },
      { questionText: "Which method reads a JSON response body with Fetch?", options: ["response.json()", "response.parseJSON()", "JSON.response()", "fetch.decode()"], correctAnswer: 0, explanation: "Response.json() asynchronously parses a response body as JSON." },
      { questionText: "Does fetch() reject its promise for an HTTP 404 response by itself?", options: ["Yes, all non-2xx statuses reject", "No, check response.ok or status", "Only when the body is JSON", "Only for GET requests"], correctAnswer: 1, explanation: "Fetch normally resolves for HTTP error statuses; code should check response.ok." },
      { questionText: "Which response property indicates an HTTP status in the 200-299 range?", options: ["response.ok", "response.valid", "response.successful", "response.done"], correctAnswer: 0, explanation: "Response.ok is true when the status is in the successful 200-299 range." },
      { questionText: "Which header commonly describes a JSON request body?", options: ["Content-Type: application/json", "Accept-Encoding: json", "Body-Type: json", "Request-Format: text"], correctAnswer: 0, explanation: "Content-Type tells the server that the request body is JSON." },
      { questionText: "Which browser API helps safely build encoded query parameters?", options: ["URLSearchParams", "HTMLParser", "QueryBuilder", "LocationSearch"], correctAnswer: 0, explanation: "URLSearchParams encodes and manages URL query parameters." },
      { questionText: "How can a Fetch request be cancelled?", options: ["Pass an AbortController signal", "Call response.stop()", "Set fetch.cancelled = true", "Use clearTimeout on the response"], correctAnswer: 0, explanation: "An AbortController signal can be passed to fetch and aborted later." },
      { questionText: "What determines whether a browser allows a script to read a cross-origin response?", options: ["The server's CORS response headers", "The page's CSS", "The request's variable names", "The JSON property order"], correctAnswer: 0, explanation: "CORS is enforced by browsers using headers returned by the server." },
      { questionText: "Which Fetch option selects the HTTP method?", options: ["method", "verb", "action", "requestType"], correctAnswer: 0, explanation: "The RequestInit method option sets a method such as GET or POST." },
      { questionText: "What does Fetch return immediately when called?", options: ["A Promise for a Response", "The complete JSON object", "An XMLHttpRequest instance", "A DOM element"], correctAnswer: 0, explanation: "fetch() returns a promise that fulfills with a Response when available." },
    ],
  },
  {
    category: "HTTP/REST",
    title: "HTTP and REST Essentials",
    description: "Test web request methods, status codes, and REST concepts.",
    questions: [
      { questionText: "Which HTTP method is conventionally used to retrieve a resource?", options: ["GET", "POST", "PATCH", "CONNECT"], correctAnswer: 0, explanation: "GET requests a representation of a resource and is intended to be safe." },
      { questionText: "Which status code commonly indicates a resource was created?", options: ["200", "201", "301", "404"], correctAnswer: 1, explanation: "201 Created indicates that a request created a resource." },
      { questionText: "What does HTTP status 404 mean?", options: ["The resource was not found", "The request succeeded", "Authentication is required", "The server is redirecting"], correctAnswer: 0, explanation: "404 Not Found means the server could not find the requested resource." },
      { questionText: "Which method is generally idempotent when replacing a resource representation?", options: ["PUT", "POST", "CONNECT", "TRACE"], correctAnswer: 0, explanation: "Repeated identical PUT requests have the same intended effect on the target resource." },
      { questionText: "Which method is commonly used for a partial resource update?", options: ["PATCH", "HEAD", "OPTIONS", "TRACE"], correctAnswer: 0, explanation: "PATCH applies partial modifications to a resource." },
      { questionText: "Which status code means authentication is missing or invalid?", options: ["401", "403", "409", "500"], correctAnswer: 0, explanation: "401 Unauthorized indicates valid authentication credentials are absent or invalid." },
      { questionText: "Which status code means the server understood the request but refuses it?", options: ["201", "302", "403", "503"], correctAnswer: 2, explanation: "403 Forbidden means the server understood the request but refuses authorization." },
      { questionText: "Which header identifies the media type of a response body?", options: ["Content-Type", "Content-Length", "Host", "Cache-Control"], correctAnswer: 0, explanation: "Content-Type communicates the response representation's media type." },
      { questionText: "What does status 204 indicate?", options: ["Success with no response body", "A permanent redirect", "Invalid request syntax", "A server error"], correctAnswer: 0, explanation: "204 No Content indicates success without a response body." },
      { questionText: "In REST, what does a URI typically identify?", options: ["A resource", "A JavaScript variable", "A CSS selector", "A browser event"], correctAnswer: 0, explanation: "REST APIs expose resources identified by URIs and manipulated through representations." },
    ],
  },
  {
    category: "Responsive Web Design",
    title: "Responsive Web Design Essentials",
    description: "Practice layouts that adapt to different screens and devices.",
    questions: [
      { questionText: "Which viewport declaration helps a page use the device's CSS-pixel width?", options: ["<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">", "<meta name=\"screen\" content=\"responsive\">", "<meta width=\"auto\">", "<viewport scale=\"1\">"], correctAnswer: 0, explanation: "The viewport meta tag helps mobile browsers size the layout viewport to the device width." },
      { questionText: "What is a media query commonly used for in responsive design?", options: ["Applying styles at matching viewport or device conditions", "Loading database records", "Changing HTML element names", "Encrypting CSS"], correctAnswer: 0, explanation: "Media queries allow styles to adapt to conditions such as viewport width." },
      { questionText: "What is a mobile-first stylesheet approach?", options: ["Start with small-screen styles and enhance for larger screens", "Hide content on phones", "Use only fixed pixel widths", "Design only for touch input"], correctAnswer: 0, explanation: "Mobile-first starts with a simple narrow layout and adds enhancements at wider breakpoints." },
      { questionText: "Which image attribute can offer different source files for different viewport resolutions?", options: ["srcset", "usemap", "ismap", "decoding"], correctAnswer: 0, explanation: "srcset lets the browser choose among image candidates based on resolution or sizes." },
      { questionText: "Which layout systems are designed to create flexible two-dimensional or one-dimensional layouts?", options: ["CSS Grid and Flexbox", "Tables and frames only", "Float and marquee", "Canvas and WebGL"], correctAnswer: 0, explanation: "Grid handles two-dimensional layouts; Flexbox is designed for one-dimensional layouts." },
      { questionText: "Why are relative units such as rem and percentages useful in responsive layouts?", options: ["They can scale with font or container dimensions", "They prevent all zooming", "They always equal one pixel", "They disable media queries"], correctAnswer: 0, explanation: "Relative units adapt to user font settings, container sizes, or viewport dimensions." },
      { questionText: "Which CSS Grid pattern creates as many columns as fit while keeping them at least 15rem wide?", options: ["repeat(auto-fit, minmax(15rem, 1fr))", "repeat(15rem, auto-fit)", "grid(1fr, 15rem)", "columns: auto(15rem)"], correctAnswer: 0, explanation: "auto-fit with minmax lets the grid fit flexible columns with a defined minimum." },
      { questionText: "What is a good reason to choose breakpoints?", options: ["Where the content or layout needs to change", "To match a specific phone model only", "At every possible screen width", "Only at 320 pixels"], correctAnswer: 0, explanation: "Breakpoints should be chosen where the design needs them, rather than for particular devices." },
      { questionText: "Which approach helps prevent horizontal overflow on small screens?", options: ["Use flexible sizing and constrain wide content", "Set every container to width: 1200px", "Disable the viewport meta tag", "Position all content off-screen"], correctAnswer: 0, explanation: "Fluid constraints and responsive media help content fit narrow viewports." },
      { questionText: "What does the sizes attribute help a browser determine when used with srcset?", options: ["The intended rendered image size at different conditions", "The image's copyright owner", "The number of image colors", "The document's page count"], correctAnswer: 0, explanation: "sizes describes the image's expected layout width so the browser can select an appropriate srcset candidate." },
    ],
  },
  {
    category: "Web Accessibility",
    title: "Web Accessibility Essentials",
    description: "Learn practical ways to make web experiences usable for everyone.",
    questions: [
      { questionText: "What is the most robust way to label a standard form input?", options: ["Use a visible label associated with the input", "Use placeholder text only", "Set a title on the page", "Add an unrelated hidden div"], correctAnswer: 0, explanation: "A programmatically associated visible label gives the control a reliable accessible name." },
      { questionText: "What should alt text for an informative image provide?", options: ["A concise equivalent for its relevant information", "The word image repeated twice", "Only its filename", "A full description of every pixel"], correctAnswer: 0, explanation: "Alternative text should communicate the image's relevant purpose or information." },
      { questionText: "Which users benefit from visible keyboard focus indicators?", options: ["People navigating with a keyboard", "Only users with a mouse", "Only search engines", "Users with JavaScript disabled only"], correctAnswer: 0, explanation: "A visible focus indicator helps keyboard users track which control is active." },
      { questionText: "What is a semantic HTML button useful for?", options: ["It provides built-in keyboard and button behavior", "It automatically validates every form", "It hides the control from assistive technology", "It makes the page responsive"], correctAnswer: 0, explanation: "Native buttons provide expected semantics and keyboard interaction without recreating them." },
      { questionText: "For WCAG AA, what is the minimum contrast ratio for normal-sized text?", options: ["2:1", "3:1", "4.5:1", "7:1"], correctAnswer: 2, explanation: "WCAG AA requires at least 4.5:1 contrast for normal text, with exceptions for large text." },
      { questionText: "How should heading levels generally be used?", options: ["Reflect the document's content hierarchy", "Choose levels only for visual size", "Use headings for every paragraph", "Skip levels to make text smaller"], correctAnswer: 0, explanation: "A logical heading hierarchy helps users understand and navigate page structure." },
      { questionText: "When is aria-label most appropriate?", options: ["When a control needs an accessible name and no suitable visible label exists", "To replace all semantic HTML", "To add instructions to every paragraph", "To hide a button from screen readers"], correctAnswer: 0, explanation: "ARIA can provide a name when necessary, but visible labels and native semantics are preferred." },
      { questionText: "What should a video provide for spoken dialogue and important sounds?", options: ["Captions", "A larger border", "An autoplay setting", "A decorative poster only"], correctAnswer: 0, explanation: "Captions make audio information available to people who cannot hear the video." },
      { questionText: "What does a skip link help keyboard users do?", options: ["Move past repeated navigation to the main content", "Skip form validation", "Disable the page title", "Jump to a random link"], correctAnswer: 0, explanation: "A skip link provides a shortcut over repeated content such as site navigation." },
      { questionText: "Which control is generally easier to use with a keyboard and assistive technology?", options: ["A native HTML button", "A clickable span without keyboard handling", "A div with a pointer cursor only", "An image with no name"], correctAnswer: 0, explanation: "Native controls expose built-in semantics, focus, and keyboard behavior." },
    ],
  },
  {
    category: "Web Security",
    title: "Web Security Essentials",
    description: "Review foundational techniques for protecting web applications.",
    questions: [
      { questionText: "How should an application store user passwords?", options: ["As plaintext", "With a purpose-built slow password hash such as bcrypt or Argon2", "Base64-encoded", "In a browser cookie"], correctAnswer: 1, explanation: "Password hashing algorithms such as bcrypt or Argon2 are designed to make guessing expensive." },
      { questionText: "What is a reliable way to prevent SQL injection in database queries?", options: ["Use parameterized queries", "Concatenate user input into SQL", "Hide the SQL query in JavaScript", "Remove spaces from input"], correctAnswer: 0, explanation: "Parameterized queries keep user data separate from executable SQL syntax." },
      { questionText: "What helps prevent cross-site scripting when displaying user-provided text?", options: ["Context-appropriate output encoding", "Disabling all form labels", "Putting the text in a URL", "Using a longer database name"], correctAnswer: 0, explanation: "Output encoding ensures untrusted text is treated as data rather than executable markup or script." },
      { questionText: "What does HTTPS provide for data in transit?", options: ["Encrypted and integrity-protected communication with the server", "Protection from every application bug", "Automatic password hashing", "A guarantee that a site is trustworthy"], correctAnswer: 0, explanation: "HTTPS uses TLS to protect the confidentiality and integrity of data in transit." },
      { questionText: "Where should production secrets such as database credentials be stored?", options: ["In protected deployment environment variables or a secrets manager", "In a public source file", "In a frontend bundle", "In a query string"], correctAnswer: 0, explanation: "Secrets should be managed outside source code and exposed only to the services that need them." },
      { questionText: "What does the HttpOnly cookie attribute do?", options: ["Prevents JavaScript from reading the cookie", "Encrypts the database", "Blocks all HTTP requests", "Makes a cookie permanent"], correctAnswer: 0, explanation: "HttpOnly prevents access to the cookie through document.cookie in browser scripts." },
      { questionText: "What is the principle of least privilege?", options: ["Give each account only the permissions it needs", "Give every user administrator access", "Disable authentication for internal routes", "Share one credential across services"], correctAnswer: 0, explanation: "Least privilege limits the damage that can result from an account or service being compromised." },
      { questionText: "What is a Content Security Policy primarily used for?", options: ["Restricting which sources can provide certain page resources", "Encrypting all database records", "Replacing HTTPS certificates", "Validating passwords on the server"], correctAnswer: 0, explanation: "CSP lets a site restrict resource sources and can help mitigate some injection attacks." },
      { questionText: "Why should server-side input validation be performed even when a browser validates a form?", options: ["Clients can be bypassed or modified", "HTML validation is always incorrect", "It makes requests faster", "It automatically encrypts form data"], correctAnswer: 0, explanation: "Client-side checks improve usability, but the server must validate untrusted requests itself." },
      { questionText: "Which cookie attribute restricts cookies from being sent in many cross-site request contexts?", options: ["SameSite", "Content-Type", "Accept", "Cache-Control"], correctAnswer: 0, explanation: "SameSite controls whether cookies are sent with cross-site requests; None requires Secure." },
    ],
  },
];

const legacyCategories = ["JavaScript", "TypeScript", "React.js", "Node.js", "MongoDB", "General Knowledge"];
const legacyTitles = legacyCategories.flatMap((category) =>
  ["Foundations", "Core Concepts", "Challenge"].map((suffix) => `${category} ${suffix}`),
);

async function seed(): Promise<void> {
  await connectDatabase();

  await Quiz.updateMany({ title: { $in: legacyTitles } }, { $set: { isActive: false } });

  for (const seedQuiz of quizSeeds) {
    const quiz = await Quiz.findOneAndUpdate(
      { title: seedQuiz.title },
      {
        $set: {
          title: seedQuiz.title,
          description: seedQuiz.description,
          category: seedQuiz.category,
          difficulty: "Medium",
          duration: 12,
          isActive: true,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
    if (!quiz) throw new Error(`Could not create or update seed quiz "${seedQuiz.title}".`);

    await Question.deleteMany({ quizId: quiz.id });
    const savedQuestions = await Question.insertMany(
      seedQuiz.questions.map((question) => ({ ...question, quizId: quiz.id, marks: 1 })),
    );
    quiz.questions = savedQuestions.map((question) => question._id);
    await quiz.save();
  }

  console.info(`Seeded ${quizSeeds.length} topic quizzes with 10 questions each.`);
  await mongoose.disconnect();
}

seed().catch(async (error: unknown) => {
  console.error("Quiz seeding failed:", error);
  await mongoose.disconnect();
  process.exitCode = 1;
});
