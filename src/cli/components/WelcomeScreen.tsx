import React from "react";
import { Box, Text } from "ink";

interface WelcomeScreenProps {
  workspace: string;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ workspace }) => {
  return (
    <Box flexDirection='column' padding={1} alignItems='center'>
      <Box marginBottom={1}>
        <Text bold color='white'>
          Cold Email Generator Pro
        </Text>
      </Box>
      <Box marginBottom={1}>
        <Text dimColor>
          {workspace === "companies"
            ? "Select a company to view details"
            : "Select an email to preview"}
        </Text>
      </Box>
      <Box flexDirection='column' marginTop={1}>
        <Text color='gray'>Quick Start</Text>
        <Text dimColor>Ctrl+N Add company</Text>
        <Text dimColor>Ctrl+G Generate emails</Text>
        <Text dimColor>? Show help</Text>
      </Box>
    </Box>
  );
};
