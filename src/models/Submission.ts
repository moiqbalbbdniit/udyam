import mongoose, { Schema, model, models } from "mongoose";

const SubmissionSchema = new Schema(
  {
    step: { type: String, required: true },
    data: { type: Object, required: true }
  },
  { timestamps: true }
);

export const Submission =
  models.Submission || model("Submission", SubmissionSchema);
