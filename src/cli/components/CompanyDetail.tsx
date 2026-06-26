import React, { useState } from "react";
import { Box, Text, useInput } from "ink";
import { Divider } from "./Divider.js";
import { Badge } from "./Badge.js";
import { generateEmailsForCompanies } from "../../services/emailGenerator.js";
import { deleteCompany } from "../../services/companyService.js";

interface CompanyDetailProps {
  company: any;
  isFocused: boolean;
  onAction: (action: string, id: string) => void;
  onRegenerate: (id: string) => void;
}

export const CompanyDetail: React.FC<CompanyDetailProps> = ({
  company,
  isFocused,
  onAction,
  onRegenerate,
}) => {
  const [actionIndex, setActionIndex] = useState(0);

  const actions = [
    { label: "Generate Email", action: "generate", shortcut: "Ctrl+G" },
    { label: "Delete Company", action: "delete", shortcut: "Del" },
  ];

  useInput((input, key) => {
    if (!isFocused) return;

    if (key.tab) {
      setActionIndex((prev) => (prev + 1) % actions.length);
    }
    if (key.return && actions[actionIndex]) {
      handleAction(actions[actionIndex].action);
    }
    if (input === "g" && key.ctrl) {
      handleAction("generate");
    }
  });

  const handleAction = async (action: string) => {
    switch (action) {
      case "generate":
        onRegenerate(company._id.toString());
        break;
      case "delete":
        await deleteCompany(company._id.toString());
        onAction("Deleted", company._id.toString());
        break;
    }
  };

  return (
    <Box flexDirection='column'>
      <Box marginBottom={1}>
        <Text bold color='white'>
          Company
        </Text>
      </Box>

      <Divider color='#333' />

      <Box flexDirection='column' marginY={1}>
        <Box marginBottom={1}>
          <Text bold color='white'>
            {company.companyName}
          </Text>
        </Box>

        <Box flexDirection='column'>
          <Box marginBottom={1}>
            <Text dimColor>Industry: </Text>
            <Text>{company.industry}</Text>
          </Box>
          <Box marginBottom={1}>
            <Text dimColor>Size: </Text>
            <Text>{company.companySize || "—"}</Text>
          </Box>
          {company.website && (
            <Box marginBottom={1}>
              <Text dimColor>Web: </Text>
              <Text color='cyan'>{company.website}</Text>
            </Box>
          )}
          {company.location && (
            <Box marginBottom={1}>
              <Text dimColor>Location: </Text>
              <Text>{company.location}</Text>
            </Box>
          )}
        </Box>
      </Box>

      <Divider title='Contact' color='#333' />

      <Box flexDirection='column' marginY={1}>
        <Box marginBottom={1}>
          <Text bold>{company.contactPerson}</Text>
        </Box>
        <Box marginBottom={1}>
          <Text dimColor>Position: </Text>
          <Text>{company.contactPosition}</Text>
        </Box>
        <Box marginBottom={1}>
          <Text dimColor>Email: </Text>
          <Text color='cyan'>{company.email}</Text>
        </Box>
        {company.phone && (
          <Box marginBottom={1}>
            <Text dimColor>Phone: </Text>
            <Text>{company.phone}</Text>
          </Box>
        )}
      </Box>

      {company.description && (
        <>
          <Divider title='About' color='#333' />
          <Box marginY={1}>
            <Text dimColor>{company.description}</Text>
          </Box>
        </>
      )}

      {company.additionalNotes && (
        <>
          <Divider title='Notes' color='#333' />
          <Box marginY={1}>
            <Text dimColor>{company.additionalNotes}</Text>
          </Box>
        </>
      )}

      <Divider color='#333' />

      <Box flexDirection='column' marginTop={1}>
        {actions.map((action, index) => (
          <Box key={action.action}>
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
