export type ChatRole = "user" | "stephen"

export interface ChatMessage {
  id: string
  role: ChatRole
  content: string
  timestamp: string
  feedback?: "up" | "down" | null
  saved?: boolean
}

export interface ChatThread {
  id: string
  title: string
  preview: string
  updatedAt: string
  pinned?: boolean
}

export const SAMPLE_THREADS: ChatThread[] = [
  {
    id: "thread-1",
    title: "Q4 hiring plan for engineering",
    preview: "Stephen helped me structure the funnel and ICP for senior hires…",
    updatedAt: "Today",
    pinned: true,
  },
  {
    id: "thread-2",
    title: "Pricing teardown — Northwind deal",
    preview: "We unpacked their negotiation leverage and three counter moves…",
    updatedAt: "Yesterday",
  },
  {
    id: "thread-3",
    title: "Board update — November",
    preview: "Drafted the narrative around runway, GTM and the new hire plan.",
    updatedAt: "Mon",
  },
  {
    id: "thread-4",
    title: "Cash conversion cycle review",
    preview: "Pulled receivables, payables and inventory levers from the data…",
    updatedAt: "Mon",
  },
  {
    id: "thread-5",
    title: "Founder week retro",
    preview: "What worked, what to cut, and the one bet for next quarter.",
    updatedAt: "Last week",
  },
  {
    id: "thread-6",
    title: "Ops review — fulfilment",
    preview: "Mapped the workflow and the four bottlenecks slowing dispatch.",
    updatedAt: "Last week",
  },
  {
    id: "thread-7",
    title: "Customer interview synthesis",
    preview: "Twelve interviews summarised into three jobs-to-be-done.",
    updatedAt: "2 weeks",
  },
]

export const SAMPLE_MESSAGES: ChatMessage[] = [
  {
    id: "m1",
    role: "user",
    content:
      "I need to give my Head of Sales a clear message about our pipeline coverage this quarter. We're at 2.4x against a 3x target with five weeks left. How would you frame this?",
    timestamp: "10:24",
  },
  {
    id: "m2",
    role: "stephen",
    content:
      "Frame it the way you would diagnose any system that is under-performing — calmly, with the numbers in front of you, and with a single point of action.\n\nStart by separating the message into three parts. First, name the gap without softening it: 2.4x is below the bar we set, and at this stage of the quarter the cost of recovery is steep. Second, attribute the gap to a process, not a person — coverage problems are almost always a function of how we generate, qualify and progress opportunities, not of effort. Third, give your Head of Sales the one move you want this week: rebuild coverage from the top of the funnel, focus the team on the two segments most likely to close, and bring you a refreshed forecast by Friday.\n\nThe message is not a reprimand. It is a recalibration. Treat it as such, and you will get a sharper plan in return.",
    timestamp: "10:24",
  },
  {
    id: "m3",
    role: "user",
    content:
      "That's helpful. Can you turn the close-out into a tight action plan I can save and share?",
    timestamp: "10:26",
  },
  {
    id: "m4",
    role: "stephen",
    content:
      "Here is the plan, scoped to the next five days.\n\n• Friday — Head of Sales delivers a refreshed forecast with named accounts, stage and probability, segmented by ICP tier.\n• Tuesday — Pipeline review with the two segments leading the recovery; agree on the top eight opportunities to land.\n• Wednesday — Joint outreach: founder-led on the two largest, AE-led on the rest, all with a clear close plan.\n• Thursday — Re-cut coverage. If we are still short of 3x, we trade a short-term promotion for two new logos.\n• Friday — Quarter narrative drafted for the board; you and I will review before it goes out.\n\nSave this as an Action Plan and I will track the deliverables in your Mission view.",
    timestamp: "10:27",
    saved: true,
  },
]
