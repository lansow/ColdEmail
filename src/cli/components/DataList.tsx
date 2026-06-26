import React from "react";
import { Box, Text } from "ink";
import { StatusBadge } from "./StatusBadge.js";

interface DataListItem {
  id: string;
  primary: string;
  secondary: string;
  tertiary: string;
  status: string;
}

interface DataListProps {
  items: DataListItem[];
  cursorIndex: number;
  isSelected: (id: string) => boolean;
  highlightedId: string | null;
}

export const DataList: React.FC<DataListProps> = ({
  items,
  cursorIndex,
  isSelected,
  highlightedId,
}) => {
  return (
    <Box flexDirection='column'>
      {items.map((item, index) => {
        const isCursor = index === cursorIndex;
        const selected = isSelected(item.id);

        return (
          <Box key={item.id} flexDirection='row' minHeight={1}>
            <Box width={3}>
              {isCursor ? (
                <Text color='cyan' bold>
                  ▶
                </Text>
              ) : (
                <Text>{selected ? " ✓" : "  "}</Text>
              )}
            </Box>

            <Box
              flexGrow={1}
              backgroundColor={isCursor ? "#1a3a5c" : undefined}>
              <Box flexDirection='row'>
                <Box marginRight={1}>
                  <Text color={isCursor ? "white" : undefined} bold={isCursor}>
                    {item.primary}
                  </Text>
                </Box>
                <Box marginRight={1}>
                  <Text dimColor>{item.secondary}</Text>
                </Box>
              </Box>
            </Box>

            <Box marginLeft={1}>
              <StatusBadge status={item.status} />
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};
