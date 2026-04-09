import { FastifyInstance } from 'fastify';
import { prisma } from '../../libs/prisma';
import verifyAuth from '../../middlewares/auth-check-middleware';
import { beltSchema } from '../../schema/belt-schema';

export default function createBeltRequest(app: FastifyInstance) {
  app.post('/request/create', { preHandler: [verifyAuth] }, async (req, rep) => {
    const payload = beltSchema.parse(req.body);

    const userId = req.user.id;
    const { color } = payload;

    const belt = await prisma.belt.findUnique({
      where: {
        practitionerId_color: {
          color,
          practitionerId: userId,
        },
      },
    });

    if (belt) {
      return rep.status(400).send({
        message: 'Já existe uma faixa com essa cor.',
      });
    }

    const request = await prisma.request.findFirst({
      where: {
        requesterId: userId,
        type: 'CREATE_BELT',
        status: 'PENDING',
        payload: {
          path: 'color',
          equals: color,
        },
      },
    });

    if (request) {
      return rep.status(400).send({
        message: 'Já existe uma solicitação de criação pendente para essa cor de faixa.',
      });
    }

    const result = await prisma.request.create({
      data: {
        type: 'CREATE_BELT',
        payload,
        requesterId: userId,
      },
    });

    rep.status(200).send(result);
  });
}
