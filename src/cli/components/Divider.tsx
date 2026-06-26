import React from "react";
import { Text } from "ink";

interface DividerProps {
  title?: string;
  color?: string;
}

export const Divider: React.FC<DividerProps> = ({ title, color = "gray" }) => {
  if (title) {
    return (
      <Text color={color} dimColor>
        ─── {title} ──────────────────────────────
      </Text>
    );
  }

  return (
    <Text color={color} dimColor>
      ────────────────────────────────────────────────
    </Text>
  );
};
