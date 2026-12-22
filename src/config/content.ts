/**
 * Brand copy for the website. Edit freely — nothing here is a business fact
 * (prices, names, hours and contact details live in site.ts).
 * FAQ answers are written to stay true for most strength gyms; review them
 * against your own policies before launch.
 */

import { hoursAreComplete, hoursRows, publishedTrainers } from "@/lib/business";

/** The Trainers link only appears once at least one real coach is published. */
export const nav = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Programs", href: "/#programs" },
  ...(publishedTrainers.length ? [{ label: "Trainers", href: "/#trainers" }] : []),
  { label: "Membership", href: "/#membership" },
  { label: "Contact", href: "/#contact" },
];

/** "When is the gym open?" is answered from the opening hours in site.ts. */
const hoursAnswer = hoursAreComplete
  ? `${hoursRows.map((r) => `${r.days}: ${r.time}`).join(". ")}. Hours on public holidays may differ — check with us before you come in.`
  : "Opening hours are listed in the contact section below. Hours on public holidays may differ — check with us before you come in.";

export const hero = {
  lines: ["Built by strength.", "Defined by discipline."],
  intro:
    "A gym for people who train with intent. Heavy iron, coached programs and a room full of people who keep showing up — whether it's your first session or your hundredth.",
};

export const about = {
  heading: "Strength is a skill. We coach it like one.",
  body: [
    "The Strength Culture started from a simple idea: most people don't need more motivation, they need a plan and someone who will hold them to it.",
    "So the floor is built around the basics that work — squat, hinge, press, pull, carry — and the coaching is built around you. We'd rather you leave with one clean rep than ten sloppy ones.",
  ],
  principles: [
    {
      term: "Structure over guesswork",
      detail: "Every member trains to a program, with progressions you can track week to week.",
    },
    {
      term: "Technique before load",
      detail: "Weight goes on the bar when the movement has earned it. Not before.",
    },
    {
      term: "Consistency is the culture",
      detail: "Results come from the sessions you don't skip. We make those easier to keep.",
    },
  ],
};

/** Program photos live in /public/images/program-*.jpg — replace each file with a photo of that program at the gym. */
export type Program = {
  id: string;
  name: string;
  summary: string;
  forWho: string;
  image: { src: string; alt: string };
};

export const programs: Program[] = [
  {
    id: "strength",
    name: "Strength Training",
    summary:
      "Built on the squat, bench, deadlift and overhead press. Progressive loading, planned deloads and coaching on every lift.",
    forWho: "Anyone who wants to get measurably stronger.",
    image: {
      src: "/images/program-strength.jpg",
      alt: "Strength training at The Strength Culture",
    },
  },
  {
    id: "personal",
    name: "Personal Training",
    summary:
      "One-to-one sessions with a coach who writes your program, corrects your form in real time and adjusts the plan as you progress.",
    forWho: "Members who want full accountability and a plan built around them.",
    image: {
      src: "/images/program-personal.jpg",
      alt: "A personal training session at The Strength Culture",
    },
  },
  {
    id: "weight-loss",
    name: "Weight Loss",
    summary:
      "Strength work to keep muscle, conditioning to raise your work capacity, and simple habits around food and recovery that you can actually keep.",
    forWho: "People who want to lose fat without losing strength.",
    image: {
      src: "/images/program-weight-loss.jpg",
      alt: "A conditioning session at The Strength Culture",
    },
  },
  {
    id: "muscle",
    name: "Muscle Building",
    summary:
      "Hypertrophy-focused training blocks with the volume, exercise selection and progression needed to add size where you want it.",
    forWho: "Lifters chasing size, shape and symmetry.",
    image: {
      src: "/images/program-muscle.jpg",
      alt: "Muscle building training at The Strength Culture",
    },
  },
  {
    id: "functional",
    name: "Functional Training",
    summary:
      "Carries, sleds, ropes, kettlebells and bodyweight work that build strength you can use outside the gym.",
    forWho: "Athletes, active professionals and anyone who wants to move better.",
    image: {
      src: "/images/program-functional.jpg",
      alt: "Functional training at The Strength Culture",
    },
  },
  {
    id: "general",
    name: "General Fitness",
    summary:
      "A balanced week of strength, cardio and mobility. Straightforward sessions that keep you healthy, capable and coming back.",
    forWho: "Beginners and anyone returning to training after a break.",
    image: {
      src: "/images/program-general.jpg",
      alt: "A general fitness session at The Strength Culture",
    },
  },
];

export const whyUs = {
  heading: "What's here every time you walk in.",
  points: [
    {
      title: "Professional equipment",
      detail: "Racks, platforms, free weights and machines, maintained and laid out so you can train without waiting around.",
    },
    {
      title: "Experienced trainers",
      detail: "Coaches on the floor who know the lifts, notice the details and give honest feedback.",
    },
    {
      title: "Structured training",
      detail: "Programs with a beginning, a middle and a test. You always know what today's session is for.",
    },
    {
      title: "Supportive community",
      detail: "Serious about training, never serious about ego. Beginners and competitors share the same floor.",
    },
    {
      title: "Clean training environment",
      detail: "Equipment wiped down, weights re-racked and a floor that stays ready for the next person.",
    },
  ],
};

/**
 * `askGym: true` answers "Please ask the gym" with a WhatsApp link (or the
 * contact form), for policies the gym hasn't confirmed yet. Replace with a real
 * answer and remove the flag once the owner confirms.
 */
export type FaqItem = { q: string; a: string; askGym?: boolean };

export const faq: { group: string; items: FaqItem[] }[] = [
  {
    group: "Membership",
    items: [
      {
        q: "Which membership should I choose?",
        a: "If you're new or your schedule changes often, start monthly. If you already know you'll train regularly, quarterly and annual plans cost less per month and give you time to finish a full training block.",
      },
      {
        q: "Can I visit before I join?",
        a: "Please ask the gym.",
        askGym: true,
      },
      {
        q: "Can I pause my membership?",
        a: "Please ask the gym.",
        askGym: true,
      },
    ],
  },
  {
    group: "Training",
    items: [
      {
        q: "I've never lifted before. Is this gym for me?",
        a: "Yes. Most strong people started as beginners. Tell us it's your first time and a coach will walk you through the floor, the equipment and the basic movements before you train on your own.",
      },
      {
        q: "What does personal training include?",
        a: "A coach assesses where you're starting from, writes a program around your goal, coaches you through each session and adjusts the plan as you progress.",
      },
      {
        q: "What should I bring to my first session?",
        a: "Comfortable training clothes, clean indoor shoes with a flat sole, a water bottle and a small towel.",
      },
    ],
  },
  {
    group: "Timings",
    items: [
      {
        q: "When is the gym open?",
        a: hoursAnswer,
      },
    ],
  },
];
