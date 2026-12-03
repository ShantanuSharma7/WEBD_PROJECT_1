// Syllabus: JavaScript Arrays and Objects
// Stores course, plan, and FAQ data as arrays of objects.

const COURSES_DATA = [
  {
    id: "web-basics",
    title: "HTML5 & CSS3 Foundations",
    category: "Web Development",
    level: "Beginner",
    duration: "16 Hours",
    lessons: 12,
    instructor: "Ananya Sharma",
    rating: "4.9",
    summary: "Learn semantic HTML tags, lists, tables, forms, box model, Flexbox, and Grid.",
    modules: [
      "Semantic HTML, Lists, Tables & Forms",
      "CSS Box Model, Display & Positioning",
      "Flexbox, CSS Grid & Media Queries"
    ]
  },
  {
    id: "js-dom",
    title: "JavaScript & DOM Essentials",
    category: "Web Development",
    level: "Beginner",
    duration: "20 Hours",
    lessons: 15,
    instructor: "Rohan Mehta",
    rating: "4.8",
    summary: "Practice variables, loops, conditionals, functions, arrays, objects, and DOM events.",
    modules: [
      "Operators, Conditions, Loops & Functions",
      "Arrays, Array Methods & Objects",
      "DOM Selection, Events & localStorage"
    ]
  },
  {
    id: "python-data",
    title: "Python & Data Basics",
    category: "Data Science",
    level: "Beginner",
    duration: "24 Hours",
    lessons: 18,
    instructor: "Kabir Verma",
    rating: "4.9",
    summary: "Understand data organization, basic charts, and structured problem solving.",
    modules: [
      "Variables & Control Flow",
      "Working with Lists & Dictionaries",
      "Basic Data Summaries"
    ]
  },
  {
    id: "ui-design",
    title: "Web UI & Layout Design",
    category: "UI/UX Design",
    level: "Intermediate",
    duration: "14 Hours",
    lessons: 10,
    instructor: "Sanya Kapoor",
    rating: "4.8",
    summary: "Design clean layouts using color contrast, readable typography, and responsive grids.",
    modules: [
      "Colors & Typography Hierarchy",
      "Spacing & Responsive Grids",
      "Accessible Forms & Buttons"
    ]
  }
];

const PLANS_DATA = [
  {
    id: "starter",
    name: "Starter Plan",
    monthlyPrice: 12,
    annualPrice: 9,
    description: "Good for beginners starting one learning track.",
    featured: false,
    features: [
      "Access to foundational courses",
      "Milestone checklist on dashboard",
      "Course completion certificate"
    ]
  },
  {
    id: "pro",
    name: "Pro Plan",
    monthlyPrice: 24,
    annualPrice: 18,
    description: "Best for regular learners practicing every week.",
    featured: true,
    features: [
      "Access to all courses",
      "Personal study notes storage",
      "Weekly practice roadmaps",
      "Verified certificate"
    ]
  },
  {
    id: "campus",
    name: "Campus Plan",
    monthlyPrice: 40,
    annualPrice: 30,
    description: "Designed for college study groups and peers.",
    featured: false,
    features: [
      "Up to 5 student profiles",
      "Everything in Pro Plan",
      "Shared group study guides"
    ]
  }
];

const FAQ_DATA = [
  {
    question: "How does subscription access work here?",
    answer: "You can switch between Monthly and Annual billing, apply promo code LEARN20, and save your active plan in the browser."
  },
  {
    question: "Where is my data stored?",
    answer: "This project uses client-side HTML, CSS, and JavaScript, so enrolled courses, notes, and plans are saved in browser localStorage."
  },
  {
    question: "Can I enroll and remove courses easily?",
    answer: "Yes. Click Enroll Now on the Courses page and manage or remove your courses anytime on the My Learning dashboard."
  }
];
