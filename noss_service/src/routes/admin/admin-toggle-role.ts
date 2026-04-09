import { FastifyInstance } from 'fastify';
import z from 'zod';
import { prisma } from '../../libs/prisma';
import verifyAuth from '../../middlewares/auth-check-middleware';
import verifyAdmin from '../../middlewares/admin-check-middleware';

export default function toggleRole(app: FastifyInstance) {
  const paramsSchema = z.object({
    id: z.coerce.number(),
  });

  app.patch('/role/:id/toggle', { preHandler: [verifyAuth, verifyAdmin] }, async (req, rep) => {
    const { id } = paramsSchema.parse(req.params);


    const practitioner = await prisma.practitioner.findUnique({
      where: { id },
    });

    if (!practitioner) {
      return rep.status(404).send({ message: 'Praticante não encontrado.' });
    }

    const newRole = practitioner.role === 'NORMAL' ? 'MASTER' : 'NORMAL';

    const updatedPractitioner = await prisma.practitioner.update({
      where: { id },
      data: { role: newRole },
    });

    return rep.status(200).send({
      message: `Cargo do usuário ${updatedPractitioner.name} alterado com sucesso.`,
      newRole: updatedPractitioner.role,
    });
  });
}