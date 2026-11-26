export type FaqEntry = {
  question: string
  answer: string
}

export const faq = {
  label: "FAQ",
  headingLines: ["Questions,", "answered."],
  entries: [
    {
      question: "Who is Sendeck for?",
      answer:
        "Online vendors in Nigeria who sell on WhatsApp, Instagram or their own store and offer pay on delivery: fashion, beauty, gadgets, food and home goods.",
    },
    {
      question: "What does Sendeck do with an order?",
      answer:
        "It reads the order from your WhatsApp chat, sends the customer a summary to confirm, follows up if they go quiet, and flags buyers who look risky. Only confirmed orders go to dispatch.",
    },
    {
      question: "What happens if a customer doesn't reply?",
      answer:
        "Sendeck follows up after the number of hours you choose. If they still haven't answered after the number of follow-ups you set, it cancels the order so you don't send a rider.",
    },
    {
      question: "Can I decide which orders Sendeck confirms on its own?",
      answer:
        "Yes. You set the rules. For example, confirm orders under an amount you choose without asking, and check with you before confirming a first-time buyer.",
    },
    {
      question: "How much does it cost?",
      answer:
        "Your first 50 confirmations are free. After that you pay [PRICE] per confirmed order. Cancelled and unanswered orders aren't charged.",
    },
    {
      question: "Does Sendeck book riders or check payments?",
      answer:
        "Not yet. Sendeck confirms orders before dispatch. You still book your rider and handle payment the way you do today.",
    },
  ],
} satisfies { label: string; headingLines: string[]; entries: FaqEntry[] }
