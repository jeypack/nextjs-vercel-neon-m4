import "server-only";
import {del, put} from "@vercel/blob";

const IMAGE_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;

type ImageMimeType = keyof typeof IMAGE_TYPES;
export type ImageFolder = "avatars" | "recipes";

const DEFAULT_MAX_SIZE = 2 * 1024 * 1024;

export async function validateImage(
  file: unknown,
  maxSize = DEFAULT_MAX_SIZE,
): Promise<{
  contentType: ImageMimeType;
  extension: string;
}> {
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Bitte wähle ein Bild aus.");
  }

  if (file.size > maxSize) {
    throw new Error(
      `Das Bild darf maximal ${maxSize / 1024 / 1024} MB groß sein.`,
    );
  }

  const detectedType = await detectImageType(file);

  if (!detectedType || detectedType !== file.type) {
    throw new Error("Die Datei ist kein gültiges Bild.");
  }

  return {
    contentType: detectedType,
    extension: IMAGE_TYPES[detectedType],
  };
}

export async function uploadImage(
  file: File,
  folder: ImageFolder,
  userId: number | string,
  maxSize = DEFAULT_MAX_SIZE,
): Promise<string> {
  const {contentType, extension} = await validateImage(file, maxSize);

  const blob = await put(
    `${folder}/${userId}/${crypto.randomUUID()}.${extension}`,
    file,
    {
      access: "public",
      contentType,
    },
  );

  return blob.url;
}

export async function deleteImage(url: string): Promise<void> {
  await del(url);
}

async function detectImageType(file: File): Promise<ImageMimeType | null> {
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());

  // JPEG
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }

  // PNG
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "image/png";
  }

  // WebP: RIFF....WEBP
  if (
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
  ) {
    return "image/webp";
  }

  return null;
}
