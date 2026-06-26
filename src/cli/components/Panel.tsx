import React from "react";
import { Box } from "ink";

interface PanelProps {
  children: React.ReactNode;
  borderColor?: string;
  dimBorder?: boolean;
  width?: string | number;
  height?: string | number;
  flexGrow?: number;
}

export const Panel: React.FC<PanelProps> = ({
  children,
  borderColor = "gray",
  dimBorder = false,
  width,
  height,
  flexGrow,
}) => {
  return (
    <Box
      borderStyle='round'
      borderColor={dimBorder ? "gray" : borderColor}
      width={width}
      height={height}
      flexGrow={flexGrow}
      paddingX={1}
      paddingY={1}
      flexDirection='column'>
      {children}
    </Box>
  );
};
