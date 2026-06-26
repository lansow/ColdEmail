import nodemailer from "nodemailer";
import { config } from "../config/index.js";
import { Email } from "../models/Email.js";
import { Company } from "../models/Company.js";
import ora from "ora";
import chalk from "chalk";

const transporter = nodemailer.createTransport({
  host: config.email.smtp.host,
  port: config.email.smtp.port,
  secure: false,
  auth: {
    user: config.email.smtp.user,
    pass: config.email.smtp.pass,
  },
});

export async function sendSingleEmail(emailId: string): Promise<boolean> {
  const spinner = ora("Preparing to send email...").start();

  try {
    const email = await Email.findById(emailId).populate("companyId");

    if (!email) {
      spinner.fail("Email not found");
      return false;
    }

    if (email.status === "sent") {
      spinner.fail("Email already sent");
      return false;
    }

    if (email.status !== "approved") {
      spinner.fail("Email must be approved before sending");
      return false;
    }

    spinner.text = "Sending email...";

    const company = email.companyId as any;

    await transporter.sendMail({
      from: `"${config.email.signature.name}" <${config.email.smtp.user}>`,
      to: company.email,
      subject: email.subject,
      text: email.content,
      html: email.htmlContent,
    });

    email.status = "sent";
    email.sentAt = new Date();
    email.canResend = false;
    email.version += 1;
    await email.save();

    spinner.succeed(`Email sent successfully to ${chalk.cyan(company.email)}`);
    return true;
  } catch (error: any) {
    spinner.fail("Failed to send email");

    await Email.findByIdAndUpdate(emailId, {
      status: "failed",
      errorMessage: error.message,
      canResend: true,
    });

    console.error(chalk.red(`Error: ${error.message}`));
    return false;
  }
}

export async function sendMultipleEmails(
  emailIds: string[],
): Promise<{ success: number; failed: number }> {
  let success = 0;
  let failed = 0;

  const spinner = ora(`Sending ${emailIds.length} emails...`).start();

  for (const emailId of emailIds) {
    spinner.text = `Sending emails... (${success + failed}/${emailIds.length})`;

    const result = await sendSingleEmail(emailId);
    if (result) {
      success++;
    } else {
      failed++;
    }
  }

  spinner.succeed(
    `Sent ${chalk.green(success)} emails, ${chalk.red(failed)} failed`,
  );
  return { success, failed };
}
