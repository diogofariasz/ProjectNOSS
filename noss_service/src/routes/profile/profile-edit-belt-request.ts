import { FastifyInstance } from 'fastify';
import { prisma } from '../../libs/prisma';
import verifyAuth from '../../middlewares/auth-check-middleware';
import { editBeltSchema } from '../../schema/edit-belt-schema';

export default function editBeltRequest(app: FastifyInstance) {
  app.post('/request/edit', { preHandler: [verifyAuth] }, async (req, rep) => {
    const editedBelt = editBeltSchema.parse(req.body);

    const { id: beltId } = editedBelt;

    const request = await prisma.request.findFirst({
      where: {
        requesterId: req.user.id,
        type: 'EDIT_BELT',
        status: 'PENDING',
        payload: {
          path: 'id',
          equals: beltId,
        },
      },
    });

    if (request) {
      return rep.status(400).send({
        message: 'Já existe uma solicitação de edição pendente para essa faixa.',
      });
    }

    const currentBelt = await prisma.belt.findUnique({
      where: { id: beltId },
      include: {
        degrees: {
          omit: { beltId: true },
        },
      },
      omit: { id: true, practitionerId: true },
    });

    if (!currentBelt) {
      return rep.status(400).send({
        message: 'Essa faixa não existe.',
      });
    }

    const payload = {
      id: beltId,
      color: currentBelt.color,
      before: {
        ...currentBelt,
        color: undefined,
      },
      after: {
        ...editedBelt,
        id: undefined,
      },
    };

    const result = await prisma.request.create({
      data: {
        type: 'EDIT_BELT',
        payload: payload,
        requesterId: req.user.id,
      },
    });

    rep.status(200).send(result);
  });
}
