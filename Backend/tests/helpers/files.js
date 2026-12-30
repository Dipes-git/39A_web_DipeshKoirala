// Tiny fake files built in memory. Only the first bytes (the signature) matter.
export const PNG = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0,
]);
export const PDF = Buffer.from("%PDF-1.4\n% test file\n");
export const TEXT = Buffer.from("I am only text");
export const asPng = { filename: "me.png", contentType: "image/png" };
export const asPdf = { filename: "notes.pdf", contentType: "application/pdf" };
