import React, { useState } from "react";
import { Box, Text, useInput } from "ink";
import { approveEmail, deleteEmail } from "../../services/emailService.js";
import { sendSingleEmail } from "../../email/sender.js";
import { Divider } from "./Divider.js";
import { Badge } from "./Badge.js";

interface EmailPreviewProps {
  email: any;
  isFocused: boolean;
  onAction: (action: string, id: string) => void;
}

export const EmailPreview: React.FC<EmailPreviewProps> = ({
  email,
  isFocused,
  onAction,
}) => {
  const [actionIndex, setActionIndex] = useState(0);
  const [scrollOffset, setScrollOffset] = useState(0);

  const actions = [
    {
      label: "Approve",
      action: "approve",
      show: email.status === "generated",
      shortcut: "Enter",
    },
    {
      label: "Send",
      action: "send",
      show: email.status === "approved",
      shortcut: "Ctrl+S",
    },
    {
      label: "Delete",
      action: "delete",
      show: true,
      shortcut: "Del",
    },
  ].filter((a) => a.show);

  useInput(
    (input, key) => {
      if (!isFocused) return;

      if (key.tab) {
        setActionIndex((prev) => (prev + 1) % actions.length);
      }
      if (key.return && actions[actionIndex]) {
        handleAction(actions[actionIndex].action);
      }
      if (key.upArrow || key.downArrow) {
        setScrollOffset((prev) =>
          key.upArrow ? Math.max(0, prev - 1) : prev + 1,
        );
      }
    },
    { isActive: isFocused },
  );

  const handleAction = async (action: string) => {
    try {
      switch (action) {
        case "approve":
          await approveEmail(email._id.toString());
          onAction("Approved", email._id.toString());
          break;
        case "send":
          await sendSingleEmail(email._id.toString());
          onAction("Sent", email._id.toString());
          break;
        case "delete":
          await deleteEmail(email._id.toString());
          onAction("Deleted", email._id.toString());
          break;
      }
    } catch (error: any) {
      onAction("Error: " + error.message, email._id.toString());
    }
  };

  const company = email.companyId;
  const contentLines = email.content ? email.content.split("\n") : [];
  const visibleLines = contentLines.slice(scrollOffset, scrollOffset + 12);

  return (
    <Box flexDirection='column' flexGrow={1}>
      <Box marginBottom={1}>
        <Text bold color='white'>
          Email Preview
        </Text>
      </Box>

      <Divider color='#333' />

      <Box flexDirection='column' marginY={1}>
        <Box marginBottom={1}>
          <Badge variant={email.status} />
        </Box>
        <Box marginBottom={1}>
          <Text dimColor>To: </Text>
          <Text bold>{company ? company.companyName : "Unknown"}</Text>
          {company && company.email && (
            <Text dimColor> &lt;{company.email}&gt;</Text>
          )}
        </Box>
        {company && company.contactPerson && (
          <Box marginBottom={1}>
            <Text dimColor>Attn: </Text>
            <Text>
              {company.contactPerson} • {company.contactPosition}
            </Text>
          </Box>
        )}
        <Box marginBottom={1}>
          <Text dimColor>Ver: </Text>
          <Text>{email.version}</Text>
          {email.sentAt && (
            <>
              <Text dimColor> • Sent: </Text>
              <Text>{new Date(email.sentAt).toLocaleDateString()}</Text>
            </>
          )}
        </Box>
      </Box>

      <Divider title='Subject' color='#333' />

      <Box marginY={1}>
        <Text bold>{email.subject}</Text>
      </Box>

      <Divider title='Content' color='#333' />

      <Box
        borderStyle='single'
        borderColor='#333'
        padding={1}
        flexDirection='column'
        minHeight={12}
        flexGrow={1}>
        {visibleLines.length > 0 ? (
          visibleLines.map((line, index) => (
            <Text key={index} dimColor>
              {line || " "}
            </Text>
          ))
        ) : (
          <Text dimColor>(No content)</Text>
        )}
      </Box>

      {contentLines.length > 12 && (
        <Box>
          <Text dimColor>
            ↑↓ scroll ({scrollOffset + 1}-
            {Math.min(scrollOffset + 12, contentLines.length)}/
            {contentLines.length})
          </Text>
        </Box>
      )}

      <Divider color='#333' />

      <Box flexDirection='column' marginTop={1}>
        {actions.map((action, index) => (
          <Box key={action.action} flexDirection='row'>
            <Text
              color={index === actionIndex ? "cyan" : "gray"}
              bold={index === actionIndex}
              backgroundColor={index === actionIndex ? "#1a3a5c" : undefined}>
              {index === actionIndex ? "▶" : " "} {action.label}
            </Text>
            <Box marginLeft={1}>
              <Text dimColor>{action.shortcut}</Text>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
