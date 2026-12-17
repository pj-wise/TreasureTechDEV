declare namespace NodeJS {
  interface ProcessEnv {
    /** Canonical origin, e.g. https://treasuretech.dev (no trailing slash). */
    NEXT_PUBLIC_SITE_URL?: string;
    /** Resend API key — enables email delivery of contact submissions. */
    RESEND_API_KEY?: string;
    /** Verified sender for Resend, e.g. "Treasure Tech <web@treasuretech.dev>". */
    CONTACT_FROM_EMAIL?: string;
    /** Inbox that receives leads. Defaults to info@treasuretech.dev. */
    CONTACT_TO_EMAIL?: string;
    /** Optional webhook (Zapier/Make/Slack/CRM) that receives every submission as JSON. */
    CONTACT_WEBHOOK_URL?: string;
  }
}
