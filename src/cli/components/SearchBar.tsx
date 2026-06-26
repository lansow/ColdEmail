import React, { useState } from "react";
import { Box, Text, useInput } from "ink";
import TextInput from "ink-text-input";

interface SearchBarProps {
  onSearch: (query: string) => void;
  onClose: () => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  onClose,
  placeholder = "Search...",
}) => {
  const [query, setQuery] = useState("");

  useInput((input, key) => {
    if (key.escape) {
      onClose();
    }
  });

  const handleChange = (value: string) => {
    setQuery(value);
    onSearch(value);
  };

  return (
    <Box flexDirection='row' paddingY={1}>
      <Box marginRight={1}>
        <Text color='yellow' bold>
          /
        </Text>
      </Box>
      <TextInput
        value={query}
        onChange={handleChange}
        placeholder={placeholder}
        focus={true}
      />
      <Box marginLeft={1}>
        <Text dimColor>Esc to close</Text>
      </Box>
    </Box>
  );
};
