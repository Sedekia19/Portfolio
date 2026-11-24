/**
 * EmailJS configuration, read from Vite environment variables.
 * See `.env.example` and the README for setup instructions.
 */
export const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() ?? '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() ?? '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ?? '',
}

export const isEmailConfigured = Boolean(emailConfig.serviceId && emailConfig.templateId && emailConfig.publicKey)

export interface ContactPayload {
  name: string
  email: string
  subject: string
  message: string
}

/**
 * Sends the contact form through EmailJS. The SDK is loaded lazily so it
 * doesn't add to the initial bundle. Throws if the service isn't configured.
 *
 * Template variables available in EmailJS: {{from_name}}, {{from_email}},
 * {{reply_to}}, {{subject}}, {{message}}, {{name}}, {{email}}.
 */
export async function sendContactEmail(payload: ContactPayload): Promise<void> {
  if (!isEmailConfigured) {
    throw new Error('EMAIL_NOT_CONFIGURED')
  }
  const { default: emailjs } = await import('@emailjs/browser')
  await emailjs.send(
    emailConfig.serviceId,
    emailConfig.templateId,
    {
      from_name: payload.name,
      from_email: payload.email,
      reply_to: payload.email,
      name: payload.name,
      email: payload.email,
      subject: payload.subject,
      message: payload.message,
    },
    { publicKey: emailConfig.publicKey },
  )
}
