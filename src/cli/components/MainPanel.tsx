import React, { useState, useEffect } from "react";
import { Box, Text, useInput } from "ink";
import { DataList } from "./DataList.js";
import { CompanyForm } from "./CompanyForm.js";
import { SearchBar } from "./SearchBar.js";
import { EmptyState } from "./EmptyState.js";
import { ProgressBar } from "./ProgressBar.js";
import { Divider } from "./Divider.js";
import Spinner from "ink-spinner";
import { listCompanies } from "../../services/companyService.js";
import { listEmails } from "../../services/emailService.js";
import { generateEmailsForCompanies } from "../../services/emailGenerator.js";
import { sendMultipleEmails } from "../../email/sender.js";
import { approveMultipleEmails } from "../../services/emailService.js";

interface MainPanelProps {
  isFocused: boolean;
  workspace: string;
  emailFilter: string;
  selectedCompanyIds: Set<string>;
  selectedEmailIds: Set<string>;
  highlightedItemId: string | null;
  showForm: boolean;
  onToggleCompany: (id: string) => void;
  onToggleEmail: (id: string) => void;
  onHighlight: (id: string | null) => void;
  onSelectItem: (id: string) => void;
  onFormClose: () => void;
  onNotification: (message: string) => void;
  onProcessingStateChange: (processing: boolean, message: string) => void;
}

export const MainPanel: React.FC<MainPanelProps> = ({
  isFocused,
  workspace,
  emailFilter,
  selectedCompanyIds,
  selectedEmailIds,
  highlightedItemId,
  showForm,
  onToggleCompany,
  onToggleEmail,
  onHighlight,
  onSelectItem,
  onFormClose,
  onNotification,
  onProcessingStateChange,
}) => {
  const [items, setItems] = useState<any[]>([]);
  const [filteredItems, setFilteredItems] = useState<any[]>([]);
  const [cursorIndex, setCursorIndex] = useState(0);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0, label: "" });

  useEffect(() => {
    loadItems();
  }, [workspace, emailFilter]);

  useEffect(() => {
    if (searchQuery) {
      const filtered = items.filter(
        (item) =>
          item.primary.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.secondary.toLowerCase().includes(searchQuery.toLowerCase()),
      );
      setFilteredItems(filtered);
    } else {
      setFilteredItems(items);
    }
  }, [items, searchQuery]);

  const loadItems = async () => {
    try {
      if (workspace === "companies") {
        const companies = await listCompanies();
        setItems(
          companies.map((c) => ({
            id: c._id.toString(),
            primary: c.companyName,
            secondary: `${c.contactPerson} • ${c.email}`,
            tertiary: c.industry,
            status: "generated",
          })),
        );
      } else {
        const emails = await listEmails(
          emailFilter === "all" ? undefined : emailFilter,
        );
        setItems(
          emails.map((e) => ({
            id: e._id.toString(),
            primary: e.subject?.substring(0, 50) || "No Subject",
            secondary: e.companyId?.companyName || "Unknown",
            tertiary: e.status,
            status: e.status,
          })),
        );
      }
    } catch (error) {
      onNotification("Failed to load items");
    }
  };

  const isSelected = (id: string) => {
    return workspace === "companies"
      ? selectedCompanyIds.has(id)
      : selectedEmailIds.has(id);
  };

  const selectAll = () => {
    filteredItems.forEach((item) => {
      if (workspace === "companies") {
        onToggleCompany(item.id);
      } else {
        onToggleEmail(item.id);
      }
    });
  };

  const deselectAll = () => {
    const selectedSet =
      workspace === "companies" ? selectedCompanyIds : selectedEmailIds;
    selectedSet.forEach((id) => {
      if (workspace === "companies") {
        onToggleCompany(id);
      } else {
        onToggleEmail(id);
      }
    });
  };

  const handleKeyPress = (input: string, key: any) => {
    if (!isFocused || showSearch || showForm) return;

    if (key.upArrow) {
      setCursorIndex((prev) => Math.max(0, prev - 1));
      if (filteredItems[cursorIndex - 1]) {
        onHighlight(filteredItems[cursorIndex - 1].id);
      }
    }
    if (key.downArrow) {
      setCursorIndex((prev) => Math.min(filteredItems.length - 1, prev + 1));
      if (filteredItems[cursorIndex + 1]) {
        onHighlight(filteredItems[cursorIndex + 1].id);
      }
    }
    if (input === " ") {
      const currentItem = filteredItems[cursorIndex];
      if (currentItem) {
        if (workspace === "companies") {
          onToggleCompany(currentItem.id);
        } else {
          onToggleEmail(currentItem.id);
        }
        setCursorIndex((prev) => Math.min(filteredItems.length - 1, prev + 1));
      }
    }
    if (key.return) {
      const currentItem = filteredItems[cursorIndex];
      if (currentItem) {
        onSelectItem(currentItem.id);
      }
    }
    if (input === "/" && !showSearch) {
      setShowSearch(true);
    }
    if (input === "a" && key.ctrl) {
      selectAll();
    }
    if (input === "d" && key.ctrl) {
      deselectAll();
    }
    if (input === "r" && key.ctrl) {
      loadItems();
    }
    // Batch operations
    if (input === "g" && key.ctrl && workspace === "companies") {
      handleBatchGenerate();
    }
    if (
      input === "s" &&
      key.ctrl &&
      workspace === "emails" &&
      emailFilter === "approved"
    ) {
      handleBatchSend();
    }
    if (input === "a" && !key.ctrl && key.return === false) {
      // Avoid conflict with Ctrl+A
    }
  };

  const handleBatchGenerate = async () => {
    const ids =
      selectedCompanyIds.size > 0
        ? Array.from(selectedCompanyIds)
        : filteredItems.map((i) => i.id);

    setIsProcessing(true);
    setProgress({ current: 0, total: ids.length, label: "Generating" });

    onProcessingStateChange(true, `Generating ${ids.length} emails...`);
    try {
      const result = await generateEmailsForCompanies(ids);
      const successful = result.filter((r: any) => r.success).length;
      onNotification(`${successful} emails generated`);
      loadItems();
    } catch (error) {
      onNotification("Generation failed");
    } finally {
      setIsProcessing(false);
      onProcessingStateChange(false, "");
    }
  };

  const handleBatchSend = async () => {
    const ids =
      selectedEmailIds.size > 0
        ? Array.from(selectedEmailIds)
        : filteredItems.map((i) => i.id);

    setIsProcessing(true);
    onProcessingStateChange(true, `Sending ${ids.length} emails...`);
    try {
      const result = await sendMultipleEmails(ids);
      onNotification(`${result.success} sent, ${result.failed} failed`);
      loadItems();
    } catch (error) {
      onNotification("Send failed");
    } finally {
      setIsProcessing(false);
      onProcessingStateChange(false, "");
    }
  };

  useInput(handleKeyPress);

  if (showForm) {
    return (
      <CompanyForm
        onClose={() => {
          onFormClose();
          loadItems();
        }}
        onNotification={onNotification}
      />
    );
  }

  const selectedCount =
    workspace === "companies" ? selectedCompanyIds.size : selectedEmailIds.size;

  const displayItems = filteredItems;

  return (
    <Box flexDirection='column' flexGrow={1} paddingY={1}>
      <Box flexDirection='row' justifyContent='space-between' marginBottom={1}>
        <Box>
          <Text bold color='white'>
            {workspace === "companies" ? "Companies" : "Emails"}
          </Text>
          {emailFilter !== "all" && workspace === "emails" && (
            <Text color='gray'> › {emailFilter}</Text>
          )}
          <Text dimColor> ({displayItems.length})</Text>
        </Box>
        <Box>
          {selectedCount > 0 && (
            <Text color='yellow'>{selectedCount} selected</Text>
          )}
        </Box>
      </Box>

      <Divider color='#333' />

      {showSearch && (
        <SearchBar
          onSearch={(query) => {
            setSearchQuery(query);
          }}
          onClose={() => {
            setShowSearch(false);
            setSearchQuery("");
          }}
          placeholder={`Search ${workspace}...`}
        />
      )}

      {isProcessing && (
        <Box marginY={1}>
          <Box marginRight={1}>
            <Text color='cyan'>
              <Spinner type='dots' />
            </Text>
          </Box>
          <ProgressBar
            current={progress.current}
            total={progress.total}
            label={progress.label}
          />
        </Box>
      )}

      <Box flexGrow={1}>
        {displayItems.length === 0 ? (
          <EmptyState
            title={
              searchQuery
                ? "No results found"
                : workspace === "companies"
                  ? "No companies added"
                  : "No emails found"
            }
            subtitle={
              searchQuery
                ? "Try different search terms"
                : workspace === "companies"
                  ? "Press Ctrl+N to add your first company"
                  : "Generate emails to get started"
            }
            action={
              searchQuery
                ? "Esc to clear search"
                : workspace === "companies"
                  ? "Ctrl+N Add Company"
                  : "Ctrl+G Generate Emails"
            }
          />
        ) : (
          <DataList
            items={displayItems}
            cursorIndex={cursorIndex}
            isSelected={isSelected}
            highlightedId={highlightedItemId}
          />
        )}
      </Box>
    </Box>
  );
};
