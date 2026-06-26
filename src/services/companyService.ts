import { Company, ICompany } from "../models/Company.js";
import ora from "ora";
import chalk from "chalk";

export async function addCompany(data: Partial<ICompany>): Promise<ICompany> {
  const spinner = ora("Adding company...").start();

  try {
    const company = await Company.create(data);
    spinner.succeed(
      `Company ${chalk.cyan(company.companyName)} added successfully`,
    );
    return company;
  } catch (error: any) {
    spinner.fail("Failed to add company");
    throw error;
  }
}

export async function listCompanies(): Promise<ICompany[]> {
  return await Company.find().sort({ createdAt: -1 });
}

export async function deleteCompany(id: string): Promise<boolean> {
  const spinner = ora("Deleting company...").start();

  try {
    await Company.findByIdAndDelete(id);
    spinner.succeed("Company deleted successfully");
    return true;
  } catch (error) {
    spinner.fail("Failed to delete company");
    return false;
  }
}

export async function getCompaniesWithoutEmails(): Promise<ICompany[]> {
  return await Company.aggregate([
    {
      $lookup: {
        from: "emails",
        localField: "_id",
        foreignField: "companyId",
        as: "existingEmails",
      },
    },
    {
      $match: {
        existingEmails: { $size: 0 },
      },
    },
  ]);
}

export async function getCompanyById(id: string): Promise<ICompany | null> {
  return await Company.findById(id);
}
