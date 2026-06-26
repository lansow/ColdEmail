import React from "react";
import { Text } from "ink";

interface SelectionIndicatorProps {
  isSelected: boolean;
  isCursor: boolean;
}

export const SelectionIndicator: React.FC<SelectionIndicatorProps> = ({
  isSelected,
  isCursor,
}) => {
  if (isCursor) {
    return (
      <Text color='cyan' bold>
        ▶
      </Text>
    );
  }

  if (isSelected) {
    return (
      <Text color='green' bold>
        ✓
      </Text>
    );
  }

  return <Text color='gray'> </Text>;
};
