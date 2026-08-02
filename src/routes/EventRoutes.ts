import { type FastifyInstance } from "fastify";
import { EventController } from "../controllers/EventController.js";

const eventController = new EventController();

export async function eventRoutes(fastify: FastifyInstance) {
    fastify.post("/orders", (request, reply) =>
        eventController.orderCreated(request as any, reply)
    );

    fastify.get("/", (request, reply) => eventController.list(request, reply))

}