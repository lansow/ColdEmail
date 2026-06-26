import { Company } from "../models/Company.js";
import { Email } from "../models/Email.js";
import { generateWithDeepseek } from "../ai/deepseek.js";
import { generateEmailPrompt } from "../ai/prompts.js";
import { generateEmailHTML } from "../email/template.js";
import ora from "ora";
import chalk from "chalk";

export async function generateEmailForCompany(company: any): Promise<any> {
  const prompt = generateEmailPrompt(company);
  const response = await generateWithDeepseek(prompt);

  let parsedResponse;
  try {
    parsedResponse = JSON.parse(response);
  } catch {
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    parsedResponse = jsonMatch ? JSON.parse(jsonMatch[0]) : null;
  }

  if (!parsedResponse || !parsedResponse.subject || !parsedResponse.content) {
    throw new Error("Failed to parse AI response");
  }

  const htmlContent = generateEmailHTML(
    parsedResponse.content,
    parsedResponse.subject,
  );

  const email = await Email.create({
    companyId: company._id,
    subject: parsedResponse.subject,
    content: parsedResponse.content,
    htmlContent: htmlContent,
    status: "generated",
  });

  return email;
}

export async function generateEmailsForCompanies(
  companyIds: string[],
): Promise<any[]> {
  const spinner = ora("Generating emails...").start();

  try {
    const companies = await Company.find({ _id: { $in: companyIds } });
    const results = [];

    for (let i = 0; i < companies.length; i++) {
      spinner.text = `Generating email ${i + 1}/${companies.length} for ${chalk.cyan(companies[i].companyName)}...`;

      try {
        const email = await generateEmailForCompany(companies[i]);
        results.push({
          success: true,
          company: companies[i].companyName,
          email,
        });
      } catch (error: any) {
        results.push({
          success: false,
          company: companies[i].companyName,
          error: error.message,
        });
      }
    }

    const successful = results.filter((r) => r.success).length;
    spinner.succeed(
      `Generated ${chalk.green(successful)}/${results.length} emails`,
    );

    return results;
  } catch (error) {
    spinner.fail("Failed to generate emails");
    throw error;
  }
}

export async function regenerateEmail(
  emailId: string,
  newContent: string,
): Promise<any> {
  const spinner = ora("Regenerating email...").start();

  try {
    const email = await Email.findById(emailId);
    if (!email) throw new Error("Email not found");

    // Try to parse new content as JSON or use as plain text
    let subject = email.subject;
    let content = newContent;

    try {
      const parsed = JSON.parse(newContent);
      if (parsed.subject) subject = parsed.subject;
      if (parsed.content) content = parsed.content;
    } catch {}

    const htmlContent = generateEmailHTML(content, subject);

    email.subject = subject;
    email.content = content;
    email.htmlContent = htmlContent;
    email.status = "generated";
    email.version += 1;
    await email.save();

    spinner.succeed("Email regenerated successfully");
    return email;
  } catch (error) {
    spinner.fail("Failed to regenerate email");
    throw error;
  }
}
