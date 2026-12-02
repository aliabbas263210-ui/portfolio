import { NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongodb";

export const runtime = "nodejs";

const MAX_REQUEST_BYTES = 16_000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_REQUEST_BYTES) {
    return NextResponse.json({ error: "The message is too large." }, { status: 413 });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }

  if (typeof payload.website === "string" && payload.website.trim()) {
    return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json({ error: "Name must be between 2 and 80 characters." }, { status: 400 });
  }
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (message.length < 10 || message.length > 3000) {
    return NextResponse.json({ error: "Message must be between 10 and 3,000 characters." }, { status: 400 });
  }
  if (!process.env.MONGODB_URI) {
    return NextResponse.json(
      { error: "The contact form is not configured yet. Please email directly." },
      { status: 503 },
    );
  }

  try {
    const client = await getMongoClient();
    const database = client.db(process.env.MONGODB_DB || "ali_portfolio");
    await database.collection("contact_messages").insertOne({
      name,
      email,
      message,
      createdAt: new Date(),
    });
  } catch (error) {
    console.error("Could not store contact message in MongoDB.", {
      name: error instanceof Error ? error.name : "UnknownError",
      code: error && typeof error === "object" && "code" in error ? error.code : undefined,
    });
    return NextResponse.json(
      { error: "We could not save your message. Please email directly." },
      { status: 503 },
    );
  }

  return NextResponse.json({ message: "Thanks — your message has been sent." }, { status: 201 });
}
