import dotenv  from "dotenv"
dotenv.config();


import Fastify from "fastify";
import cors from "@fastify/cors";
import { sequelize } from "./models/index.js";
import { eventRoutes } from "./routes/EventRoutes.js";

const app = Fastify({ logger: true })

await app.register(cors);
await app.register(eventRoutes, { prefix: "/events" })

app.setErrorHandler((err: Error, request, reply) => {
    if (err.name === "ValidationError") {
        return reply.status(400).send({ message: err.message })
    }

    app.log.error(err);
    return reply.status(500).send({ message: "Erro interno do servidor"})
})

const PORT = Number(process.env.PORT) || 3001;

async function start() {
  try {
    await sequelize.authenticate();
    app.log.info("Conexão com o banco de dados estabelecida.");

    await sequelize.sync();

    await app.listen({ port: PORT });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

start();