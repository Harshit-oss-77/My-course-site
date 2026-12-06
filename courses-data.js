/* ================================================================
   NovaEdge Academy — Full Curriculum Data
   3 ready-to-teach courses: Beginner / Intermediate / Advanced
   Each lesson has: title, duration, videoEmbedUrl (paste later),
   isFreePreview, content, takeaways[3], exercise.
   Each course ends with a 3-question quiz (correctIndex = 0-based).
   ================================================================ */

const coursesData = [

  /* ================================================================
     COURSE 1 — WEB DESIGN FUNDAMENTALS (Beginner)
     ================================================================ */
  {
    id: 'web-design-fundamentals',
    title: 'Web Design Fundamentals',
    tagline: 'Learn the principles, systems and tools behind clean, usable interfaces — and build a complete landing page in Figma.',
    category: 'Design',
    level: 'Beginner',
    duration: '6 weeks',
    price: 999,
    oldPrice: 2999,
    rating: 4.8,
    reviews: 640,
    gradient: 'from-violet-500 via-purple-500 to-fuchsia-500',
    icon: 'design',
    badge: 'Beginner Track',
    featured: true,
    totalLessons: 12,
    overview: 'Web Design Fundamentals is a hands-on introduction to the principles, systems and tools behind clean, usable interfaces. You will not just watch theory — you will build a complete landing page in Figma, starting from paper wireframes and finishing with a polished, presentable design. The course is deliberately tool-light: roughly 80% of what you learn transfers directly to any design tool or CSS framework, so you are learning design thinking, not software buttons.',
    targetAudience: 'Absolute beginners, career switchers, front-end developers who want to stop guessing at design decisions, and freelancers who need to deliver professional-looking layouts for clients.',
    learningOutcomes: [
      'Apply contrast, repetition, alignment and proximity to diagnose and fix weak layouts.',
      'Build a colour palette and type scale that hold up on real screens and pass accessibility checks.',
      'Lay out responsive pages using a 12-column grid, spacing tokens and mobile-first breakpoints.',
      'Design and present a complete landing page in Figma with a clear case-study narrative.'
    ],
    modules: [
      {
        title: 'Module 1 — Design Foundations That Actually Matter',
        lessons: [
          {
            title: 'How the Eye Scans a Page',
            duration: '8 min read',
            videoEmbedUrl: '',
            isFreePreview: true,
            content: `When a visitor lands on your page, they do not read — they scan. Within the first 50 milliseconds they form a judgement about credibility, and in the next few seconds their eye follows a predictable path.

On text-heavy pages that path usually resembles an F: a horizontal sweep across the top, a second shorter sweep, then a vertical scan down the left edge. On sparse marketing pages it often looks like a Z: top-left to top-right, diagonal down to bottom-left, then across to the primary call to action.

Designers exploit this by placing the most important element — usually a headline plus one action — where the eye lands first. Everything else is ranked. Ask yourself: if the user only reads three things on this page, which three should they be? Make those visually dominant through size, weight, colour or isolation, and push the rest down the hierarchy.

A practical test: screenshot your page and blur it heavily. The elements that still stand out are your real hierarchy. If your call to action disappears while a decorative stock photo remains sharp, you have a hierarchy bug. Fix the hierarchy first, then style.`,
            takeaways: [
              'Users scan in F or Z patterns — design for the scan, not for a linear read.',
              'Rank content before styling: decide the top three things, then make them dominant.',
              'The blur test reveals whether your visual hierarchy matches your content priorities.'
            ],
            exercise: 'Take a screenshot of any landing page you like. Blur it in an image editor until text is unreadable, then list the five elements that remain visible in order of prominence. Compare that order with what you believe the page owner intended.'
          },
          {
            title: 'The Four Principles: Contrast, Repetition, Alignment, Proximity',
            duration: '10 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Nearly every layout critique you will ever give or receive maps to four principles, often remembered as CRAP: contrast, repetition, alignment and proximity.

Contrast means difference that carries meaning. A primary button should look clearly different from a secondary one — not just a slightly different grey. Contrast can come from size, weight, colour or spacing. The rule: if two elements are different, make them very different; if they are the same, make them identical.

Repetition is consistency. The same button style, the same corner radius, the same heading treatment across pages. Repetition builds trust because the interface becomes predictable, and it reduces your decision count — you define a button once and reuse it.

Alignment creates invisible structure. Every element should visually connect to something else: a shared left edge, a centre line, a grid column. Random placement reads as carelessness even when users cannot explain why.

Proximity is grouping. Items that belong together sit close; unrelated items get space. A label sits closer to its input than to the previous field. A section heading sits closer to the content it introduces than to the section above it.

When a layout feels wrong, name the principle that is broken. That single habit turns vague opinions into fixes.`,
            takeaways: [
              'Contrast must be decisive — similar-but-not-identical reads as a mistake.',
              'Repetition of styles builds predictability and cuts design decisions.',
              'Proximity communicates relationships more strongly than borders or labels.'
            ],
            exercise: 'Find a form on any website. Measure or eyeball the vertical gaps between label-to-input, input-to-input, and section-to-section. Note where proximity is used well and where it confuses grouping.'
          },
          {
            title: 'Whitespace: The Most Underrated Design Tool',
            duration: '8 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Whitespace, or negative space, is the empty area around and between elements. Beginners treat it as wasted room; professionals treat it as the cheapest way to create elegance and clarity. There are two kinds: macro whitespace between major sections, and micro whitespace inside components — padding in buttons, line-height in paragraphs, the gap between an icon and its label.

Whitespace does three jobs. First, it groups: space separates, so more space around an element makes it feel like its own group. Second, it paces: generous line-height and paragraph spacing make long text easier to read. Third, it signals quality: consistent, ample spacing reads as calm and deliberate, while cramped layouts feel cheap.

A useful starting rule is the 8-point system: all spacing values are multiples of 8 (8, 16, 24, 32, 48, 64). This creates rhythm and prevents arbitrary numbers. For text, body line-height around 1.5 to 1.6, paragraph gaps of one full line, and section padding of at least 64px on desktop are safe defaults.

Watch for whitespace debt: if you keep adding elements without removing or spacing them, the page becomes noisy. The fix is usually subtraction, not compression.`,
            takeaways: [
              'Macro whitespace separates sections; micro whitespace makes components breathe.',
              'An 8-point spacing scale creates rhythm and removes arbitrary values.',
              'When a layout feels cluttered, remove or group elements before shrinking spacing.'
            ],
            exercise: 'Take your favourite section of any website and recreate its spacing values (padding, margins, line-height) in a document. Rebuild the same section with all spacing rounded to multiples of 8, then compare the two screenshots.'
          }
        ]
      },
      {
        title: 'Module 2 — Colour & Typography Systems',
        lessons: [
          {
            title: 'Building a Colour Palette That Works in Practice',
            duration: '12 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `A palette is not a mood board; it is a system of roles. Start by defining roles, not colours: background, surface, text primary, text secondary, border, primary action, secondary action, and semantic states (success, warning, error, info). Then choose hues for each role.

A reliable structure is the 60-30-10 split: roughly 60% of the visual area is a neutral base, 30% is a secondary tone, and 10% is the accent used for actions. Most premium interfaces are mostly neutral with a single confident accent. If everything is colourful, nothing stands out.

Build your ramp in HSL. Pick a base hue and generate steps by changing lightness in even increments from 50 to 900. Keep saturation moderate for large surfaces — highly saturated backgrounds fatigue the eye and hurt text contrast. Semantic colours should be recognisable: red for destructive, green for success, amber for caution. Never rely on colour alone to communicate state; pair it with an icon or a label.

Finally, test the palette on real screens: a hero, a form, a data table, an error state. A palette that looks beautiful in a swatch grid can collapse on a real form.`,
            takeaways: [
              'Define colour roles first, then choose hues for each role.',
              'The 60-30-10 rule keeps neutrals dominant and the accent meaningful.',
              'Always test colours on real components, not just swatches.'
            ],
            exercise: 'Build an 8-step neutral ramp plus one accent ramp in HSL. Apply it to a simple login form (background, input, label, button, error text) and check that every text-on-background pair is readable at a glance.'
          },
          {
            title: 'Type Scales and Pairing Fonts',
            duration: '10 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Typography carries most of your content, so it deserves a system. A type scale is a fixed set of sizes with a consistent ratio. Common ratios are 1.125 (subtle), 1.25 (balanced) and 1.333 (dramatic). Starting from a 16px body size and a 1.25 ratio gives roughly 16, 20, 25, 31, 39 and 49px — enough for body, small headings, section headings and hero text. Fewer sizes force clearer hierarchy.

Limit yourself to two typefaces: one for headings, one for body. Pair by contrast in style, not conflict in mood — a geometric sans heading with a humanist sans body works; two expressive display fonts fight each other. If you use a single family, lean on weight and size for hierarchy.

Set line-height by size: body text 1.5 to 1.6, headings 1.1 to 1.3. Keep line length, or measure, between 45 and 75 characters; on desktop that means a max-width around 65ch for paragraphs. Avoid pure black on white for long reading — a very dark grey reduces glare and eye strain.

Write your scale down as tokens (body, small, h3, h2, h1) and apply it everywhere. Consistency in type does more for perceived quality than any illustration.`,
            takeaways: [
              'Use a modular scale such as 1.25 instead of ad-hoc font sizes.',
              'Pair fonts by contrast in style, and keep it to two families maximum.',
              'Set line-height and measure per text block for comfortable reading.'
            ],
            exercise: 'Define a five-step type scale for a blog page in a document. Set size, weight, line-height and max-width for each step, then apply it to one paragraph and one heading in Figma or the browser.'
          },
          {
            title: 'Accessibility: Contrast Ratios and Readable Text',
            duration: '11 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Accessibility is not a compliance checkbox; it is a quality signal. Roughly 1 in 12 men has some form of colour vision deficiency, and low-contrast text is unreadable for many people in bright light. The WCAG minimums are practical targets: 4.5:1 for normal body text, 3:1 for large text (about 18.66px bold or 24px regular), and 3:1 for UI component boundaries and focus indicators.

Check every text and background pair with a contrast tool. Grey-on-white is the most common failure — placeholder text at #999 on white sits around 2.8:1 and fails. Light grey labels on coloured buttons often fail too. Fix by darkening the text or lightening the background; small changes move the ratio quickly.

Never encode meaning in colour alone. An error field should have an icon or message, not just a red border; a status should have a label, not just a green dot. Provide visible focus styles — removing outlines without a replacement breaks keyboard navigation.

Also: body text at 16px minimum, tappable targets of at least 44 by 44 pixels, and generous line-height. These choices help everyone, not just users with disabilities, and they make the whole interface feel more considered.`,
            takeaways: [
              'Target 4.5:1 for body text and 3:1 for large text and UI boundaries.',
              'Never communicate state with colour alone; pair it with text or icons.',
              'Keep visible focus states and 44px tap targets for keyboard and mobile users.'
            ],
            exercise: 'Audit one page you use daily. List every text-on-background pair and check its contrast ratio. Find at least two failures and write the exact colour change that fixes each one.'
          }
        ]
      },
      {
        title: 'Module 3 — Layout & Grids',
        lessons: [
          {
            title: 'The 12-Column Grid Explained',
            duration: '12 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `A grid is a shared skeleton that makes layouts feel intentional. The 12-column grid is the most common web default because 12 divides evenly by 2, 3, 4 and 6 — so you can build halves, thirds, quarters and sixths without awkward fractions.

A grid has four parts: columns, gutters (space between columns), margins (space at the edges) and a container max-width. A typical desktop setup is a 1200 to 1280px container, 24 to 32px gutters and 24px margins. For a landing page, a hero might span all 12 columns, a features row might be three blocks of 4 columns, and a pricing row another three blocks of 4 columns.

Use the grid as a guide, not a cage. Breaking the grid occasionally — a full-bleed image, an off-grid illustration — creates emphasis, but only if the rest of the page follows the grid. Too many exceptions and the structure disappears.

In Figma, create a frame with a layout grid, then design inside it. In CSS, use display grid with grid-template-columns set to repeat(12, 1fr) and a gap. Practise placing content at 4, 6, 8 and 12 column spans until the rhythm feels natural.`,
            takeaways: [
              '12 columns divide cleanly into halves, thirds, quarters and sixths.',
              'Define container width, gutters and margins before designing anything.',
              'Break the grid deliberately for emphasis, never by accident.'
            ],
            exercise: 'Rebuild a simple pricing section (one heading plus three cards) on a 12-column grid. Note the column span of each element and the gutter values you used.'
          },
          {
            title: 'Responsive Layout Patterns',
            duration: '11 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Responsive design means one design system that adapts to any screen. The practical approach is mobile-first: design the smallest screen first, then add complexity as space increases. This forces you to prioritise content, because mobile has no room for decoration.

Common breakpoints are around 640px for large phones, 768px for tablets, 1024px for small laptops and 1280px for desktops. These are guidelines, not laws — pick breakpoints where your layout actually breaks, not at device names.

The most useful patterns are stacking (multi-column rows become single columns on mobile), reflowing navigation (horizontal links become a hamburger menu), fluid grids (columns use percentages or fr units instead of fixed pixels), and content priority (hide or move secondary content on small screens, but never hide primary actions). Avoid fixed widths on containers and avoid horizontal scroll at all costs — test at 320px width.

Images need max-width of 100% and usually an aspect ratio to prevent layout shift. Text blocks should cap their measure even on wide screens, otherwise lines become impossible to track.`,
            takeaways: [
              'Design mobile-first so content priority is forced from the start.',
              'Choose breakpoints where the layout breaks, not by device name.',
              'Test at 320px width to eliminate horizontal overflow.'
            ],
            exercise: 'Take your pricing section from the previous exercise and sketch its mobile version. Decide what stacks, what reorders and what stays fixed, then mark where your breakpoints will go.'
          },
          {
            title: 'Spacing Systems and Design Tokens',
            duration: '10 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Consistency at scale comes from tokens — named values for spacing, colour, type and radius that you reuse instead of retyping. Instead of an arbitrary padding of 17px, you use a token like space-4 that equals 16px. When the system changes, you update the token, not a hundred frames.

Start with a spacing scale: 4, 8, 12, 16, 24, 32, 48, 64 and 96. Some designers use multiples of 4 for fine control, others multiples of 8 for stricter rhythm; pick one and stick to it. Then define component-level tokens: button padding, card padding, section spacing, input height. These map directly to CSS variables or Tailwind classes.

Tokens also encode decisions that are easy to forget: corner radii (4px for inputs, 12px for cards), border colours, shadow levels and focus-ring styles. A small, boring token set beats a large, inconsistent one.

The test of a good system: a new page can be built using only existing tokens, with no new values. If you keep inventing one-off values, your scale is missing a step — fix the scale, not the page.`,
            takeaways: [
              'Tokens replace ad-hoc values with named, reusable decisions.',
              'Use a single spacing scale (4- or 8-based) across the whole product.',
              'If new pages require new values, your scale has a gap — fix the scale.'
            ],
            exercise: 'List every spacing value used in your pricing section. Round them to a 4-point scale, create named tokens for the recurring ones, and document them in a small table.'
          }
        ]
      },
      {
        title: 'Module 4 — Designing a Real Landing Page',
        lessons: [
          {
            title: 'Wireframing Before Pixels',
            duration: '10 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Wireframes are low-fidelity layouts that solve structure before styling. They are intentionally ugly so stakeholders discuss content and flow instead of colours. Sketch on paper or in a simple tool using grey boxes, lines for text and circles for icons.

Start with a content inventory: what sections must exist? For a course landing page, a typical order is hero (headline plus call to action), social proof, problem and benefit, curriculum, instructor, testimonials, pricing, FAQ and final call to action. Then decide the primary action for the page — usually one button repeated in the hero, mid-page and near the end.

Draw three wireframe variants of the hero: one with the image on the right, one with a background image, one with no image at all. Compare them for clarity of the headline and call to action. Pick the one where the action is most obvious.

Annotate each block with its purpose in one sentence. If you cannot write the purpose, the block probably does not belong. Wireframes are the cheapest place to delete things.`,
            takeaways: [
              'Wireframes solve structure and content order before visual design.',
              'Every block should have a one-sentence purpose or be cut.',
              'Draw multiple hero variants and choose by clarity of the call to action.'
            ],
            exercise: 'Sketch a complete landing page wireframe on paper for a product you use, with annotations for each section purpose and a mark on the primary action.'
          },
          {
            title: 'Building the Hero Section in Figma',
            duration: '14 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `The hero is the most valuable real estate on the page. Start with the frame: 1440 by 900 desktop, a 12-column grid, 24px margins. Add the navigation as a simple row with a logo, links and a primary button.

Write the headline first, in plain text, before any styling. Good headlines are benefit-driven and specific: "Learn web design by building real projects" beats "Welcome to our platform". Keep it under 12 words. The subheadline adds one sentence of proof or detail. The primary call to action sits directly below with the strongest contrast on the page; a secondary action can sit beside it only if there is a genuinely different task.

Add one supporting visual: a product screenshot, an illustration or a short video preview. It should clarify the offer, not decorate it. Add trust elements near the action — student count, rating or a short testimonial — because they reduce hesitation exactly at the decision point.

Finally, check the mobile version: stack the text above the visual, keep the action visible above the fold, and reduce the headline size but keep it readable at 28 to 32px.`,
            takeaways: [
              'Write the headline before styling; specificity beats cleverness.',
              'One clear primary action with maximum contrast; secondary only for a real alternative.',
              'Trust signals near the call to action reduce decision friction.'
            ],
            exercise: 'Build a 1440 by 900 hero frame in Figma with navigation, headline, subheadline, two actions and a supporting visual. Then produce the 375px mobile version of the same hero.'
          },
          {
            title: 'Polishing, Prototyping and Presenting Your Work',
            duration: '12 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Polish is the difference between "a design" and "a portfolio piece". Do a consistency pass: check every corner radius, shadow, icon stroke weight and spacing value against your tokens. Align everything to the grid. Check colour contrast on every text pair. Look for orphans — single words on their own line, misaligned baselines, uneven card heights.

Then prototype the key flow: click the primary action, open a modal or navigate to a second frame. A simple prototype communicates intent far better than a static image. Add hover states for buttons and links.

Presentation matters as much as the design. Structure your case study as context (who this is for), problem (what was broken or missing), process (wireframes, iterations, decisions) and outcome (final screens plus measurable or qualitative results). Show at least one before-and-after comparison. Write in plain language and keep it short — five to eight screens with captions.

Save a clean export for your portfolio and a separate annotated version for interviews. Interviewers rarely ask what tool you used; they ask why you made each decision.`,
            takeaways: [
              'Run a consistency pass against your tokens before calling a design finished.',
              'Prototype at least one key interaction to show flow, not just screens.',
              'Present with context, problem, process and outcome — not just pretty screens.'
            ],
            exercise: 'Polish your landing page, build a three-click prototype (action, form, success state), and write a 150-word case study summary using the context, problem, process and outcome structure.'
          }
        ]
      }
    ],
    quiz: [
      {
        question: 'Which design principle is primarily about grouping related elements using space?',
        options: ['Contrast', 'Proximity', 'Repetition', 'Alignment'],
        correctIndex: 1
      },
      {
        question: 'What is the WCAG minimum contrast ratio for normal body text?',
        options: ['2:1', '3:1', '4.5:1', '7:1'],
        correctIndex: 2
      },
      {
        question: 'The 60-30-10 rule is used to plan which part of a design system?',
        options: ['Grid columns', 'Colour distribution', 'Type scale ratios', 'Spacing units'],
        correctIndex: 1
      }
    ]
  },

  /* ================================================================
     COURSE 2 — MODERN JAVASCRIPT & REACT (Intermediate)
     ================================================================ */
  {
    id: 'modern-js-react',
    title: 'Modern JavaScript & React',
    tagline: 'Go from "I know some JavaScript" to shipping a real, deployed React application.',
    category: 'Development',
    level: 'Intermediate',
    duration: '8 weeks',
    price: 1999,
    oldPrice: 4999,
    rating: 4.9,
    reviews: 1120,
    gradient: 'from-sky-500 via-blue-600 to-indigo-600',
    icon: 'code',
    badge: 'Bestseller',
    featured: true,
    totalLessons: 12,
    overview: 'This course takes you from "I know some JavaScript" to "I can build and ship a React app". You will write modern ES6+ code, understand how React renders, manage state and side effects with hooks, fetch and display real data, and deploy a finished project. Every module ends with code you keep, and by the final module you will have a deployed application you can show in interviews.',
    targetAudience: 'Front-end beginners with HTML and CSS basics, junior developers filling gaps in their JavaScript, designers who want to prototype in code, and backend developers moving into React.',
    learningOutcomes: [
      'Write modern JavaScript using let and const, modules, array methods and async/await.',
      'Build reusable React components with props, state and composition.',
      'Manage side effects, data fetching and loading/error states with hooks.',
      'Structure, test and deploy a production-ready React application.'
    ],
    modules: [
      {
        title: 'Module 1 — Modern JavaScript Refresher',
        lessons: [
          {
            title: 'Let, Const and Scope',
            duration: '9 min read',
            videoEmbedUrl: '',
            isFreePreview: true,
            content: `Before React makes sense, scope must make sense. The old var keyword is function-scoped and hoisted; let and const are block-scoped and live in a temporal dead zone until their declaration line executes. In practice: use const by default, let only when you must reassign, and avoid var entirely in new code.

Block scope means a variable declared inside curly braces — an if block, a loop, a function — does not leak outside. This is why let fixed the classic loop bug. With var, all callbacks in a loop share one variable; with let, each iteration gets its own binding.

Example: a loop that logs the counter after a short delay.
for (let i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); }
This prints 0, 1, 2. Change let to var and it prints 3, 3, 3.

const prevents reassignment of the binding, not mutation of the value. A const array can still be pushed to; a const object can still have properties changed. That is fine and common — const signals "this name will not point somewhere else".

Hoisting matters when reading older code: function declarations are hoisted, but let and const are not initialised until execution reaches them, so accessing them early throws a ReferenceError.`,
            takeaways: [
              'Default to const, use let only for reassignment, and avoid var.',
              'let and const are block-scoped, which fixes loop closure bugs.',
              'const prevents rebinding, not mutation of objects or arrays.'
            ],
            exercise: 'Convert a function that uses var inside a loop with a setTimeout callback to use let, and observe the output change. Then try mutating a const object and a const array to confirm what is and is not allowed.'
          },
          {
            title: 'Array Methods: map, filter and reduce',
            duration: '11 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `React renders lists, transforms data and filters results constantly, and it does all of that with array methods. Master three and you will write dramatically cleaner code.

map transforms each element and returns a new array of the same length:
const prices = [999, 1999, 2999];
const withTax = prices.map(p => Math.round(p * 1.18));
This produces [1179, 2359, 3539].

filter returns a new array containing only the elements that pass a test:
const courses = [{ level: 'Beginner' }, { level: 'Advanced' }];
const beginner = courses.filter(c => c.level === 'Beginner');

reduce folds an array into a single value — a number, an object or a string:
const total = prices.reduce((sum, p) => sum + p, 0);
This returns 5997. Always pass the starting accumulator as the second argument; forgetting it is the most common reduce bug.

These methods do not mutate the original array. They return new arrays, and that immutability is exactly what React relies on to detect changes. Watch for map without a return statement inside braces, which silently produces an array of undefined values.`,
            takeaways: [
              'map transforms, filter selects and reduce aggregates — all return new values.',
              'Always pass the initial accumulator to reduce.',
              'Immutable transformations are the foundation of React rendering.'
            ],
            exercise: 'Given an array of course objects with price and level, use only map, filter and reduce to produce: an array of titles for beginner courses, the total price of advanced courses, and the count of courses under 2000.'
          },
          {
            title: 'Async JavaScript: Promises and Async/Await',
            duration: '12 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Network requests are asynchronous. A Promise represents a future value with three states: pending, fulfilled and rejected. You consume it with then and catch, or, more readably, with async and await.

The async keyword marks a function as returning a Promise; await pauses that function until the Promise settles. It does not block the whole program — other code keeps running.

A safe fetch looks like this:
async function loadCourses() {
  try {
    const res = await fetch('/api/courses');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } catch (err) {
    console.error('Failed to load courses', err);
    throw err;
  }
}

Three habits prevent most bugs. First, check res.ok, because fetch only rejects on network failure, not on 404 or 500. Second, wrap awaits in try and catch, and either handle or rethrow. Third, use Promise.all for independent requests instead of awaiting them one after another, which adds latency.

Sequential awaits create waterfalls. Parallel awaits do not. If one request genuinely depends on another, keep them sequential.`,
            takeaways: [
              'fetch does not reject on HTTP errors — check res.ok yourself.',
              'Use try and catch around awaits and handle or rethrow errors.',
              'Use Promise.all for independent requests to avoid waterfall latency.'
            ],
            exercise: 'Write an async function that fetches a list of courses from a public API, filters them by category, and returns the titles. Log a friendly error if the request fails.'
          }
        ]
      },
      {
        title: 'Module 2 — React Fundamentals',
        lessons: [
          {
            title: 'Components, JSX and the Virtual DOM',
            duration: '10 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `React models the UI as a tree of components — functions that return JSX. JSX looks like HTML but compiles into function calls. It lets you embed JavaScript expressions inside curly braces.

A minimal component:
function CourseCard({ title, price }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>Rs. {price.toLocaleString('en-IN')}</p>
    </article>
  );
}

React keeps a lightweight tree in memory, the virtual DOM, and compares it with the previous version whenever state changes. It then updates only the parts of the real DOM that differ. That reconciliation is why you describe what the UI should look like for a given state, and React works out the how.

Rules of JSX: return a single root element (wrap siblings in a fragment), close every tag, use className instead of class, use htmlFor instead of for, and put expressions — not statements like if — inside braces. For conditionals, use ternaries or the logical and operator.

Component names must start with a capital letter; lowercase names are treated as HTML tags. Keep components small and focused — if one is longer than about 150 lines, split it.`,
            takeaways: [
              'A component is a function returning JSX; React reconciles changes via the virtual DOM.',
              'JSX rules: one root, className, htmlFor, expressions in braces.',
              'Capitalise component names so JSX treats them as components, not tags.'
            ],
            exercise: 'Build a CourseCard component that receives title, level, price and isFreePreview, and renders a badge only when isFreePreview is true. Render three cards from an array.'
          },
          {
            title: 'Props and Component Composition',
            duration: '11 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Props are read-only inputs passed from parent to child. They make components reusable and testable. Destructure them in the function signature for readability, and give defaults for optional values.

function Badge({ label, tone = 'neutral' }) {
  const tones = { neutral: 'bg-slate-100', success: 'bg-emerald-100' };
  return <span className={'badge ' + tones[tone]}>{label}</span>;
}

Composition is the alternative to inheritance. Instead of a dozen boolean props, pass content as children or as named slots. A Card component that renders whatever you put inside it is more flexible than one with a showHeader, showFooter and showImage prop.

A common mistake is prop drilling — passing data through many layers that do not use it. For one or two levels it is fine; for deep trees, React Context or a small state library is cleaner.

Keep props intentional: a component with fifteen props is usually doing too much, so split it. Never mutate props. If a child needs to change something, it should call a callback prop provided by the parent. That pattern is called lifting state up.`,
            takeaways: [
              'Props are read-only; destructure them and use defaults for optional values.',
              'Prefer composition with children over many boolean props.',
              'Lift state to the closest common parent and pass callbacks down.'
            ],
            exercise: 'Create a Card component that accepts a title and arbitrary children. Use it to wrap three different pieces of content without adding any new props.'
          },
          {
            title: 'State with useState',
            duration: '12 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `State is data that changes over time and should trigger a re-render. The useState hook returns a pair: the current value and a setter function.

const [count, setCount] = useState(0);

Two forms of update exist:
setCount(count + 1);          // uses the value from this render
setCount(prev => prev + 1);   // uses the latest value

Always use the updater function when the next state depends on the previous one. React batches updates inside event handlers, so calling setCount(count + 1) twice increments by one, not two.

Never mutate state directly. For objects and arrays, create new references:
setCourses([...courses, newCourse]);
setUser({ ...user, name: 'Priya' });

Mutating in place, for example with courses.push, changes the data but not the reference, so React may skip the re-render. This is the single most common React bug for beginners.

State should live as low as possible but as high as necessary. If two siblings need the same data, lift it to their parent. If a value can be derived from existing state or props, do not store it — compute it during render to avoid synchronisation bugs.`,
            takeaways: [
              'Use the updater form when new state depends on previous state.',
              'Always create new objects and arrays — never mutate state in place.',
              'Derive values during render instead of storing redundant state.'
            ],
            exercise: 'Build a counter with increment, decrement and reset buttons, plus a step input. Then build a wishlist that appends courses immutably and removes them by id.'
          }
        ]
      },
      {
        title: 'Module 3 — Hooks & Side Effects',
        lessons: [
          {
            title: 'useEffect and the Dependency Array',
            duration: '12 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `useEffect runs code after render — for side effects such as subscriptions, timers, DOM APIs and data fetching. It takes a function and a dependency array.

A timer with cleanup:
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}, []);

The dependency array controls when the effect runs. An empty array runs once after mount. An array with values runs after mount and whenever any of those values changes. Omitting the array runs after every render, which is rarely what you want.

Return a cleanup function to undo the effect: clear intervals, cancel requests, remove listeners. Without cleanup you leak memory and cause state updates on unmounted components.

Rules: effects run after paint, so do not use them to compute values needed during render — derive those directly. Do not use effects to copy props into state; that creates loops. In development with React 18 StrictMode, effects run twice to surface missing cleanup, which is expected and not a bug.

If an effect fetches data, include the request parameters in the dependency array and use an AbortController to cancel stale requests.`,
            takeaways: [
              'Dependency array: empty means once, with deps means on change, omitted means every render.',
              'Always return cleanup for timers, listeners and subscriptions.',
              'Do not use effects for derived values or prop-to-state syncing.'
            ],
            exercise: 'Build a component with a seconds-on-page timer that starts on mount, cleans up on unmount, and resets when a restart button is clicked through state in the dependency array.'
          },
          {
            title: 'Fetching Data and Handling Loading/Error States',
            duration: '12 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Real apps have three UI states for any async data: loading, error and success. Model them explicitly instead of guessing with booleans.

const [status, setStatus] = useState('loading'); // loading, error or success
const [data, setData] = useState([]);

Inside the effect, create an AbortController, set status to loading, fetch, check res.ok, store the JSON, then set status to success. In the catch block, ignore AbortError and set status to error. In cleanup, call ctrl.abort().

Render each state clearly: a skeleton or spinner for loading, a friendly message and retry button for error, and the content for success. Never show a blank screen — users cannot tell a slow network from a broken app.

AbortController prevents race conditions when the user navigates or changes filters quickly. The stale request is cancelled and its result is ignored, so older responses cannot overwrite newer ones.

Keep fetch logic out of components when possible. Extract it into a custom hook or an API module so it can be tested and reused across screens. Components should render states, not manage network plumbing.`,
            takeaways: [
              'Model loading, error and success as explicit states.',
              'Use AbortController to cancel stale requests and avoid race conditions.',
              'Extract fetching into hooks or modules for reuse and testing.'
            ],
            exercise: 'Build a component that fetches a public course list, shows a skeleton while loading, an error card with a retry button on failure, and the list on success. Test it by toggling your network offline.'
          },
          {
            title: 'Custom Hooks and Code Reuse',
            duration: '11 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `A custom hook is a function whose name starts with use and that calls other hooks. It lets you share stateful logic without changing component structure or using render props.

A small example: useLocalStorage stores state in the browser and keeps it in sync.
function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initial;
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}

Components stay clean: const [wishlist, setWishlist] = useLocalStorage('wishlist', []);

Good custom hooks are focused and return a small API, usually a value and some actions. A useFetch hook might return data, status, error and refetch. Avoid hooks that do too much; compose smaller hooks instead.

The rules of hooks still apply: call them at the top level, never inside conditions or loops, and only from components or other hooks. React relies on call order between renders, so conditional hooks break everything.

Before writing a reusable component, ask whether the logic itself could be a hook. Often that is the cleaner abstraction.`,
            takeaways: [
              'Custom hooks share logic, not UI, and are named useSomething.',
              'Keep hooks focused and compose small hooks rather than building monoliths.',
              'Hook rules: top level only, inside components or other hooks.'
            ],
            exercise: 'Extract the data-fetching logic from the previous lesson into a useFetch(url) hook returning data, status, error and refetch. Use it in two different components.'
          }
        ]
      },
      {
        title: 'Module 4 — Building & Shipping an App',
        lessons: [
          {
            title: 'Project Structure and Routing',
            duration: '10 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `A predictable structure saves hours. A common React layout puts reusable UI in a components folder, domain features in a features folder, custom hooks in hooks, API clients and helpers in lib, and route-level components in pages.

Keep route components thin. They compose features and layout; business logic lives in hooks and feature modules. If a page component is doing data fetching, validation and rendering, it is doing too much.

For routing, React Router is the default. Use createBrowserRouter with route objects, an Outlet for nested layouts, and Link instead of an anchor tag to avoid full page reloads. Use URL parameters for resources, such as courses followed by an id, and query strings for filters. Read them with useParams and useSearchParams so state stays shareable and survives refresh.

Protect routes with a wrapper component that checks authentication and redirects with Navigate. Handle unknown URLs with a catch-all route that renders a friendly 404 page.

Keep all route definitions in one file so the information architecture of the app is visible at a glance.`,
            takeaways: [
              'Organise by feature and keep page components thin.',
              'Use React Router links and params for shareable, reload-free navigation.',
              'Centralise route definitions and add a catch-all 404 route.'
            ],
            exercise: 'Set up a three-route app (Home, Courses, Course Detail) with a shared layout, a catch-all 404, and a category filter stored in the query string.'
          },
          {
            title: 'Forms and Controlled Inputs',
            duration: '12 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `A controlled input stores its value in React state. The input's value prop comes from state and its onChange handler updates that state. This gives you instant access to the value for validation and conditional UI.

const [form, setForm] = useState({ name: '', email: '' });
<input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />

For multi-field forms, use a single state object and update immutably with a computed key. That keeps the number of hooks small and makes resetting trivial.

Validate on blur and on submit, not on every keystroke, which feels aggressive. Show errors next to their field, and add aria-invalid and aria-describedby so screen readers announce them. Disable the submit button only when you can explain why; otherwise let users submit and show errors.

On submit, call preventDefault, validate, set a submitting state, then send. Show a loading state on the button and a success message afterwards.

Every input needs a label tied with htmlFor, and the whole form must be operable with a keyboard alone. Forms are where accessibility failures are most visible and most costly.`,
            takeaways: [
              'Controlled inputs keep form values in React state for easy validation.',
              'Validate on blur and submit, and show inline, accessible errors.',
              'Use a single state object for multi-field forms and update immutably.'
            ],
            exercise: 'Build a two-field enrollment form with name and email, inline validation, a submit button that enables only when valid, and a success state. Test it with the keyboard only.'
          },
          {
            title: 'Building, Testing and Deploying',
            duration: '11 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Shipping is a skill. Start with a production build: the build script with Vite outputs static assets into a dist folder. Preview it locally and check for console errors and missing environment variables.

Environment variables: Vite exposes only variables prefixed with VITE_ to the client. Never put secrets in client code — anything shipped to the browser is public. API keys belong on a server or a serverless function.

Deploy static builds to Vercel, Netlify or Cloudflare Pages. Connect the repository, set the build command and output directory, and every push gets a preview URL. For a single-page app, configure a rewrite so all routes serve index.html; otherwise deep links return 404 on refresh.

Testing: start with the highest-value tests. Use Vitest for pure logic such as formatters and reducers, and React Testing Library for component behaviour — user clicks, text appears, form submits. Test behaviour, not implementation details.

Before launch: run Lighthouse, add meta tags and a favicon, set up error monitoring, and open the site on a real phone.`,
            takeaways: [
              'The production build outputs static files; only VITE_ prefixed variables reach the browser.',
              'Configure SPA rewrites so deep links do not 404.',
              'Test logic with Vitest and behaviour with React Testing Library.'
            ],
            exercise: 'Deploy your app to Vercel or Netlify, add a rewrite for SPA routing, and write two tests: one for a price formatter and one for a form submission flow.'
          }
        ]
      }
    ],
    quiz: [
      {
        question: 'Which array method returns a new array with each element transformed?',
        options: ['filter', 'reduce', 'map', 'find'],
        correctIndex: 2
      },
      {
        question: 'An empty dependency array in useEffect means the effect runs:',
        options: ['After every render', 'Only once after mount', 'Never', 'Only when props change'],
        correctIndex: 1
      },
      {
        question: 'Why must you avoid mutating state directly in React?',
        options: [
          'It causes a syntax error',
          'It is always slower',
          'React compares references and may skip the re-render',
          'It breaks TypeScript'
        ],
        correctIndex: 2
      }
    ]
  },

  /* ================================================================
     COURSE 3 — FULL-STACK ARCHITECTURE & SYSTEM DESIGN (Advanced)
     ================================================================ */
  {
    id: 'fullstack-architecture',
    title: 'Full-Stack Architecture & System Design',
    tagline: 'Design systems that survive real traffic, real failures and real growth — with trade-offs, not buzzwords.',
    category: 'Architecture',
    level: 'Advanced',
    duration: '10 weeks',
    price: 2999,
    oldPrice: 7999,
    rating: 4.8,
    reviews: 520,
    gradient: 'from-emerald-400 via-teal-500 to-cyan-600',
    icon: 'code',
    badge: 'Advanced',
    featured: false,
    totalLessons: 12,
    overview: 'This course is for developers who can build features and now need to design systems that survive real traffic, real failures and real growth. You will work through API contracts, data modelling, caching, queues, scaling and operations using practical patterns and trade-off reasoning. Every lesson ends with a design exercise modelled on real production scenarios.',
    targetAudience: 'Mid-level and senior developers, tech leads, backend engineers moving into architecture, and full-stack developers preparing for senior design interviews.',
    learningOutcomes: [
      'Design REST, RPC and GraphQL APIs with correct versioning, pagination and idempotency.',
      'Model relational and NoSQL data, and reason about consistency and transactions.',
      'Apply caching, queues and horizontal scaling patterns to real bottlenecks.',
      'Operate systems with observability, graceful degradation and safe deployment strategies.'
    ],
    modules: [
      {
        title: 'Module 1 — API Architecture',
        lessons: [
          {
            title: 'REST vs RPC vs GraphQL: Choosing the Right Contract',
            duration: '13 min read',
            videoEmbedUrl: '',
            isFreePreview: true,
            content: `The API style you choose shapes your clients, your tooling and your team workflow.

REST models resources with HTTP verbs: GET /courses, POST /enrollments, PATCH /courses/42. It is cacheable, familiar and great for CRUD and public APIs. Its weakness is over-fetching and chatty clients — one screen may need five calls.

RPC-style APIs such as gRPC, JSON-RPC or tRPC model actions: enrollStudent(courseId, userId). They are compact, strongly typed especially in gRPC, and excellent for internal service-to-service calls and high-performance systems.

GraphQL models a graph and lets the client ask for exactly the fields it needs in a single request. It shines for diverse clients — web, mobile, TV — with different data needs, and for aggregating multiple services. The cost is complexity: query depth limits, N+1 resolver problems, harder caching and per-field authorisation.

In practice many systems mix styles: REST or GraphQL at the edge, gRPC internally. Choose by client needs and team maturity, not fashion. If your clients are simple CRUD screens and your team is small, REST is usually the right answer. If a single screen needs data from many services, GraphQL reduces round trips. Write the trade-off down before you commit.`,
            takeaways: [
              'REST for resource CRUD, RPC for actions and internal calls, GraphQL for flexible client-driven data needs.',
              'Each style trades simplicity against flexibility and cacheability.',
              'Mix styles across edge and internal layers only when it genuinely helps.'
            ],
            exercise: 'Take an e-learning platform with three clients (web, mobile, admin). Sketch which API style you would use at the edge and why, and identify where an internal RPC call would reduce latency.'
          },
          {
            title: 'Versioning, Pagination and Idempotency',
            duration: '14 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Three details separate hobby APIs from production APIs.

Versioning: introduce breaking changes only under a new version. URL versioning, such as /v1/courses, is explicit and easy to route; header versioning is cleaner but harder to debug. Additive changes — new optional fields, new endpoints — do not need a version. Never change the meaning of an existing field. Deprecate with Sunset headers and a migration window.

Pagination: offset pagination with page and limit is simple but drifts when items are inserted or deleted, and it gets slow deep into large tables. Cursor pagination with an opaque after token encodes a position and stays stable; it is the default for feeds and large datasets. Always return a next_cursor and cap the limit server-side.

Idempotency: network retries happen. A POST /payments that is retried twice must not charge twice. Use an Idempotency-Key header generated by the client; the server stores the key and returns the original response for repeats within a window. Make the operation itself safe where possible, using upserts, unique constraints and single-transition state changes such as PENDING to PAID only once.

These three decisions are cheap now and extremely expensive to retrofit later.`,
            takeaways: [
              'Version only for breaking changes; additive changes are safe.',
              'Prefer cursor pagination for large or changing datasets.',
              'Idempotency keys plus unique constraints make retries safe.'
            ],
            exercise: 'Design the endpoint for enrolling a student. Specify request fields, response codes, how you prevent duplicate enrollment, and whether pagination or versioning applies.'
          },
          {
            title: 'Rate Limiting and Auth at Scale',
            duration: '13 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Rate limiting protects availability and fairness. Common algorithms include fixed window, which is simple but bursty at boundaries; sliding window, which is smoother; token bucket, which allows bursts up to a limit and refills over time; and leaky bucket, which smooths output. For public APIs, token bucket per API key is a good default. For login endpoints, a stricter sliding window per IP and per account prevents credential stuffing.

Return 429 Too Many Requests with Retry-After and rate-limit headers showing limit, remaining and reset. Apply limits at the edge — CDN or WAF — and again at the service for defence in depth.

Authentication: sessions with server-side storage are simple to revoke. JWTs are stateless and scale well, but revocation is hard. A common pattern is a short-lived access token of 5 to 15 minutes plus a refresh token stored in an HttpOnly, Secure, SameSite cookie. Never store long-lived tokens in localStorage where cross-site scripting can read them.

Authorisation belongs in the service, not only at the gateway. Use role-based or attribute-based checks at the resource level, and log denied attempts. For third-party access, use OAuth 2.0 with scoped tokens instead of sharing credentials.`,
            takeaways: [
              'Choose the rate-limit algorithm by traffic shape; token bucket is a solid default.',
              'Return 429 with Retry-After and rate-limit headers.',
              'Short-lived access tokens plus refresh cookies are safer than long-lived tokens in storage.'
            ],
            exercise: 'Design login protection for a course platform: choose limits per IP and per account, define the response headers, and explain where tokens are stored and why.'
          }
        ]
      },
      {
        title: 'Module 2 — Data Modeling & Storage',
        lessons: [
          {
            title: 'Relational Modeling and Normalization Trade-offs',
            duration: '13 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Relational databases model entities and relationships with tables, keys and constraints. Normalisation reduces duplication: first normal form removes repeating groups, second removes partial dependencies, third removes transitive dependencies. In practice, aim for third normal form for transactional data, because it prevents update anomalies where the same fact lives in two places and drifts.

Strict normalisation can make reads expensive, requiring many joins. Denormalisation deliberately duplicates data to speed reads, for example copying a course title into enrollments or storing a materialised total_students count. The cost is write complexity: you must update every copy consistently, ideally within a transaction or via a background job.

Model around access patterns. Ask what the top five queries are. If a page needs a course with its modules and lessons, a few joins are fine at small scale; at high read volume, consider a read model or a cache.

Use constraints aggressively: foreign keys, unique indexes and check constraints catch bugs early. Add indexes for real query patterns, not speculatively, because every index slows writes. Run EXPLAIN ANALYZE before and after adding one to confirm the improvement.`,
            takeaways: [
              'Normalise transactional data to third normal form to avoid update anomalies.',
              'Denormalise deliberately for read performance and own the consistency cost.',
              'Model from access patterns and add indexes only for real queries.'
            ],
            exercise: 'Model courses, modules, lessons and enrollments. Write the five queries your app will run most, then decide which fields to denormalise and which indexes to add.'
          },
          {
            title: 'NoSQL Patterns: Documents, Key-Value and Wide Column',
            duration: '13 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `NoSQL is a family of trade-offs, not a single technology.

Document stores such as MongoDB or Firestore keep JSON-like objects. They excel when an aggregate is read and written as a unit — a course with its modules embedded. The danger is unbounded arrays: a document has a size limit and updating one large document locks it. Embed what you always read together and that is bounded; reference what grows without limit or is shared.

Key-value stores such as Redis or DynamoDB in key-value mode give constant-time access by key. They are perfect for sessions, feature flags, counters and caches. They are poor for ad-hoc queries and joins; you must design every access path up front.

Wide-column stores such as Cassandra or Bigtable are built for massive write throughput and time-series data. Query flexibility is sacrificed for scale: you design tables per query, often duplicating data across tables.

The universal NoSQL rule: know your queries before you model. There are no joins to save you. If access patterns are unknown and evolving, a relational database is usually safer. If you have a small number of very high-volume patterns, a specialised store can be dramatically better.`,
            takeaways: [
              'Embed bounded, co-read data; reference unbounded or shared data.',
              'Key-value stores require designing every access path upfront.',
              'NoSQL trades query flexibility for scale — know your queries first.'
            ],
            exercise: 'Redesign the course aggregate as a document. Decide what is embedded and what is referenced, and explain how you would handle a course with 500 lessons.'
          },
          {
            title: 'Transactions, Consistency and the CAP Theorem in Practice',
            duration: '14 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `A transaction groups operations into an all-or-nothing unit. ACID — atomicity, consistency, isolation and durability — is the relational guarantee. Isolation levels are a dial: read committed avoids dirty reads; repeatable read prevents non-repeatable reads; serialisable prevents phantoms but reduces concurrency. Most systems default to read committed; raise isolation only where correctness demands it.

CAP says a distributed system under a network partition must choose between consistency and availability. In practice partitions are rare, so the more useful framing is PACELC: even without a partition, you still trade latency against consistency. Strong consistency costs coordination and latency; eventual consistency is fast but reads may be stale.

For a course platform, enrollment and payment must be strongly consistent — use a transaction and a unique constraint. A course view counter or a recently viewed list can be eventually consistent. A common production pattern is the outbox pattern: write the business change and an event in one transaction, then publish the event asynchronously.

Distributed transactions such as two-phase commit are possible but fragile at scale. Prefer sagas — a sequence of local transactions with compensating actions — and design every step to be idempotent.`,
            takeaways: [
              'Choose the lowest isolation level that keeps your data correct.',
              'Reserve strong consistency for money and enrollment; use eventual consistency for counters and feeds.',
              'Prefer the outbox pattern and sagas over distributed transactions.'
            ],
            exercise: 'For the flow enroll plus charge payment, specify transaction boundaries, the compensating actions if payment fails after enrollment, and which parts can be eventually consistent.'
          }
        ]
      },
      {
        title: 'Module 3 — Scaling & Performance',
        lessons: [
          {
            title: 'Caching Layers: CDN, Redis and Application Cache',
            duration: '13 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Caching is the highest-leverage performance tool, but it introduces staleness. Layer caches by distance from the user: browser cache, CDN edge, application in-memory cache, distributed cache such as Redis, and the database's own cache.

Static assets get long-lived, immutable caching with content-hashed filenames such as app.9f3c2.js. HTML and API responses need shorter TTLs and validation with ETag and If-None-Match. Use Cache-Control public with max-age for shared content and private for user-specific responses.

The cache-aside pattern is the default: read from the cache; on a miss, load from the database and then populate the cache. Writes should update the database first, then invalidate or update the cache. Invalidation is the hard part — prefer short TTLs plus event-driven invalidation over complex dependency graphs.

Redis is the default distributed cache: strings, hashes, sorted sets and TTLs. Watch for stampedes when a hot key expires; use a lock or stale-while-revalidate. Never cache per-user sensitive data in a shared cache without a user-scoped key.`,
            takeaways: [
              'Layer caches from browser to database and set TTLs by freshness needs.',
              'Cache-aside plus invalidation is the default pattern; prefer short TTLs.',
              'Prevent stampedes on hot keys with locks or stale-while-revalidate.'
            ],
            exercise: 'Design caching for a course catalogue page: CDN TTLs for assets and API, Redis keys and TTLs, and the exact invalidation flow when an instructor edits a course.'
          },
          {
            title: 'Queues, Workers and Async Processing',
            duration: '12 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Some work should not happen inside the request. Sending emails, generating certificates, transcoding video and syncing analytics should all be asynchronous. A queue decouples the producer — usually your API — from the consumer, a worker.

The pattern: the API writes a job record and publishes a message. Workers receive or poll the message, process it, and acknowledge on success. If processing fails, retry with exponential backoff and jitter; after a set number of attempts, move the message to a dead-letter queue for inspection.

Workers must be idempotent, because the same message may be delivered twice. Store a processed message ID or use an idempotency key. Ordering is not guaranteed in most queues; if order matters, partition by a key such as course_id so related messages land in the same partition.

Choose a queue by guarantees. SQS is simple and scalable, RabbitMQ offers flexible routing, and Kafka is a durable log for event streaming and replay. For most CRUD apps, a managed queue plus a worker service is enough.

Monitor queue depth, the age of the oldest message and failure rate. These three metrics are your earliest warning of trouble.`,
            takeaways: [
              'Keep request paths fast; move emails, certificates and media to workers.',
              'Consumers must be idempotent and use retries with backoff plus a dead-letter queue.',
              'Partition by key when ordering matters.'
            ],
            exercise: 'Design the certificate-generation flow: what the API writes, the queue message schema, the worker steps, the retry policy, and how duplicates are prevented.'
          },
          {
            title: 'Horizontal Scaling, Load Balancing and Stateless Services',
            duration: '12 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Vertical scaling adds power to one machine; horizontal scaling adds machines. Horizontal scaling is how systems grow past a single box, but it demands stateless services.

Statelessness means any instance can handle any request. Session data belongs in Redis or a signed cookie, not in server memory. Uploaded files go to object storage rather than local disk. In-memory caches must be treated as disposable. Once services are stateless, a load balancer can distribute traffic round-robin or by least connections, health-check instances, and remove unhealthy ones.

Health checks matter. A liveness check tells the orchestrator to restart a hung instance; a readiness check tells the balancer to stop sending traffic during startup or shutdown. Graceful shutdown means finishing in-flight requests before exiting.

The database is usually the next bottleneck. Read replicas offload reads, connection pooling prevents connection storms, and sharding splits data by key but adds routing and cross-shard query complexity. Before sharding, exhaust indexing, caching and query tuning — they are far cheaper and solve most problems.`,
            takeaways: [
              'Horizontal scaling requires stateless services and externalised sessions and files.',
              'Use liveness and readiness checks plus graceful shutdown.',
              'Fix queries and caching before reaching for sharding.'
            ],
            exercise: 'Take a monolith serving course pages and plan its scale-out: which state moves where (sessions, uploads, cache), the load-balancing strategy, and the health-check endpoints.'
          }
        ]
      },
      {
        title: 'Module 4 — Reliability & Operations',
        lessons: [
          {
            title: 'Observability: Logs, Metrics and Traces',
            duration: '13 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `You cannot fix what you cannot see. Observability rests on three pillars: logs (discrete events), metrics (aggregated numbers over time) and traces (the path of one request across services).

Logs should be structured JSON with a request ID, a hashed user ID where needed, route, status, latency and error details. Centralise them and set retention by value. Never log secrets, tokens or full card numbers.

Metrics should track the four golden signals: latency at p50, p95 and p99; traffic in requests per second; errors by status; and saturation of CPU, memory, queue depth and database connections. Percentiles matter more than averages, because p99 latency is what your slowest users feel.

Traces propagate a trace ID across services using OpenTelemetry, so a slow page can be broken into spans: database query, cache lookup, downstream call. Sampling keeps cost sane.

Define SLOs, for example 99.9 percent of course pages under 400 milliseconds, and alert on error-budget burn rather than individual errors. Dashboards are for diagnosis; alerts are for waking humans up.`,
            takeaways: [
              'Logs, metrics and traces answer different questions; use all three.',
              'Track golden signals and percentiles, not just averages.',
              'Set SLOs and alert on error-budget burn, not raw noise.'
            ],
            exercise: 'Instrument a simple course-detail endpoint: define the structured log fields, the three metrics you would graph, and the spans you would expect in a trace.'
          },
          {
            title: 'Failure Modes and Graceful Degradation',
            duration: '13 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Every dependency will fail eventually. Good systems fail partially, not totally.

Timeouts: every network call needs one. A missing timeout turns one slow dependency into a cascading outage. Set timeouts shorter than the caller's timeout and propagate deadlines through the call chain.

Retries: retry only idempotent operations, with exponential backoff and jitter to avoid thundering herds. Cap attempts and use a circuit breaker: after a set number of consecutive failures, stop calling the dependency for a cooldown, then probe with a single request. This prevents wasted work and protects the failing service.

Bulkheads isolate resources — separate connection pools per dependency so one slow service cannot exhaust everything.

Graceful degradation: when recommendations fail, show the course anyway; when the payment provider is down, queue the attempt and email the user rather than throwing a 500. Define fallbacks per feature and test them with chaos drills.

Beware retry storms and cache avalanches. Both are self-inflicted outages, and both are preventable with observability, circuit breakers and jitter.`,
            takeaways: [
              'Every remote call needs a timeout shorter than its caller deadline.',
              'Retry only idempotent operations with backoff and jitter; use circuit breakers.',
              'Design explicit fallbacks per feature and test them.'
            ],
            exercise: 'For a course-detail page depending on catalogue, reviews and recommendations, write the timeout, retry and fallback policy for each dependency.'
          },
          {
            title: 'Deployment Strategies and Zero-Downtime Releases',
            duration: '12 min read',
            videoEmbedUrl: '',
            isFreePreview: false,
            content: `Deployments should be boring. The goal is to release small, reversible changes without downtime.

Blue/green: keep two identical environments, deploy to the idle one, test it, then switch traffic at the load balancer. Rollback is just a traffic switch. The cost is double infrastructure during the deploy.

Canary: send 1 to 5 percent of traffic to the new version, watch error rate and latency for a defined window, then ramp to 100 percent or roll back automatically. Canaries catch real-world issues early and cheaply.

Rolling: replace instances in batches with health checks between batches. Simple and resource-efficient, but mixed versions coexist during the rollout, so the API must be backward compatible.

Feature flags decouple deploy from release: ship code dark, enable it per user or per percentage, and kill it instantly without redeploying. Pair flags with backward-compatible database migrations — expand by adding new columns, migrate data, then contract by removing old columns in a later release.

Always have a rollback plan, an automated smoke test after deploy, and a change log.`,
            takeaways: [
              'Prefer canary or blue/green for reversible, observable releases.',
              'Use feature flags to separate deploy from release.',
              'Migrate databases in expand and contract phases for backward compatibility.'
            ],
            exercise: 'Write a release plan for a schema change adding course_level to courses: the migration phases, the canary window and metrics, the feature flag strategy, and the rollback steps.'
          }
        ]
      }
    ],
    quiz: [
      {
        question: 'What does idempotency guarantee?',
        options: [
          'Requests are always fast',
          'Repeated identical requests have the same effect',
          'Data is always strongly consistent',
          'Responses are cached forever'
        ],
        correctIndex: 1
      },
      {
        question: 'The cache-aside pattern means:',
        options: [
          'Writes go to the cache first',
          'Read from the cache; on a miss, load from the database and populate the cache',
          'The cache is invalidated on every request',
          'Only CDNs are allowed to cache'
        ],
        correctIndex: 1
      },
      {
        question: 'A canary deployment:',
        options: [
          'Deploys to all users at once',
          'Keeps two identical environments',
          'Routes a small percentage of traffic to the new version',
          'Disables rollbacks'
        ],
        correctIndex: 2
      }
    ]
  }
];
