import React from "react";
import { Box, Text } from "ink";

interface EmptyStateProps {
  icon?: string;
  title: string;
  subtitle?: string;
  action?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = "○",
  title,
  subtitle,
  action,
}) => {
  return (
    <Box
      flexDirection='column'
      alignItems='center'
      justifyContent='center'
      paddingY={2}>
      <Box marginBottom={1}>
        <Text color='gray'>{icon}</Text>
      </Box>
      <Box marginBottom={1}>
        <Text bold color='gray'>
          {title}
        </Text>
      </Box>
      {subtitle && (
        <Box marginBottom={1}>
          <Text dimColor>{subtitle}</Text>
        </Box>
      )}
      {action && (
        <Box>
          <Text color='yellow' dimColor>
            {action}
          </Text>
        </Box>
      )}
    </Box>
  );
};
