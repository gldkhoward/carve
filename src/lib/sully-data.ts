export type Conversation = {
  id: string
  title: string
  preview: string
  bucket: "today" | "previous-7"
  timestamp: string
}

export const conversations: Conversation[] = [
  {
    id: "1",
    title: "Hiring my first GM",
    preview: "Walk me through the scorecard for...",
    bucket: "today",
    timestamp: "2:14 pm",
  },
  {
    id: "2",
    title: "Pricing the new retainer tier",
    preview: "What anchor would you set against...",
    bucket: "today",
    timestamp: "11:02 am",
  },
  {
    id: "3",
    title: "Q2 cash flow tightness",
    preview: "Three levers — which one first?",
    bucket: "today",
    timestamp: "8:46 am",
  },
  {
    id: "4",
    title: "Stepping out of operations",
    preview: "The 90-day handover plan we drafted...",
    bucket: "previous-7",
    timestamp: "Mon",
  },
  {
    id: "5",
    title: "Difficult conversation with Marcus",
    preview: "Frame it as a growth conversation...",
    bucket: "previous-7",
    timestamp: "Sun",
  },
  {
    id: "6",
    title: "Northern Beaches market share",
    preview: "Mona Vale vs Manly competitive map",
    bucket: "previous-7",
    timestamp: "Fri",
  },
  {
    id: "7",
    title: "Friday team rhythm review",
    preview: "Cutting the L10 from 90 to 60 mins",
    bucket: "previous-7",
    timestamp: "Thu",
  },
]

export type ChatMessage =
  | {
      id: string
      role: "user"
      content: string
    }
  | {
      id: string
      role: "assistant"
      content: string
      streaming?: boolean
      resources?: ResourceCardData[]
      saved?: boolean
    }

export type ResourceCardData = {
  id: string
  title: string
  description: string
  type: "Framework" | "Worksheet" | "Playbook" | "Calculator"
  href: string
}

export const sampleMessages: ChatMessage[] = [
  {
    id: "m1",
    role: "user",
    content:
      "Stephen, I've hit $2.4M but I'm still working 65 hour weeks. The team leans on me for everything. How do I actually step out of operations without the wheels falling off?",
  },
  {
    id: "m2",
    role: "assistant",
    content:
      "What you're describing is the Accidental Leader trap — and you're not the first Black Diamond operator I've seen tangled in it. The wheels won't fall off if you stop steering; they'll fall off if you keep steering for them.\n\nHere's the truth: every hour you spend in the engine room is an hour the business stays the size it is today. Freedom and profit don't compound while the founder is the bottleneck.\n\nLet's run it as a 90-day play. Three moves, in this order:\n\n1. Map the Five Decisions only you make this week. Anything that isn't a $50K+ call gets delegated by Friday.\n2. Install a weekly Operating Rhythm — one 60-minute leadership meeting, scorecard-driven, that runs without you in the room by Day 60.\n3. Pick one rising leader and give them ownership of a P&L line. Not a project — a number.\n\nWhich of those three feels heaviest right now? That's where we start.",
    resources: [
      {
        id: "r1",
        title: "The Five Decisions Audit",
        description:
          "A two-page worksheet to map what only you can decide — and what shouldn't be on your desk.",
        type: "Worksheet",
        href: "#",
      },
      {
        id: "r2",
        title: "Operating Rhythm Scorecard",
        description:
          "The weekly leadership meeting template used by every BGB Black Diamond member.",
        type: "Framework",
        href: "#",
      },
    ],
  },
  {
    id: "m3",
    role: "user",
    content:
      "The decisions audit feels heaviest. I think most of what I do isn't even strategic — it's just habit.",
  },
  {
    id: "m4",
    role: "assistant",
    streaming: true,
    content:
      "Good. That's the most honest answer a founder can give, and it's where the freedom actually starts.\n\nLet me sketch the audit for you now",
  },
]
