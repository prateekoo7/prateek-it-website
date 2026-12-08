import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

test("public/__forms.html exists with Netlify Forms contact skeleton", () => {
  const formsPath = path.join(root, "public", "__forms.html");
  assert.ok(fs.existsSync(formsPath), "public/__forms.html must exist");
  const html = fs.readFileSync(formsPath, "utf8");
  for (const token of [
    'name="contact"',
    'data-netlify="true"',
    'netlify-honeypot="website_url"',
    'name="form-name"',
    'name="name"',
    'name="contact"',
    'name="service"',
    'name="preferredMethod"',
    'name="message"',
  ]) {
    assert.ok(html.includes(token), `Missing ${token} in __forms.html`);
  }
});

test("all showcase WebP images exist and dead starter SVGs are removed", () => {
  const expectedWebp = [
    "hero-devices.webp",
    "hotel-website.webp",
    "clinic-website.webp",
    "ecommerce-store.webp",
    "mobile-app.webp",
  ];
  for (const file of expectedWebp) {
    const filePath = path.join(root, "public", "showcase", file);
    assert.ok(fs.existsSync(filePath), `Missing optimized asset ${file}`);
    const sizeKb = fs.statSync(filePath).size / 1024;
    assert.ok(sizeKb < 150, `${file} should be under 150 KB, got ${sizeKb.toFixed(1)} KB`);
  }

  for (const unused of [
    "public/file.svg",
    "public/globe.svg",
    "public/next.svg",
    "public/vercel.svg",
    "public/window.svg",
    "src/components/Reveal.tsx",
  ]) {
    assert.equal(
      fs.existsSync(path.join(root, unused)),
      false,
      `Unused artifact ${unused} should be removed`
    );
  }
});

test("contact validation rejects invalid inputs and accepts real phone/email", async () => {
  const { isValidContactDetail, validateContactInput } = await import(
    "../src/lib/contact-validation.ts"
  );

  assert.equal(isValidContactDetail("+91 80762 11044"), true);
  assert.equal(isValidContactDetail("9876543210"), true);
  assert.equal(isValidContactDetail("client@business.in"), true);
  assert.equal(isValidContactDetail("12345"), false);
  assert.equal(isValidContactDetail("aaaaa"), false);
  assert.equal(isValidContactDetail("invalid@nodot"), false);

  const bad = validateContactInput({
    name: "A",
    contact: "12345",
    message: "short",
  });
  assert.ok(bad.name);
  assert.ok(bad.contact);
  assert.ok(bad.message);

  const good = validateContactInput({
    name: "Rajesh Tiwari",
    contact: "+91 98765 43210",
    message: "Need a 5-page clinic website with WhatsApp enquiry.",
  });
  assert.deepEqual(good, {});

  const routeSrc = fs.readFileSync(
    path.join(root, "src", "app", "api", "contact", "route.ts"),
    "utf8"
  );
  assert.ok(routeSrc.includes("validateContactInput"));
  assert.ok(routeSrc.includes("checkWarmRateLimit"));
  assert.ok(routeSrc.includes("status: 429"));
  assert.ok(routeSrc.includes("RESEND_API_KEY"));
  assert.ok(routeSrc.includes("CONTACT_WEBHOOK_URL"));
});

const hasKey = (src, key) =>
  src.includes(`"${key}"`) || new RegExp(`\\b${key}\\s*:`).test(src);

test("EN and Hindi content cover identical services, pricing tiers, showcase items, and FAQs", () => {
  const servicesSrc = fs.readFileSync(
    path.join(root, "src", "content", "services.ts"),
    "utf8"
  );
  const pricingSrc = fs.readFileSync(
    path.join(root, "src", "content", "pricing.ts"),
    "utf8"
  );
  const showcaseSrc = fs.readFileSync(
    path.join(root, "src", "content", "showcase.ts"),
    "utf8"
  );
  const faqSrc = fs.readFileSync(
    path.join(root, "src", "content", "faq.ts"),
    "utf8"
  );
  const hiSrc = fs.readFileSync(
    path.join(root, "src", "content", "hi.ts"),
    "utf8"
  );

  for (const slug of [
    "website-development",
    "mobile-app-development",
    "seo",
    "digital-marketing",
  ]) {
    assert.ok(servicesSrc.includes(slug), `services.ts missing ${slug}`);
    assert.ok(hasKey(hiSrc, slug), `hi.ts missing service ${slug}`);
  }

  for (const showcaseId of [
    "hotel-hospitality",
    "clinic-healthcare",
    "ecommerce-store",
    "mobile-app",
  ]) {
    assert.ok(showcaseSrc.includes(showcaseId));
    assert.ok(hasKey(hiSrc, showcaseId), `hi.ts missing showcase ${showcaseId}`);
  }

  const tierIds = [...pricingSrc.matchAll(/id:\s*"([^"]+)"/g)].map(
    (m) => m[1]
  );
  assert.equal(tierIds.length, 8, "Expected 8 pricing tiers");
  for (const tierId of tierIds) {
    assert.ok(hasKey(hiSrc, tierId), `hi.ts missing tier ${tierId}`);
  }

  const faqIds = [...faqSrc.matchAll(/id:\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(faqIds.length >= 14, "Expected at least 14 FAQ entries");
  for (const id of faqIds) {
    assert.ok(hasKey(hiSrc, id), `hi.ts missing FAQ translation for ${id}`);
  }
});
