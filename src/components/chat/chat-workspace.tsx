"use client"

import * as React from "react"
import { ChatSidebar } from "./chat-sidebar"
import { ChatStudio } from "./chat-studio"
import { InsightRail } from "./insight-rail"
import { MobileSheet } from "./mobile-sheet"

export function ChatWorkspace() {
  const [activeThread, setActiveThread] = React.useState("thread-1")
  const [sidebarOpen, setSidebarOpen] = React.useState(false)
  const [railOpen, setRailOpen] = React.useState(false)

  return (
    <div className="flex h-[100dvh] w-full bg-surface p-2 sm:p-3">
      {/* Sidebar — desktop */}
      <div className="hidden h-full w-[300px] shrink-0 overflow-hidden rounded-[2rem] bg-surface lg:block xl:w-[320px]">
        <ChatSidebar
          activeThreadId={activeThread}
          onSelectThread={(id) => {
            setActiveThread(id)
            setSidebarOpen(false)
          }}
        />
      </div>

      {/* Studio — center */}
      <main className="flex h-full min-w-0 flex-1 overflow-hidden rounded-[2rem] bg-card shadow-sm lg:mx-3">
        <ChatStudio
          onOpenSidebar={() => setSidebarOpen(true)}
          onOpenInsightRail={() => setRailOpen(true)}
        />
      </main>

      {/* Insight rail — desktop */}
      <div className="hidden h-full w-[340px] shrink-0 overflow-hidden rounded-[2rem] bg-surface xl:block xl:w-[360px]">
        <InsightRail />
      </div>

      {/* Mobile sheets */}
      <MobileSheet
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        side="left"
        ariaLabel="Conversations"
      >
        <ChatSidebar
          activeThreadId={activeThread}
          onSelectThread={(id) => {
            setActiveThread(id)
            setSidebarOpen(false)
          }}
        />
      </MobileSheet>

      <MobileSheet
        open={railOpen}
        onClose={() => setRailOpen(false)}
        side="right"
        ariaLabel="Insight rail"
      >
        <InsightRail />
      </MobileSheet>
    </div>
  )
}
