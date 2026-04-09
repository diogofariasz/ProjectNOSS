import { FastifyInstance } from 'fastify';
import z from 'zod';
import { prisma } from '../../libs/prisma';
import verifyAuth from '../../middlewares/auth-check-middleware';

export default function cancelRequest(app: FastifyInstance) {
  const cancelRequestParamsSchema = z.object({
    id: z.coerce.number(),
  });

  app.delete('/request/:id/cancel', { preHandler: [verifyAuth] }, async (req, rep) => {
    const { id } = cancelRequestParamsSchema.parse(req.params);

    const userId = req.user.id

    const request = await prisma.request.findUnique({
      where: { id },
    });

    if (!request) return rep.status(400).send({
      message: "Solicitação não encontrada."
    })

    if (request.requesterId !== userId) return rep.status(400).send({
      message: "Essa solicitação não pertence a você."
    })

    if (request.status !== "PENDING") return rep.status(400).send({
      message: "Essa solicitação não está pendente."
    })

    await prisma.request.delete({
      where: { id }
    })

    rep.status(200).send({
      message: "Solicitação cancelada."
    })
  });
}
