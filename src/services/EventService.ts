import { EventLogRepository } from "../repositories/EventLogRepository.js";
import { EmailService } from "./EmailService.js";

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

interface OrderCreatedPayload {
  customerName: string;
  customerEmail: string;
  orderId: string;
}

export class EventService {
  private eventLogRepository = new EventLogRepository();
  private emailService = new EmailService();

  async handleOrderCreated(payload: OrderCreatedPayload) {
    const { customerName, customerEmail, orderId } = payload;

    if (!customerName || !customerEmail || !orderId) {
      throw new ValidationError(
        "customerName, customerEmail e orderId são obrigatórios"
      );
    }

    const event = await this.eventLogRepository.create({
      type: "order.created",
      payload,
      recipientEmail: customerEmail,
    });

    try {
      const result = await this.emailService.sendOrderConfirmation({
        to: customerEmail,
        customerName,
        orderId,
      });

      await this.eventLogRepository.updateStatus(event, "sent");

      return { event, emailPreviewUrl: result.previewUrl };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erro ao enviar e-mail";
      await this.eventLogRepository.updateStatus(event, "failed", message);
      throw err;
    }
  }

  async listEvents() {
    return this.eventLogRepository.findAll();
  }
}