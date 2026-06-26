import React, { useState, useEffect } from "react";
import { Box, Text, useInput } from "ink";
import { listCompanies } from "../../services/companyService.js";
import { listEmails } from "../../services/emailService.js";
import { Divider } from "./Divider.js";

interface SidebarProps {
  isFocused: boolean;
  workspace: string;
  emailFilter: string;
  onWorkspaceChange: (workspace: any) => void;
  onFilterChange: (filter: any) => void;
  selectedCount: number;
}

interface NavItem {
  label: string;
  value: string;
  count: number;
  type: "workspace" | "filter";
  indent?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isFocused,
  workspace,
  emailFilter,
  onWorkspaceChange,
  onFilterChange,
  selectedCount,
}) => {
  const [companyCount, setCompanyCount] = useState(0);
  const [emailCounts, setEmailCounts] = useState({
    all: 0,
    generated: 0,
    approved: 0,
    sent: 0,
    failed: 0,
  });
  const [cursorIndex, setCursorIndex] = useState(0);

  useEffect(() => {
    loadCounts();
  }, []);

  const loadCounts = async () => {
    try {
      const companies = await listCompanies();
      setCompanyCount(companies.length);

      const [allEmails, generated, approved, sent, failed] = await Promise.all([
        listEmails(),
        listEmails("generated"),
        listEmails("approved"),
        listEmails("sent"),
        listEmails("failed"),
      ]);

      setEmailCounts({
        all: allEmails.length,
        generated: generated.length,
        approved: approved.length,
        sent: sent.length,
        failed: failed.length,
      });
    } catch (error) {
      // Gracefully handle
    }
  };

  const menuItems: NavItem[] = [
    {
      label: "Companies",
      value: "companies",
      count: companyCount,
      type: "workspace",
    },
    {
      label: "Emails",
      value: "emails",
      count: emailCounts.all,
      type: "workspace",
    },
    ...(workspace === "emails"
      ? [
          {
            label: "Generated",
            value: "generated",
            count: emailCounts.generated,
            type: "filter" as const,
            indent: true,
          },
          {
            label: "Approved",
            value: "approved",
            count: emailCounts.approved,
            type: "filter" as const,
            indent: true,
          },
          {
            label: "Sent",
            value: "sent",
            count: emailCounts.sent,
            type: "filter" as const,
            indent: true,
          },
          {
            label: "Failed",
            value: "failed",
            count: emailCounts.failed,
            type: "filter" as const,
            indent: true,
          },
        ]
      : []),
  ];

  useInput(
    (input, key) => {
      if (!isFocused) return;

      if (key.upArrow) {
        setCursorIndex((prev) => Math.max(0, prev - 1));
      }
      if (key.downArrow) {
        setCursorIndex((prev) => Math.min(menuItems.length - 1, prev + 1));
      }
      if (key.return) {
        const item = menuItems[cursorIndex];
        if (item) {
          if (item.type === "workspace") {
            onWorkspaceChange(item.value);
            setCursorIndex(0);
          } else if (item.type === "filter") {
            onFilterChange(item.value);
          }
        }
      }
    },
    { isActive: isFocused },
  );

  const ICONS: Record<string, string> = {
    companies: "◆",
    emails: "◇",
    generated: "●",
    approved: "●",
    sent: "●",
    failed: "●",
  };

  const COLORS: Record<string, string> = {
    companies: "cyan",
    emails: "cyan",
    generated: "#5b9bd5",
    approved: "#4caf50",
    sent: "#9e9e9e",
    failed: "#f44336",
  };

  return (
    <Box flexDirection='column' paddingY={1}>
      <Box marginBottom={1}>
        <Text bold color='white'>
          Cold Email
        </Text>
      </Box>

      <Divider color='#333' />

      <Box marginY={1} flexDirection='column'>
        {menuItems.map((item, index) => {
          const isActive =
            item.type === "workspace"
              ? workspace === item.value
              : emailFilter === item.value;
          const isCursor = index === cursorIndex && isFocused;
          const icon = ICONS[item.value] || " ";
          const color = COLORS[item.value] || "gray";
          const padding = item.indent ? "  " : "";

          return (
            <Box key={`${item.type}-${item.value}`} flexDirection='row'>
              <Box width={2}>
                {isCursor ? (
                  <Text color='cyan' bold>
                    ▶
                  </Text>
                ) : (
                  <Text> </Text>
                )}
              </Box>
              <Box flexGrow={1}>
                <Text
                  color={isActive ? color : "gray"}
                  bold={isActive}
                  backgroundColor={isCursor ? "#1a3a5c" : undefined}>
                  {padding}
                  {icon} {item.label}
                </Text>
              </Box>
              <Box>
                <Text dimColor>{item.count}</Text>
              </Box>
            </Box>
          );
        })}
      </Box>

      <Divider color='#333' />

      {selectedCount > 0 && (
        <Box marginTop={1}>
          <Text color='yellow'>{selectedCount} selected</Text>
        </Box>
      )}

      <Box marginTop={1}>
        <Text dimColor>{isFocused ? "↑↓ Enter" : "← →"}</Text>
      </Box>
    </Box>
  );
};
