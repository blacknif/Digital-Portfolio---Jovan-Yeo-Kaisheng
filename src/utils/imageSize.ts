import fs from "fs";
import path from "path";

/**
 * Reads the width and height of a JPEG or PNG in /public at build time, so the
 * page can reserve the right amount of space before the image loads (this stops
 * the page jumping while you scroll). Returns null for anything else.
 */
export function getImageSize(src: string): { width: number; height: number } | null {
  if (!src.startsWith("/")) return null;
  const file = path.join(process.cwd(), "public", decodeURI(src.split(/[?#]/)[0]));
  let buf: Buffer;
  try {
    buf = fs.readFileSync(file);
  } catch {
    return null;
  }

  // PNG: width and height are in the IHDR chunk.
  if (buf.length > 24 && buf.toString("ascii", 1, 4) === "PNG") {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }

  // JPEG: walk the segments until a start-of-frame marker.
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset++;
        continue;
      }
      const marker = buf[offset + 1];
      const length = buf.readUInt16BE(offset + 2);
      const isFrame =
        marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
      if (isFrame) {
        return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) };
      }
      offset += 2 + length;
    }
  }
  return null;
}
