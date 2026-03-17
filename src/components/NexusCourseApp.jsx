import { useState, useCallback } from "react";
import { MODULES } from "../data/modules";
import { useChat } from "../hooks/useChat";
import { usePersistedState } from "../hooks/usePersistedState";
import { ErrorBoundary } from "./ErrorBoundary";
import { Landing } from "./Landing";
import { Sidebar } from "./Sidebar";
import { ModuleHeader } from "./ModuleHeader";
import { TabBar } from "./TabBar";
import { OverviewTab } from "./OverviewTab";
import { PracticeTab } from "./PracticeTab";
import { MentorTab } from "./MentorTab";

function AppContent() {
  // `null` means landing page; 0 is a valid module index (Module 1)
  const [activeModuleIndex, setActiveModuleIndex] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [completedModules, setCompletedModules] = usePersistedState(
    "nexus-completed",
    {}
  );

  const { messages, isLoading, sendMessage, resetChat } =
    useChat(activeModuleIndex);

  const selectModule = useCallback(
    (idx) => {
      setActiveModuleIndex(idx);
      setActiveTab("overview");
      resetChat();
    },
    [resetChat]
  );

  const goHome = useCallback(() => {
    setActiveModuleIndex(null);
    resetChat();
  }, [resetChat]);

  const toggleComplete = useCallback(
    (id) => {
      setCompletedModules((prev) => ({ ...prev, [id]: !prev[id] }));
    },
    [setCompletedModules]
  );

  const handleStartExercise = useCallback(
    (modeKey) => {
      setActiveTab("mentor");
      resetChat();
      const mod = MODULES[activeModuleIndex];
      sendMessage(
        `Let's do a ${modeKey} exercise for Module ${mod.id}: ${mod.title}`
      );
    },
    [activeModuleIndex, resetChat, sendMessage]
  );

  // ─── Landing page ───
  if (activeModuleIndex === null) {
    return (
      <Landing
        completedModules={completedModules}
        onSelectModule={selectModule}
      />
    );
  }

  // ─── Module view ───
  const mod = MODULES[activeModuleIndex];

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        background: "var(--bg-base)",
        overflow: "hidden",
      }}
    >
      {sidebarOpen && (
        <Sidebar
          activeModuleIndex={activeModuleIndex}
          completedModules={completedModules}
          onSelectModule={selectModule}
          onGoHome={goHome}
        />
      )}

      <div
        style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}
      >
        <ModuleHeader
          module={mod}
          isCompleted={!!completedModules[mod.id]}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((v) => !v)}
          onToggleComplete={() => toggleComplete(mod.id)}
        />

        <TabBar
          activeTab={activeTab}
          moduleColor={mod.color}
          onTabChange={setActiveTab}
        />

        <main
          id="main-content"
          style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}
        >
          {activeTab === "overview" && <OverviewTab module={mod} />}
          {activeTab === "practice" && (
            <PracticeTab module={mod} onStartExercise={handleStartExercise} />
          )}
          {activeTab === "mentor" && (
            <MentorTab
              module={mod}
              messages={messages}
              isLoading={isLoading}
              onSend={sendMessage}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default function NexusCourseApp() {
  return (
    <ErrorBoundary>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <AppContent />
    </ErrorBoundary>
  );
}
