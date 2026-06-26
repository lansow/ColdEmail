import React from "react";
import { Box, Text } from "ink";

interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
  width?: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  current,
  total,
  label,
  width = 30,
}) => {
  const percentage = Math.round((current / total) * 100);
  const filled = Math.round((current / total) * width);
  const empty = width - filled;

  const bar = "█".repeat(filled) + "░".repeat(empty);

  return (
    <Box flexDirection='row'>
      {label && (
        <Box marginRight={1}>
          <Text dimColor>{label}</Text>
        </Box>
      )}
      <Text color='cyan'>{bar}</Text>
      <Box marginLeft={1}>
        <Text dimColor>
          {current}/{total} ({percentage}%)
        </Text>
      </Box>
    </Box>
  );
};
