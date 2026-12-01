import nodemailer from 'nodemailer';

function getSmtpConfig() {
  return {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT || 587),
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.SMTP_FROM || 'Soporte Plataforma PIE CMDS <soporte.pie@cmds.cl>',
  };
}

export function isSmtpConfigured(): boolean {
  const cfg = getSmtpConfig();
  return Boolean(cfg.host && cfg.user && cfg.pass);
}

export async function enviarCorreoSeguridad(params: {
  to: string;
  subject: string;
  html: string;
}): Promise<{ enviado: boolean; motivo?: string }> {
  const cfg = getSmtpConfig();
  if (!cfg.host || !cfg.user || !cfg.pass) {
    return { enviado: false, motivo: 'SMTP no configurado en .env' };
  }
  try {
    const transporter = nodemailer.createTransport({
      host: cfg.host,
      port: cfg.port,
      secure: cfg.port === 465,
      requireTLS: cfg.port === 587,
      auth: { user: cfg.user, pass: cfg.pass },
    });
    await transporter.sendMail({
      from: cfg.from,
      replyTo: cfg.user,
      to: params.to,
      subject: params.subject,
      html: params.html,
    });
    return { enviado: true };
  } catch (err) {
    console.error('Error enviando correo SMTP:', err);
    return { enviado: false, motivo: 'Error de conexión SMTP' };
  }
}
