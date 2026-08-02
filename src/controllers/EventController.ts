import type { FastifyRequest, FastifyReply } from "fastify";
import { EventService } from "../services/EventService.js";

const eventService = new EventService();

interface OrderCreatedBody {
    customerName: string;
    customerEmail: string;
    orderId: string;
}

export class EventController {
    async orderCreated(
        request: FastifyRequest<{ Body: OrderCreatedBody }>,
        reply: FastifyReply
    ) {
        const result = await eventService.handleOrderCreated(request.body);

        return reply.status(201).send({
            message: "Evento processado, e-mail enviado.",
            event: result.event,
            emailPreviewUrl: result.emailPreviewUrl,
        });
    }

    async list(request: FastifyRequest, reply: FastifyReply) {
        const events = await eventService.listEvents();
        return reply.status(200).send(events);
    }
}