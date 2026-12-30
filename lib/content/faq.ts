export type FaqItem = {
  readonly question: string;
  readonly answer: string;
  readonly link?: {
    readonly text: string;
    readonly href: string;
  };
};

/**
 * Shared FAQ copy.
 * Content owners should confirm the joining instructions before launch.
 */
export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "What is PINUS?",
    answer:
      "PINUS is a student-run organization established to support Indonesian students during their academic journey at the National University of Singapore (NUS). This organization fosters a sense of community, providing a home away from home for Indonesian students, helping them adapt to life in a foreign country, and facilitating academic and social connections.",
  },
  {
    question: "How to join PINUS?",
    answer:
      "We’d love to meet you! Reach out to the PINUS team, and we’ll help you find out how to join and get involved.",
  },
  {
    question: "What events does PINUS organise?",
    answer:
      "Our events give students opportunities to meet, connect, and spend time together throughout the year. Visit our events page to explore what we’ve been up to and find something you’d like to join.",
    link: {
      text: "events page",
      href: "/events",
    },
  },
  {
    question: "Are there religious communities within PINUS?",
    answer:
      "Yes! These include ISCF (Indonesian Students’ Christian Fellowship), ICY (Indonesian Catholic Community), and Ukhtis & Akhtis. If you’d like to learn more or connect with one of these communities, reach out to the PINUS team, and we’ll help point you in the right direction.",
  },
];