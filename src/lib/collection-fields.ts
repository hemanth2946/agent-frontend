import { z } from "zod";

export const text = (max: number) => z.string().trim().min(1, "Required").max(max);
export const optionalText = (max: number) => z.string().trim().max(max).default("");
export const order = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);

function isMedia(value: string) {
  if (/^\/(?![\/\\])[^\\\s]*$/.test(value)) return true;
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

export const media = z.string().trim().max(2048).refine(isMedia, "Enter an image or video URL.");
export const optionalMedia = z.union([media, z.literal("")]).default("");
