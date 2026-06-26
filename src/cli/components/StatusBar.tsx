import React from "react";
import { Box, Text } from "ink";
import Spinner from "ink-spinner";

interface StatusBarProps {
  activePanel: string;
  workspace: string;
  notifications: string[];
  isProcessing: boolean;
  processingMessage: string;
  selectedCount: number;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  activePanel,
  workspace,
  notifications,
  isProcessing,
  processingMessage,
  selectedCount,
}) => {
  const getContextInfo = () => {
    const parts = [];

    if (selectedCount > 0) {
      parts.push(`[${selectedCount} selected]`);
    }

    if (isProcessing) {
      parts.push(processingMessage);
    }

    parts.push(workspace === "companies" ? "Companies" : "Emails");

    return parts.join(" • ");
  };

  return (
    <Box
      flexDirection='row'
      justifyContent='space-between'
      paddingX={1}
      minHeight={1}
      borderStyle='single'
      borderColor='#333'>
      <Box>
        {isProcessing ? (
          <Text color='cyan'>
            <Spinner type='dots' /> {processingMessage}
          </Text>
        ) : (
          <Text dimColor>{getContextInfo()}</Text>
        )}
      </Box>

      <Box>
        {notifications.length > 0 && (
          <Text color='green' bold>
            {notifications[notifications.length - 1]}
          </Text>
        )}
      </Box>

      <Box>
        <Text dimColor>
          {activePanel === "sidebar" && "↑↓ Enter"}
          {activePanel === "main" && "↑↓ Space /"}
          {activePanel === "detail" && "Tab Enter ↑↓"}
        </Text>
      </Box>
    </Box>
  );
};
