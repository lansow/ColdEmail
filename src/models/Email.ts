import mongoose, { Schema, Document } from "mongoose";

export interface IEmail extends Document {
  companyId: mongoose.Types.ObjectId;
  subject: string;
  content: string;
  htmlContent: string;
  status: "generated" | "approved" | "sent" | "failed" | "draft";
  sentAt?: Date;
  errorMessage?: string;
  canResend: boolean;
  version: number;
  lastModifiedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

const EmailSchema = new Schema<IEmail>({
  companyId: {
    type: Schema.Types.ObjectId,
    ref: "Company",
    required: true,
  },
  subject: { type: String, required: true },
  content: { type: String, required: true },
  htmlContent: { type: String, required: true },
  status: {
    type: String,
    enum: ["generated", "approved", "sent", "failed", "draft"],
    default: "generated",
  },
  sentAt: { type: Date },
  errorMessage: { type: String },
  canResend: { type: Boolean, default: false },
  version: { type: Number, default: 1 },
  lastModifiedBy: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const Email = mongoose.model<IEmail>("Email", EmailSchema);
