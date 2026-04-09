import fastify from "fastify";
import routes from './routes/routes';
import { ZodError } from 'zod';
import fastifyCookie from '@fastify/cookie';
import cors from '@fastify/cors'

export const app = fastify();

app.register(cors, {
  origin: [
    'http://localhost:3000',
    'http://192.168.0.16:3000',
  ],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true,
})

app.register(fastifyCookie, { secret: process.env.COOKIE_SECRET });

app.register(routes, { prefix: 'api/v1' });

app.setErrorHandler((error, _, rep) => {
  if (error instanceof ZodError) {
    const firstIssue = error.issues[0];
    return rep.status(400).send({
      message: firstIssue.message || 'Invalid input',
    });
  }

  return rep.status(500).send(error);
});