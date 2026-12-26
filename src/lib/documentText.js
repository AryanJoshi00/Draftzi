import { formatLongDate } from "./dates";

const BLANK = "____________";
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const show = (value, question = "") => {
  const text = String(value ?? "").trim();
  if (!text) return "";
  // Plain numbers given for money questions read as rupees
  if (/amount|deposit|price|charges|penalty|rent\b/i.test(question) && /^[\d,\s]+(\.\d+)?$/.test(text)) {
    return `₹${Number(text.replace(/[,\s]/g, "")).toLocaleString("en-IN")}`;
  }
  return ISO_DATE.test(text) ? formatLongDate(text) : text;
};

export const getDocumentType = (title = "") => {
  const t = title.toLowerCase();
  if (/contract/.test(t)) return "Contract";
  if (/agreement|nda|mou|term sheet/.test(t)) return "Agreement";
  if (/letter/.test(t)) return "Letter";
  if (/notice/.test(t)) return "Notice";
  if (/deed/.test(t)) return "Deed";
  return "Other";
};

const signatures = (...names) =>
  `SIGNED BY THE PARTIES\n\n${names.map((n) => `${n || BLANK}\nSignature: ____________________    Date: ______________`).join("\n\n")}`;

const nda = (a) => [
  `This Non-Disclosure Agreement is made on ${a(3)} between:`,
  `(1) ${a(1)}, of ${a(2)} (the "Disclosing Party"); and\n(2) ${a(4)}, of ${a(5)} (the "Receiving Party").`,
  `1. Confidential Information\nThis covers the following information disclosed by the Disclosing Party: ${a(6)}.`,
  `2. Obligations\nThe Receiving Party will keep the Confidential Information secret, use it only for the purpose for which it was shared, and not disclose it to anyone else without written consent.`,
  `3. Exceptions\nThese obligations do not apply to information that is public through no fault of the Receiving Party, was already lawfully known to it, or must be disclosed by law.`,
  `4. Duration\nThe obligations continue for ${a(7)} year(s) from the date of this agreement.`,
  `5. Breach\nThe agreed amount payable for a breach is ${a(8)}.`,
  signatures(a(1), a(4)),
];

const rent = (a) => [
  `This Rent Agreement is made on ${a(3)} between:`,
  `(1) ${a(9)}, contact number ${a(10)} (the "Landlord"); and\n(2) ${a(1)}, of ${a(2)} (the "Tenant").`,
  `1. Property\nThe Landlord lets to the Tenant the property at ${a(4)} (type: ${a(11)}; furnishing: ${a(12)}).`,
  `2. Term\nThe tenancy starts on ${a(7)} and ends on ${a(8)}.`,
  `3. Rent and deposit\nThe monthly rent is ${a(5)}. The security deposit is ${a(6)}. Maintenance charges are ${a(13)}.`,
  `4. Notice\nEither party may end the tenancy by giving ${a(14)} days' written notice.`,
  `5. Special terms\n${a(15)}`,
  signatures(a(9), a(1)),
];

// answers: [{ id, question, answer }]
export const buildDocumentText = (title, answers) => {
  const byId = Object.fromEntries(answers.map((x) => [x.id, show(x.answer, x.question)]));
  const a = (id) => byId[id] || BLANK;
  let body;
  if (title === "NDA") body = nda(a);
  else if (title === "Rent Agreement") body = rent(a);
  else {
    const names = answers.filter((x) => /name\?/i.test(x.question)).map((x) => show(x.answer));
    body = [
      ...answers.map((x) => `${x.question.replace(/\?$/, "").replace(/^What (is|are) (the )?/i, "").replace(/^./, (c) => c.toUpperCase())}: ${show(x.answer, x.question) || BLANK}`),
      signatures(...(names.length ? names : [""])),
    ];
  }
  return [title.toUpperCase(), ...body, "Prepared with Draftzi, a student project. This is not legal advice; have it reviewed by a lawyer before signing."].join("\n\n");
};

const escapeHtml = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);

// Word opens HTML saved with a .doc extension
export const downloadDocument = (doc) => {
  const html = `<html><head><meta charset="utf-8"></head><body style="font-family:Georgia,serif;font-size:12pt">${escapeHtml(doc.content)
    .split("\n\n").map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("")}</body></html>`;
  const url = URL.createObjectURL(new Blob(["\ufeff", html], { type: "application/msword" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${doc.title} - ${doc.client}`.replace(/[\\/:*?"<>|]+/g, "-") + ".doc";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
