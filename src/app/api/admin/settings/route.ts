import { NextRequest } from "next/server";
import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";
import { siteConfig } from "@/config/site";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const settingsFilePath = path.join(process.cwd(), "data", "admin-settings.json");

const defaultSettings = {
  siteName: siteConfig.name,
  siteDescription: siteConfig.description,
  email: siteConfig.contact.email,
  phone: siteConfig.contact.phone,
  address: siteConfig.contact.address,
  timezone: "UTC",
  notifications: true,
  emailNotifications: true,
  twoFactorAuth: false,
  statsProjects: 150,
  statsSatisfaction: 98,
  statsExperience: 12,
  statsTeam: 50,
};

async function readSettings() {
  try {
    const raw = await readFile(settingsFilePath, "utf8");
    return { ...defaultSettings, ...JSON.parse(raw) };
  } catch {
    return defaultSettings;
  }
}

async function writeSettings(settings: typeof defaultSettings) {
  await mkdir(path.dirname(settingsFilePath), { recursive: true });
  await writeFile(settingsFilePath, JSON.stringify(settings, null, 2), "utf8");
}

export async function GET(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    return sendSuccess(await readSettings(), "Settings loaded");
  } catch (error) {
    return sendValidationError(error);
  }
}

export async function PUT(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    const incoming = (await request.json()) as Partial<typeof defaultSettings>;
    const current = await readSettings();
    const nextSettings = {
      ...current,
      ...incoming,
    };

    await writeSettings(nextSettings);

    return sendSuccess(nextSettings, "Settings saved");
  } catch (error) {
    return sendValidationError(error);
  }
}
