import React, { useState } from "react";
import { Box, Text, useInput } from "ink";
import TextInput from "ink-text-input";
import SelectInput from "ink-select-input";
import { addCompany } from "../../services/companyService.js";
import { Divider } from "./Divider.js";
import Spinner from "ink-spinner";

interface CompanyFormProps {
  onClose: () => void;
  onNotification: (message: string) => void;
}

const POSITIONS = [
  { label: "HR Manager", value: "HR Manager" },
  { label: "CEO", value: "CEO" },
  { label: "CTO", value: "CTO" },
  { label: "Recruiter", value: "Recruiter" },
  { label: "Other", value: "Other" },
];

const SIZES = [
  { label: "1-10", value: "1-10" },
  { label: "11-50", value: "11-50" },
  { label: "51-200", value: "51-200" },
  { label: "201-500", value: "201-500" },
  { label: "500+", value: "500+" },
];

interface FormField {
  name: string;
  label: string;
  value: string;
  type: "text" | "select";
  options?: { label: string; value: string }[];
  required: boolean;
  section: "contact" | "details";
}

export const CompanyForm: React.FC<CompanyFormProps> = ({
  onClose,
  onNotification,
}) => {
  const [fields, setFields] = useState<FormField[]>([
    {
      name: "companyName",
      label: "Company Name",
      value: "",
      type: "text",
      required: true,
      section: "details",
    },
    {
      name: "industry",
      label: "Industry",
      value: "",
      type: "text",
      required: true,
      section: "details",
    },
    {
      name: "description",
      label: "Description",
      value: "",
      type: "text",
      required: true,
      section: "details",
    },
    {
      name: "contactPerson",
      label: "Contact",
      value: "",
      type: "text",
      required: true,
      section: "contact",
    },
    {
      name: "contactPosition",
      label: "Position",
      value: "HR Manager",
      type: "select",
      options: POSITIONS,
      required: true,
      section: "contact",
    },
    {
      name: "email",
      label: "Email",
      value: "",
      type: "text",
      required: true,
      section: "contact",
    },
    {
      name: "phone",
      label: "Phone",
      value: "",
      type: "text",
      required: false,
      section: "contact",
    },
    {
      name: "website",
      label: "Website",
      value: "",
      type: "text",
      required: false,
      section: "details",
    },
    {
      name: "location",
      label: "Location",
      value: "",
      type: "text",
      required: false,
      section: "details",
    },
    {
      name: "companySize",
      label: "Size",
      value: "11-50",
      type: "select",
      options: SIZES,
      required: false,
      section: "details",
    },
    {
      name: "additionalNotes",
      label: "Notes",
      value: "",
      type: "text",
      required: false,
      section: "details",
    },
  ]);

  const [currentFieldIndex, setCurrentFieldIndex] = useState(0);
  const [saving, setSaving] = useState(false);

  const updateField = (name: string, value: string) => {
    setFields((prev) =>
      prev.map((f) => (f.name === name ? { ...f, value } : f)),
    );
  };

  const handleSave = async () => {
    const missingRequired = fields.filter((f) => f.required && !f.value);
    if (missingRequired.length > 0) {
      onNotification(
        `Required: ${missingRequired.map((f) => f.label).join(", ")}`,
      );
      return;
    }

    setSaving(true);
    try {
      const data = fields.reduce(
        (acc, field) => {
          if (field.value) {
            acc[field.name] = field.value;
          }
          return acc;
        },
        {} as Record<string, string>,
      );

      await addCompany(data);
      onNotification("Company saved");
      onClose();
    } catch (error: any) {
      onNotification(error.message);
    }
    setSaving(false);
  };

  useInput((input, key) => {
    if (key.escape) {
      onClose();
      return;
    }

    if (key.tab && !key.shift) {
      setCurrentFieldIndex((prev) => (prev < fields.length - 1 ? prev + 1 : 0));
      return;
    }

    if (key.tab && key.shift) {
      setCurrentFieldIndex((prev) => (prev > 0 ? prev - 1 : fields.length - 1));
      return;
    }

    if (key.return && currentFieldIndex === fields.length - 1) {
      handleSave();
      return;
    }

    if (key.return && currentFieldIndex < fields.length - 1) {
      setCurrentFieldIndex((prev) => prev + 1);
      return;
    }

    if (key.upArrow) {
      setCurrentFieldIndex((prev) => Math.max(0, prev - 1));
      return;
    }

    if (key.downArrow) {
      setCurrentFieldIndex((prev) => Math.min(fields.length - 1, prev + 1));
      return;
    }
  });

  const contactFields = fields.filter((f) => f.section === "contact");
  const detailFields = fields.filter((f) => f.section === "details");

  if (saving) {
    return (
      <Box flexDirection='column' padding={1}>
        <Box marginBottom={1}>
          <Text bold color='white'>
            Add Company
          </Text>
        </Box>
        <Box>
          <Text color='cyan'>
            <Spinner type='dots' />
          </Text>
          <Text> Saving...</Text>
        </Box>
      </Box>
    );
  }

  return (
    <Box flexDirection='column' padding={1}>
      <Box marginBottom={1}>
        <Text bold color='white'>
          Add Company
        </Text>
      </Box>

      <Box marginBottom={1}>
        <Text dimColor>Tab/↑↓ navigate • Enter next • Esc cancel</Text>
      </Box>

      <Divider title='Contact' color='#333' />

      {contactFields.map((field, index) => {
        const globalIndex = fields.indexOf(field);
        const isFocused = globalIndex === currentFieldIndex;

        return (
          <Box key={field.name} flexDirection='row' minHeight={1}>
            <Box width={16}>
              <Text color={isFocused ? "cyan" : "gray"} bold={isFocused}>
                {isFocused ? "▶" : " "} {field.label}
              </Text>
            </Box>
            <Box>
              {field.type === "text" ? (
                <TextInput
                  value={field.value}
                  onChange={(value) => updateField(field.name, value)}
                  placeholder={isFocused ? "" : field.value || "(empty)"}
                  focus={isFocused}
                />
              ) : field.options ? (
                <SelectInput
                  items={field.options}
                  onSelect={(item) => updateField(field.name, item.value)}
                />
              ) : null}
            </Box>
            {field.required && (
              <Box marginLeft={1}>
                <Text color='red'>*</Text>
              </Box>
            )}
          </Box>
        );
      })}

      <Divider title='Details' color='#333' />

      {detailFields.map((field, index) => {
        const globalIndex = fields.indexOf(field);
        const isFocused = globalIndex === currentFieldIndex;

        return (
          <Box key={field.name} flexDirection='row' minHeight={1}>
            <Box width={16}>
              <Text color={isFocused ? "cyan" : "gray"} bold={isFocused}>
                {isFocused ? "▶" : " "} {field.label}
              </Text>
            </Box>
            <Box>
              {field.type === "text" ? (
                <TextInput
                  value={field.value}
                  onChange={(value) => updateField(field.name, value)}
                  placeholder={isFocused ? "" : field.value || "(empty)"}
                  focus={isFocused}
                />
              ) : field.options ? (
                <SelectInput
                  items={field.options}
                  onSelect={(item) => updateField(field.name, item.value)}
                />
              ) : null}
            </Box>
            {field.required && (
              <Box marginLeft={1}>
                <Text color='red'>*</Text>
              </Box>
            )}
          </Box>
        );
      })}

      <Divider color='#333' />

      <Box marginTop={1} justifyContent='space-between'>
        <Box>
          <Text dimColor>Enter save</Text>
          <Text dimColor> • </Text>
          <Text dimColor>Esc cancel</Text>
        </Box>
        <Text dimColor>
          {currentFieldIndex + 1}/{fields.length}
        </Text>
      </Box>
    </Box>
  );
};
