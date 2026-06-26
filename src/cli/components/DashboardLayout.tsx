import React, { useState, useCallback } from "react";
import { Box } from "ink";
import { Sidebar } from "./Sidebar.js";
import { MainPanel } from "./MainPanel.js";
import { DetailPanel } from "./DetailPanel.js";
import { StatusBar } from "./StatusBar.js";
import { GlobalInputHandler } from "./GlobalInputHandler.js";

export type Panel = "sidebar" | "main" | "detail";
export type Workspace = "companies" | "emails";
export type EmailFilter = "all" | "generated" | "approved" | "sent" | "failed";

interface DashboardLayoutProps {
  onExit: () => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ onExit }) => {
  const [activePanel, setActivePanel] = useState<Panel>("sidebar");
  const [workspace, setWorkspace] = useState<Workspace>("emails");
  const [emailFilter, setEmailFilter] = useState<EmailFilter>("all");
  const [selectedCompanyIds, setSelectedCompanyIds] = useState<Set<string>>(
    new Set(),
  );
  const [selectedEmailIds, setSelectedEmailIds] = useState<Set<string>>(
    new Set(),
  );
  const [highlightedItemId, setHighlightedItemId] = useState<string | null>(
    null,
  );
  const [showForm, setShowForm] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingMessage, setProcessingMessage] = useState("");

  const addNotification = useCallback((message: string) => {
    setNotifications((prev) => [...prev, message]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((m) => m !== message));
    }, 3000);
  }, []);

  const navigatePanel = useCallback((direction: "left" | "right") => {
    setActivePanel((prev) => {
      const panels: Panel[] = ["sidebar", "main", "detail"];
      const currentIndex = panels.indexOf(prev);
      if (direction === "right" && currentIndex < panels.length - 1) {
        return panels[currentIndex + 1];
      }
      if (direction === "left" && currentIndex > 0) {
        return panels[currentIndex - 1];
      }
      return prev;
    });
  }, []);

  return (
    <GlobalInputHandler
      onExit={onExit}
      activePanel={activePanel}
      navigatePanel={navigatePanel}
      onShowForm={() => setShowForm(true)}
      workspace={workspace}>
      <Box flexDirection='column' minHeight={process.stdout.rows - 1}>
        <Box flexDirection='row' flexGrow={1}>
          <Box
            width='20%'
            borderStyle='round'
            borderColor={activePanel === "sidebar" ? "cyan" : "#333"}
            paddingX={1}>
            <Sidebar
              isFocused={activePanel === "sidebar"}
              workspace={workspace}
              emailFilter={emailFilter}
              onWorkspaceChange={setWorkspace}
              onFilterChange={setEmailFilter}
              selectedCount={
                workspace === "companies"
                  ? selectedCompanyIds.size
                  : selectedEmailIds.size
              }
            />
          </Box>

          <Box
            width='45%'
            borderStyle='round'
            borderColor={activePanel === "main" ? "cyan" : "#333"}
            paddingX={1}>
            <MainPanel
              isFocused={activePanel === "main"}
              workspace={workspace}
              emailFilter={emailFilter}
              selectedCompanyIds={selectedCompanyIds}
              selectedEmailIds={selectedEmailIds}
              highlightedItemId={highlightedItemId}
              showForm={showForm}
              onToggleCompany={(id) => {
                setSelectedCompanyIds((prev) => {
                  const next = new Set(prev);
                  if (next.has(id)) next.delete(id);
                  else next.add(id);
                  return next;
                });
              }}
              onToggleEmail={(id) => {
                setSelectedEmailIds((prev) => {
                  const next = new Set(prev);
                  if (next.has(id)) next.delete(id);
                  else next.add(id);
                  return next;
                });
              }}
              onHighlight={setHighlightedItemId}
              onSelectItem={(id) => {
                setHighlightedItemId(id);
                setActivePanel("detail");
              }}
              onFormClose={() => setShowForm(false)}
              onNotification={addNotification}
              onProcessingStateChange={(processing, message) => {
                setIsProcessing(processing);
                setProcessingMessage(message);
              }}
            />
          </Box>

          <Box
            width='35%'
            borderStyle='round'
            borderColor={activePanel === "detail" ? "cyan" : "#333"}
            paddingX={1}>
            <DetailPanel
              isFocused={activePanel === "detail"}
              workspace={workspace}
              highlightedItemId={highlightedItemId}
              onAction={addNotification}
            />
          </Box>
        </Box>

        <StatusBar
          activePanel={activePanel}
          workspace={workspace}
          notifications={notifications}
          isProcessing={isProcessing}
          processingMessage={processingMessage}
          selectedCount={
            workspace === "companies"
              ? selectedCompanyIds.size
              : selectedEmailIds.size
          }
        />
      </Box>
    </GlobalInputHandler>
  );
};
