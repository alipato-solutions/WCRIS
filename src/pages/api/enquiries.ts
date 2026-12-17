import type { APIRoute } from "astro";
import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { tmpdir } from "node:os";
import { resolve, join } from "node:path";
import { services } from "../../data/services";

export const POST: APIRoute = async ({ request }) => {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return Response.json(
      { message: "Please send the completed enquiry form." },
      { status: 400 },
    );
  }
  function field(name: string) {
    const value = data.get(name);
    return typeof value === "string" ? value.trim() : "";
  }

  const name = field("contact_name");
  const company = field("company");
  const email = field("email");
  const phone = field("phone");
  const service = field("service");
  const fleetSize = field("fleet_size");
  const model = field("model");
  const visitLocation = field("visit_location");
  const preferredDate = field("preferred_date");
  const preferredTime = field("preferred_time");
  const route = field("route");

  if (
    !name ||
    name.length > 100 ||
    company.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    phone.length > 40 ||
    !services.includes(service) ||
    fleetSize.length > 40 ||
    model.length > 120 ||
    visitLocation.length > 160 ||
    preferredDate.length > 30 ||
    preferredTime.length > 60 ||
    !route ||
    route.length > 1500 ||
    field("website")
  ) {
    return Response.json(
      { message: "Please check your contact details and enquiry information." },
      { status: 400 },
    );
  }

  const defaultDir = process.env.VERCEL
    ? join(tmpdir(), "enquiries")
    : ".data/enquiries";
  const directory = resolve(process.env.ENQUIRY_DIR || defaultDir);
  const createdAt = new Date().toISOString();
  const payload = {
    createdAt,
    name,
    company,
    email,
    phone,
    service,
    fleetSize,
    model,
    visitLocation,
    preferredDate,
    preferredTime,
    route,
  };
  try {
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await writeFile(
      join(directory, randomUUID() + ".json"),
      JSON.stringify(payload, null, 2),
      { flag: "wx", mode: 0o600 },
    );
    if (process.env.VERCEL) {
      console.info("[enquiry]", JSON.stringify(payload));
    }
  } catch {
    return Response.json(
      { message: "Your enquiry could not be saved. Please try again." },
      { status: 503 },
    );
  }
  return Response.json({ success: true }, { status: 201 });
};
