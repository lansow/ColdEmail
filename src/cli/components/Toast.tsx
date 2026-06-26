import React, { useEffect, useState } from "react";
import { Text } from "ink";

interface ToastProps {
  message: string;
  variant?: "success" | "error" | "warning" | "info";
  duration?: number;
  onDismiss: () => void;
}

const VARIANT_COLORS = {
  success: "green",
  error: "red",
  warning: "yellow",
  info: "cyan",
};

export const Toast: React.FC<ToastProps> = ({
  message,
  variant = "info",
  duration = 3000,
  onDismiss,
}) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onDismiss();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onDismiss]);

  if (!visible) return null;

  return (
    <Text color={VARIANT_COLORS[variant]} bold>
      {message}
    </Text>
  );
};
