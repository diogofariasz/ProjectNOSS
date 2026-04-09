import { FastifyInstance } from 'fastify';
import { prisma } from '../../libs/prisma';
import verifyAuth from '../../middlewares/auth-check-middleware';
import verifyAdmin from '../../middlewares/admin-check-middleware';
import z from 'zod';

const beltsAdminSchema = z.object({
  userId: z.coerce.number()
}) 

export default async function getBelts(app: FastifyInstance) {
  app.get('/belts/:userId', { preHandler: [verifyAuth, verifyAdmin] }, async (req, rep) => {
    const { userId } = beltsAdminSchema.parse(req.params);

    try {
      const belts = await prisma.belt.findMany({
        where: {
          practitionerId: userId,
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
