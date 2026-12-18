/**
 * Fix videos whose pixel aspect ratio (SAR/PAR) is not 1:1.
 *
 * fal's Kling endpoints (kling/v4/reference-to-video,
 * fal-ai/kling-video/o3/pro/video-to-video/reference) reject reference videos
 * with non-square pixels: input_value_error "Video has non-square pixels.
 * Pixel aspect ratio (PAR) must be 1:1". Some Android camera apps and video
 * editors encode H.264 MP4s with a near-square SAR such as 1216:1215 — a
 * ~0.08% deviation that is visually invisible but fails fal's validation.
 *
 * The SAR is carried by the MP4 'pasp' (pixel aspect ratio) box inside the
 * video sample entry (verified on a real user upload: pasp hSpacing=1216,
 * vSpacing=1215; deleting the box showed the H.264 VUI declares no aspect, so
 * the box is the only carrier). Rewriting the box bytes to 1:1 fixes the file
 * without re-encoding.
 *
 * Only near-square deviations (|h/v - 1| within MAX_SAR_DEVIATION) are
 * rewritten. Genuinely anamorphic videos (e.g. 2:1) are left untouched —
 * forcing 1:1 there would distort geometry and needs a real rescale, which is
 * out of scope here.
 *
 * Works on MP4/MOV (both ISO-BMFF). WebM is not handled (EBML container, rare).
 */

// Deviation from square SAR that we treat as an encoder artifact and fix in
// place. 1216:1215 is 0.08%; 2% comfortably covers it while never touching
// real anamorphic content.
const MAX_SAR_DEVIATION = 0.02;

// Container boxes whose children we descend into to find sample entries.
const CONTAINER_BOXES = new Set(['moov', 'trak', 'mdia', 'minf', 'stbl', 'stsd', 'edts', 'dinf']);

// Visual sample entries (avc1, hvc1, ...) hold child boxes (avcC, pasp, colr)
// after a fixed 86-byte body: 8 (size+type) + 6 (reserved) + 2
// (data_reference_index) + 78 (VisualSampleEntry fixed fields).
const VISUAL_SAMPLE_ENTRIES = new Set([
  'avc1', 'avc2', 'avc3', 'avc4', 'hvc1', 'hev1', 'av01',
  'mp4v', 's263', 'h263', 'vp08', 'vp09', 'ap4h', 'ap4x', 'apcn', 'apcs',
]);

export function fixNonSquarePixelAspect(
  body: Uint8Array<ArrayBuffer>
): { body: Uint8Array<ArrayBuffer>; fixed: boolean } {
  const view = new DataView(body.buffer, body.byteOffset, body.byteLength);
  let fixed = false;

  const walk = (start: number, end: number): void => {
    let pos = start;
    while (pos + 8 <= end) {
      let size = view.getUint32(pos);
      const type = String.fromCharCode(body[pos + 4], body[pos + 5], body[pos + 6], body[pos + 7]);
      let header = 8;
      if (size === 1) {
        // 64-bit largesize variant
        size = view.getUint32(pos + 8) * 2 ** 32 + view.getUint32(pos + 12);
        header = 16;
      } else if (size === 0) {
        // extends to end of enclosing box
        size = end - pos;
      }
      if (size < header || pos + size > end) {
        return; // malformed box — stop descending
      }

      if (type === 'pasp' && size >= 16) {
        const h = view.getUint32(pos + 8);
        const v = view.getUint32(pos + 12);
        if (h > 0 && v > 0 && h !== v && Math.abs(h / v - 1) <= MAX_SAR_DEVIATION) {
          view.setUint32(pos + 8, 1);
          view.setUint32(pos + 12, 1);
          fixed = true;
        }
      } else if (type === 'stsd') {
        // stsd: 8-byte header + version/flags (4) + entry_count (4) before children
        walk(pos + 16, pos + size);
      } else if (VISUAL_SAMPLE_ENTRIES.has(type)) {
        walk(pos + 86, pos + size);
      } else if (CONTAINER_BOXES.has(type)) {
        walk(pos + header, pos + size);
      }

      pos += size;
    }
  };

  walk(0, body.byteLength);
  return { body, fixed };
}
