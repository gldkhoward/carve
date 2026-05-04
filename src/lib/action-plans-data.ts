export type ActionPlan = {
  id: string
  title: string
  description: string
  source: string
  due: string
  status: "due-soon" | "overdue" | "scheduled" | "today"
  completed: boolean
  category: "Operations" | "Leadership" | "Pricing" | "Cash Flow" | "Hiring"
}

export const actionPlans: ActionPlan[] = [
  {
    id: "a1",
    title: "Map the Five Decisions only I make this week",
    description:
      "List every call you make in the next 5 days. Anything under $50K gets a delegate by Friday — write the name beside it.",
    source: "Stepping out of operations · Today",
    due: "Friday",
    status: "due-soon",
    completed: false,
    category: "Leadership",
  },
  {
    id: "a2",
    title: "Run the new pricing anchor with 3 lapsed clients",
    description:
      "Test the $4,800 retainer at the top tier. Don't sell — listen for the flinch and the silence.",
    source: "Pricing the new retainer tier · Today",
    due: "Wed, 19 Mar",
    status: "due-soon",
    completed: false,
    category: "Pricing",
  },
  {
    id: "a3",
    title: "Hand Marcus full ownership of the Mona Vale P&L",
    description:
      "One number, his name on it. 30-day check-in scheduled. No taking it back when it gets uncomfortable.",
    source: "Difficult conversation with Marcus · Sun",
    due: "Yesterday",
    status: "overdue",
    completed: false,
    category: "Hiring",
  },
  {
    id: "a4",
    title: "Cut the Friday L10 from 90 to 60 minutes",
    description:
      "Scorecard first, issues second, no rabbit holes. If it's not on the IDS list, park it.",
    source: "Friday team rhythm review · Thu",
    due: "Fri, 22 Mar",
    status: "scheduled",
    completed: false,
    category: "Operations",
  },
  {
    id: "a5",
    title: "Forecast Q2 cash to weekly granularity",
    description:
      "13-week rolling. Three scenarios. Pick the one that gets approved by the bank manager, not your optimism.",
    source: "Q2 cash flow tightness · Today",
    due: "Mon, 25 Mar",
    status: "scheduled",
    completed: false,
    category: "Cash Flow",
  },
  {
    id: "a6",
    title: "Draft the GM scorecard before opening the role",
    description:
      "Five outcomes, three values, one number. Don't write a JD until the scorecard is signed off.",
    source: "Hiring my first GM · Today",
    due: "Tue, 26 Mar",
    status: "scheduled",
    completed: false,
    category: "Hiring",
  },
  {
    id: "a7",
    title: "Block 90 minutes Wednesday for strategic work",
    description:
      "Phone in another room. No standup. No Slack. The work that compounds.",
    source: "Stepping out of operations · Mon",
    due: "Today",
    status: "today",
    completed: false,
    category: "Leadership",
  },
  {
    id: "a8",
    title: "Send the new client onboarding sequence to Sarah",
    description:
      "Three-email warmup, then the welcome call template. Get her writing it her way.",
    source: "Onboarding overhaul · Last week",
    due: "Mon, 11 Mar",
    status: "scheduled",
    completed: true,
    category: "Operations",
  },
]
