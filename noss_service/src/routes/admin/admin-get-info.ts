import { FastifyInstance } from 'fastify';
import { prisma } from '../../libs/prisma';
import verifyAuth from '../../middlewares/auth-check-middleware';
import verifyAdmin from '../../middlewares/admin-check-middleware';
import z from 'zod';

const infoAdminSchema = z.object({
  userId: z.coerce.number()
}) 

export default function getInfo(app: FastifyInstance) {
  app.get('/info/:userId', { preHandler: [verifyAuth, verifyAdmin] }, async (req, rep) => {
    const { userId } = infoAdminSchema.parse(req.params)

    const information = await prisma.practitioner.findUnique({
      where: { id: userId },
      omit: {
        email: true,
        password: true,
        // role: true,
        creationDate: true,
        id: true,
      },
    });

    if (!information) {
      rep.status(400).send("Este usuário não existe.")
    }

    rep.send(information)
  });
}
