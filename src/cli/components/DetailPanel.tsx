import React, { useState, useEffect } from "react";
import { Box, Text } from "ink";
import { getCompanyById } from "../../services/companyService.js";
import { getEmailById } from "../../services/emailService.js";
import { EmailPreview } from "./EmailPreview.js";
import { CompanyDetail } from "./CompanyDetail.js";
import { EmptyState } from "./EmptyState.js";
import Spinner from "ink-spinner";

interface DetailPanelProps {
  isFocused: boolean;
  workspace: string;
  highlightedItemId: string | null;
  onAction: (action: string, id: string) => void;
}

export const DetailPanel: React.FC<DetailPanelProps> = ({
  isFocused,
  workspace,
  highlightedItemId,
  onAction,
}) => {
  const [item, setItem] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (highlightedItemId) {
      loadItem(highlightedItemId);
    } else {
      setItem(null);
    }
  }, [highlightedItemId, workspace]);

  const loadItem = async (id: string) => {
    setLoading(true);
    try {
      if (workspace === "companies") {
        const company = await getCompanyById(id);
        setItem(company);
      } else {
        const email = await getEmailById(id);
        setItem(email);
      }
    } catch (error) {
      setItem(null);
    }
    setLoading(false);
  };

  if (!highlightedItemId) {
    return (
      <Box flexDirection='column' paddingY={1} flexGrow={1}>
        <Box marginBottom={1}>
          <Text bold color='white'>
            Details
          </Text>
        </Box>
        <EmptyState
          title='No item selected'
          subtitle={`Select a ${workspace === "companies" ? "company" : "email"} from the list`}
        />
      </Box>
    );
  }

  if (loading) {
    return (
      <Box flexDirection='column' paddingY={1}>
        <Box marginBottom={1}>
          <Text bold color='white'>
            Details
          </Text>
        </Box>
        <Box>
          <Text color='cyan'>
            <Spinner type='dots' />
          </Text>
          <Text dimColor> Loading...</Text>
        </Box>
      </Box>
    );
  }

  if (!item) {
    return (
      <Box flexDirection='column' paddingY={1}>
        <Box marginBottom={1}>
          <Text bold color='white'>
            Details
          </Text>
        </Box>
        <EmptyState title='Item not found' />
      </Box>
    );
  }

  return (
    <Box flexDirection='column' paddingY={1} flexGrow={1}>
      {workspace === "companies" ? (
        <CompanyDetail
          company={item}
          isFocused={isFocused}
          onAction={onAction}
          onRegenerate={(id) => {
            onAction("Generating email for", item.companyName);
          }}
        />
      ) : (
        <EmailPreview email={item} isFocused={isFocused} onAction={onAction} />
      )}
    </Box>
  );
};
