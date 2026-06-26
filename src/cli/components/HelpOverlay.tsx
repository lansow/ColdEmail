import React from "react";
import { Box, Text, useInput } from "ink";

interface HelpOverlayProps {
  onClose: () => void;
}

interface ShortcutGroup {
  title: string;
  shortcuts: { key: string; description: string }[];
}

const SHORTCUTS: ShortcutGroup[] = [
  {
    title: "Navigation",
    shortcuts: [
      { key: "← →", description: "Switch between panels" },
      { key: "↑ ↓", description: "Navigate list items" },
      { key: "Enter", description: "Open / Confirm" },
      { key: "Esc", description: "Go back / Cancel" },
      { key: "Tab", description: "Cycle actions" },
      { key: "/", description: "Search / Filter" },
    ],
  },
  {
    title: "Selection",
    shortcuts: [
      { key: "Space", description: "Toggle selection" },
      { key: "Ctrl+A", description: "Select all" },
      { key: "Ctrl+D", description: "Deselect all" },
    ],
  },
  {
    title: "Actions",
    shortcuts: [
      { key: "Ctrl+G", description: "Generate emails" },
      { key: "Ctrl+S", description: "Send emails" },
      { key: "Ctrl+Approve", description: "Approve emails" },
      { key: "Ctrl+N", description: "New company" },
      { key: "Ctrl+R", description: "Refresh" },
    ],
  },
  {
    title: "System",
    shortcuts: [
      { key: "?", description: "Toggle help" },
      { key: "Ctrl+Q", description: "Quit" },
    ],
  },
];

export const HelpOverlay: React.FC<HelpOverlayProps> = ({ onClose }) => {
  useInput((input, key) => {
    if (key.escape || input === "?") {
      onClose();
    }
  });

  return (
    <Box
      position='absolute'
      flexDirection='column'
      width='100%'
      height='100%'
      padding={2}>
      <Box
        borderStyle='double'
        borderColor='cyan'
        flexDirection='column'
        padding={2}>
        <Box marginBottom={1}>
          <Text bold color='cyan'>
            Keyboard Shortcuts
          </Text>
        </Box>

        {SHORTCUTS.map((group) => (
          <Box key={group.title} flexDirection='column' marginBottom={1}>
            <Text color='yellow' bold>
              {group.title}
            </Text>
            {group.shortcuts.map((shortcut) => (
              <Box key={shortcut.key} flexDirection='row'>
                <Box width={16}>
                  <Text color='cyan'>{shortcut.key}</Text>
                </Box>
                <Text dimColor>{shortcut.description}</Text>
              </Box>
            ))}
          </Box>
        ))}

        <Box marginTop={1}>
          <Text dimColor>Press Esc or ? to close</Text>
        </Box>
      </Box>
    </Box>
  );
};
