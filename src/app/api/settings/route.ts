import { NextRequest } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { siteConfig } from "@/config/site";
import { sendSuccess } from "@/lib/api/http";

export const dynamic = "force-dynamic";

const settingsFilePath = path.join(process.cwd(), "data", "admin-settings.json");

const defaultSettings = {
  siteName: siteConfig.name,
  siteDescription: siteConfig.description,
  email: siteConfig.contact.email,
  phone: siteConfig.contact.phone,
  address: siteConfig.contact.address,
  statsProjects: 25,
  statsSatisfaction: 98,
  statsExperience: 3,
  statsTeam: 15,
};

async function readSettings() {
  try {
    const raw = await readFile(settingsFilePath, "utf8");
    return { ...defaultSettings, ...JSON.parse(raw) };
  } catch {
    return defaultSettings;
  }
}

export async function GET(request: NextRequest) {
  try {
    const settings = await readSettings();
    
    // Only return safe, public configuration details
    const publicSettings = {
      siteName: settings.siteName,
      siteDescription: settings.siteDescription,
      email: settings.email,
      phone: settings.phone,
      address: settings.address,
      statsProjects: Number(settings.statsProjects ?? defaultSettings.statsProjects),
      statsSatisfaction: Number(settings.statsSatisfaction ?? defaultSettings.statsSatisfaction),
      statsExperience: Number(settings.statsExperience ?? defaultSettings.statsExperience),
      statsTeam: Number(settings.statsTeam ?? defaultSettings.statsTeam),
    };

    return sendSuccess(publicSettings, "Settings loaded");
  } catch {
    return sendSuccess(defaultSettings, "Settings loaded from fallback");
  }
}
