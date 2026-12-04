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

    const payload = JSON.stringify({
      dob: String(dob).trim(),
      cityState: String(cityState).trim(),
      priorTraining: String(priorTraining).trim(),
      heardFrom: heardFrom ? String(heardFrom).trim() : "",
      goal: goal ? String(goal).trim() : "",
    });

    await prisma.lead.create({
      data: {
        name: String(fullName).trim(),
        phone: String(phone).trim(),
        course: String(programme).trim(),
        message: payload,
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