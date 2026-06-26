import { Email, IEmail } from "../models/Email.js";
import chalk from "chalk";

export async function listEmails(status?: string): Promise<IEmail[]> {
  const query: any = {};
  if (status) query.status = status;

  return await Email.find(query)
    .populate("companyId", "companyName email contactPerson contactPosition")
    .sort({ createdAt: -1 });
}

export async function getEmailById(id: string): Promise<IEmail | null> {
  return await Email.findById(id).populate(
    "companyId",
    "companyName email contactPerson contactPosition industry",
  );
}

export async function approveEmail(id: string): Promise<boolean> {
  const email = await Email.findById(id);
  if (!email) return false;

  email.status = "approved";
  await email.save();
  return true;
}

export async function approveMultipleEmails(ids: string[]): Promise<number> {
  const result = await Email.updateMany(
    { _id: { $in: ids }, status: "generated" },
    { status: "approved" },
  );
  return result.modifiedCount;
}

export async function deleteEmail(id: string): Promise<boolean> {
  const result = await Email.findByIdAndDelete(id);
  return !!result;
}

export async function deleteMultipleEmails(ids: string[]): Promise<number> {
  const result = await Email.deleteMany({ _id: { $in: ids } });
  return result.deletedCount;
}
