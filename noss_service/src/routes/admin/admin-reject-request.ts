import { FastifyInstance } from 'fastify';
import z from 'zod';
import { prisma } from '../../libs/prisma';
import verifyAdmin from '../../middlewares/admin-check-middleware';
import verifyAuth from '../../middlewares/auth-check-middleware';

export default function rejectRequest(app: FastifyInstance) {
  const paramsSchema = z.object({
    id: z.coerce.number(),
  });

  const bodySchema = z.object({
    message: z.string().optional(),
  });

  app.post('/requests/:id/reject', { preHandler: [verifyAuth, verifyAdmin] }, async (req, rep) => {
    const { id } = paramsSchema.parse(req.params);
    const bodyResult = bodySchema.safeParse(req.body);
    const denialMessage = bodyResult.success ? bodyResult.data.message : undefined;

    const request = await prisma.request.findUnique({
      where: { id },
    });

    if (!request) {
      return rep.status(404).send({
        message: 'Solicitação não encontrada.',
      });
    }

    // Restrição
    if (request.status !== 'PENDING') {
      return rep.status(400).send({
        message: 'Esta solicitação não está pendente e não pode ser recusada.',
      });
    }

    // Atualiza para recusado
    const updatedRequest = await prisma.request.update({
      where: { id },
      data: {
        status: 'REFUSED',
        reviewerId: req.user.id,
        reviewDate: new Date(),
        message: denialMessage ?? request.message,
      },
    });

    return rep.status(200).send({
      message: 'Solicitação recusada com sucesso.',
      request: updatedRequest,
    });
  });
}
