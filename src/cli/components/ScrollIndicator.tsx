import React from "react";
import { Text } from "ink";

interface ScrollIndicatorProps {
  current: number;
  total: number;
}

export const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({
  current,
  total,
}) => {
  if (total <= 1) return null;

  return (
    <Text dimColor>
      {current + 1}/{total}
    </Text>
  );
};
