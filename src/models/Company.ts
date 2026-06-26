import mongoose, { Schema, Document } from "mongoose";

export interface ICompany extends Document {
  companyName: string;
  industry: string;
  contactPerson: string;
  contactPosition: string; // سمت شخص (HR, CEO, etc.)
  email: string;
  phone?: string;
  description: string;
  additionalNotes: string; // توضیحات اضافه برای AI
  location?: string;
  website?: string;
  companySize?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CompanySchema = new Schema<ICompany>({
  companyName: { type: String, required: true },
  industry: { type: String, required: true },
  contactPerson: { type: String, required: true },
  contactPosition: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  description: { type: String, required: true },
  additionalNotes: { type: String, default: "" },
  location: { type: String },
  website: { type: String },
  companySize: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const Company = mongoose.model<ICompany>("Company", CompanySchema);
