import React from "react";
import { Text } from "ink";

interface StatusBadgeProps {
  status: string;
}

const STATUS_STYLES: Record<string, { icon: string; color: string }> = {
  generated: { icon: "●", color: "#5b9bd5" },
  approved: { icon: "●", color: "#4caf50" },
  sent: { icon: "✓", color: "#9e9e9e" },
  failed: { icon: "✕", color: "#f44336" },
  draft: { icon: "○", color: "#ffeb3b" },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const style = STATUS_STYLES[status] || STATUS_STYLES.draft;

  return (
    <Text color={style.color}>
      {style.icon} {status}
    </Text>
  );
};
