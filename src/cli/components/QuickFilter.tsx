import React from "react";
import { SearchBar } from "./SearchBar.js";

interface QuickFilterProps {
  onClose: () => void;
  onFilter: (query: string) => void;
}

export const QuickFilter: React.FC<QuickFilterProps> = ({
  onClose,
  onFilter,
}) => {
  return (
    <SearchBar onSearch={onFilter} onClose={onClose} placeholder='Filter...' />
  );
};
