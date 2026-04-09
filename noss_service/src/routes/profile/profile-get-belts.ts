import { FastifyInstance } from 'fastify';
import { prisma } from '../../libs/prisma';
import verifyAuth from '../../middlewares/auth-check-middleware';

export default async function getBelts(app: FastifyInstance) {
  app.get('/belts', { preHandler: [verifyAuth] }, async (req, rep) => {
    const practitionerId = req.user.id;

    try {
      const belts = await prisma.belt.findMany({
        where: {
          practitionerId: practitionerId,
        },
        orderBy: {
          date: 'desc',
        },
        include: {
          degrees: {
            orderBy: { date: 'asc' },
          },
        },
      });

      return rep.status(200).send(belts);
    } catch (error) {
      console.error(error);
      return rep.status(500).send({ message: 'Erro ao buscar o histórico de faixas.' });
    }
  });
}
