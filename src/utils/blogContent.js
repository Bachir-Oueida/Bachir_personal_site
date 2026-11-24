import blogsData from "../data/blogs";

// --- HTML cleanup for syndicated article bodies -----------------------------

// Removes every <div ...> whose opening tag matches `test`, including nested divs.
function stripDivs(html, test) {
  let out = html;
  const open = /<div\b[^>]*>/gi;
  let match;
  // Re-scan after each removal because indexes shift.
  while ((match = open.exec(out))) {
    if (!test(match[0])) continue;
    let depth = 1;
    const tag = /<\/?div\b[^>]*>/gi;
    tag.lastIndex = match.index + match[0].length;
    let end = -1;
    let t;
    while ((t = tag.exec(out))) {
      depth += t[0][1] === "/" ? -1 : 1;
      if (depth === 0) {
        end = t.index + t[0].length;
        break;
      }
    }
    if (end === -1) continue;
    out = out.slice(0, match.index) + out.slice(end);
    open.lastIndex = match.index;
  }
  return out;
}

const looksLikeFilename = (alt) =>
  alt.length > 0 && !/\s/.test(alt) && /[-_]/.test(alt);

export function sanitizeBlogHtml(html, title = "") {
  let out = String(html || "");
  out = out.replace(/<script[\s\S]*?<\/script>/gi, "");
  out = out.replace(/<iframe[\s\S]*?<\/iframe>/gi, "");
  out = stripDivs(out, (tag) => /adthrive|advertisement|google_ads_iframe|upo-label/i.test(tag));
  // Replace filename-style alt text with something descriptive.
  out = out.replace(/<img\b[^>]*>/gi, (img) =>
    img.replace(/\balt="([^"]*)"/i, (full, alt) =>
      looksLikeFilename(alt) ? `alt="${String(title).replace(/"/g, "&quot;")} (article image)"` : full
    )
  );
  return out;
}

// --- Duplicate (syndicated copy) detection ----------------------------------

const toText = (html) =>
  String(html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

const sentenceSet = (html) =>
  new Set(
    toText(html)
      .split(/(?<=[.!?])\s+/)
      .filter((s) => s.length > 80)
  );

let canonicalMap = null;

function buildCanonicalMap() {
  const ordered = [...blogsData].sort(
    (a, b) =>
      new Date(a.publishedDate) - new Date(b.publishedDate) || a.id - b.id
  );
  const sets = new Map(ordered.map((b) => [b.slug, sentenceSet(b.content)]));
  const map = new Map();

  ordered.forEach((blog, index) => {
    const mine = sets.get(blog.slug);
    let original = null;
    if (mine.size > 0) {
      for (let j = 0; j < index; j++) {
        const other = ordered[j];
        const theirs = sets.get(other.slug);
        let shared = 0;
        for (const s of mine) if (theirs.has(s)) shared++;
        if (shared / mine.size >= 0.6) {
          original = map.get(other.slug) || other.slug;
          break;
        }
      }
    }
    map.set(blog.slug, original || blog.slug);
  });
  return map;
}

// Returns the slug of the earliest article this one substantially copies,
// or its own slug when it is original.
export function getCanonicalBlogSlug(slug) {
  if (!canonicalMap) canonicalMap = buildCanonicalMap();
  return canonicalMap.get(slug) || slug;
}

export function isDuplicateBlog(slug) {
  return getCanonicalBlogSlug(slug) !== slug;
}
