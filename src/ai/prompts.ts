export const generateEmailPrompt = (company: any) => `
You are an expert B2B cold email copywriter specializing in tech recruitment. Generate a professional and personalized cold email based on the following information:

COMPANY DETAILS:
- Company Name: ${company.companyName}
- Industry: ${company.industry}
- Contact Person: ${company.contactPerson}
- Position: ${company.contactPosition}
- Company Description: ${company.description}
- Additional Context: ${company.additionalNotes || "N/A"}
${company.location ? `- Location: ${company.location}` : ""}
${company.website ? `- Website: ${company.website}` : ""}
${company.companySize ? `- Company Size: ${company.companySize}` : ""}

SENDER DETAILS:
- Name: Your Name
- Title: Software Developer
- Skills: Full Stack Development, Node.js, React, TypeScript, MongoDB
- Experience: X years in software development

IMPORTANT GUIDELINES:
1. Personalize the email based on the contact person's position (${company.contactPosition})
2. If contacting HR, focus on job opportunities and cultural fit
3. If contacting CTO/CEO, focus on technical value and business impact
4. Keep the tone professional yet friendly
5. Include specific references to their company/industry
6. Keep it under 200 words
7. Include a clear call to action
8. Make it feel personal, not templated

Response format (JSON):
{
  "subject": "Professional email subject line",
  "content": "Plain text email body with greeting, main content, call to action, and signature with links"
}
`;
