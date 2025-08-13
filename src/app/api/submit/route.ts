import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Submission } from "@/models/Submission";
import { z } from "zod";
import schema from "@/app/data/udyam_step1_step2_schema.json";

// Build dynamic validation schema
const createValidationSchema = (fields: any[]) => {
  const shape: any = {};
  fields.forEach((f) => {
    let validator = z.string();
    if (f.required) validator = validator.min(1, `${f.label} is required`);
    if (f.pattern) validator = validator.regex(new RegExp(f.pattern), `Invalid ${f.label}`);
    if (f.maxlength) validator = validator.max(f.maxlength, `${f.label} too long`);
    if (f.minlength) validator = validator.min(f.minlength, `${f.label} too short`);
    shape[f.name] = validator;
  });
  return z.object(shape);
};

const step1Schema = createValidationSchema(schema.fields.filter((f) => f.step === "step-1"));
const step2Schema = createValidationSchema(schema.fields.filter((f) => f.step === "step-2"));

export async function POST(req: Request) {
  await connectDB();
  const { step, data } = await req.json();

  const validator = step === "step-1" ? step1Schema : step2Schema;
  const validation = validator.safeParse(data);

  if (!validation.success) {
    return NextResponse.json({ errors: validation.error.issues }, { status: 400 });
  }

  const submission = await Submission.create({ step, data });

  return NextResponse.json({ message: "Submission saved successfully", id: submission._id });
}
