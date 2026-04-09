import { FastifyInstance } from 'fastify';
import { prisma } from '../../libs/prisma';
import verifyAuth from '../../middlewares/auth-check-middleware';

export default function getProfileInfo(app: FastifyInstance) {
  app.get('/info', { preHandler: [verifyAuth] }, async (req, rep) => {
    const userId = req.user.id;

    const information = await prisma.practitioner.findUnique({
      where: { id: userId },
      omit: {
        email: true,
        password: true,
        role: true,
        creationDate: true,
        id: true,
      },
    });

    rep.send(information)
  });
}
