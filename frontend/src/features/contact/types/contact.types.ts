export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // honeypot, must stay empty
};
