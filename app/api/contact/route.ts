import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      fullName,
      phone,
      dob,
      cityState,
      priorTraining,
      programme,
      heardFrom,
      goal,
    } = body;

    if (!fullName || !phone || !dob || !cityState || !priorTraining || !programme) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const details = [
      `DOB: ${dob}`,
      `Location: ${cityState}`,
      `Prior Acting/Dance Training: ${priorTraining}`,
      heardFrom ? `Heard From: ${heardFrom}` : null,
      goal ? `Goal: ${goal}` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    await prisma.lead.create({
      data: {
        name: String(fullName).trim(),
        phone: String(phone).trim(),
        course: String(programme).trim(),
        message: details || null,
        status: "NEW",
      },
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Error saving lead:", err);
    return NextResponse.json(
      { error: "Failed to save enquiry." },
      { status: 500 }
    );
  }
}