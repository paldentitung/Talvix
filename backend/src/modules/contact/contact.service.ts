import sendEmail from "../../utils/sendEmail.js";
type ContactInput = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const CONTACT_EMAIL = process.env.CONTACT_EMAIL;

export const sendContactMessageService = async (input: ContactInput) => {
  if (!CONTACT_EMAIL) {
    throw new Error("CONTACT_EMAIL is not configured");
  }

  await sendEmail({
    to: CONTACT_EMAIL,
    subject: `[Contact] ${input.subject}`,
    html: `
      <p><b>From:</b> ${esc(input.name)} &lt;${esc(input.email)}&gt;</p>
      <p>${esc(input.message).replace(/\n/g, "<br>")}</p>`,
  });
};
