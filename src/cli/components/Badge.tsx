import React from "react";
import { Text } from "ink";

interface BadgeProps {
  variant: "generated" | "approved" | "sent" | "failed" | "draft";
  label?: string;
}

const COLOR_MAP = {
  generated: { bg: "#1a3a5c", fg: "#5b9bd5" },
  approved: { bg: "#1a3d2e", fg: "#4caf50" },
  sent: { bg: "#2d2d2d", fg: "#9e9e9e" },
  failed: { bg: "#4a1a1a", fg: "#f44336" },
  draft: { bg: "#3d3d1a", fg: "#ffeb3b" },
};

export const Badge: React.FC<BadgeProps> = ({ variant, label }) => {
  const colors = COLOR_MAP[variant] || COLOR_MAP.draft;
  const displayLabel = label || variant.toUpperCase();

  return (
    <Text backgroundColor={colors.bg} color={colors.fg} bold>
      {" "}
      {displayLabel}{" "}
    </Text>
  );
};
