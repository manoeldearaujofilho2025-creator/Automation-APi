import nodemailer from "nodemailer";
import { getTransporter } from "../config/mailer.js";

interface SendOrderConfirmationInput {
  to: string;
  customerName: string;
  orderId: string;
}

export class EmailService {
  async sendOrderConfirmation(data: SendOrderConfirmationInput) {
    const transporter = await getTransporter();

    const info = await transporter.sendMail({
      from:
        process.env.SMTP_FROM || "Automation API <no-reply@automation-api.com",
      to: data.to,
      subject: `Pedido #${data.orderId} confirmado`,
      text: `Olá, ${data.customerName}! Recebemos seu pedido #${data.orderId} e já estamos processando.`,
      html: `<p>Olá, <strong> ${data.customerName}</strong>!</p><p>Recebemos seu pedido <strong>#${data.orderId}</strong> e já estamos processando.</p>`,
    });

    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
        console.log("Preview do e-mail:", previewUrl);
    }

    return { messageId: info.messageId, previewUrl: previewUrl || null};
  }
}
