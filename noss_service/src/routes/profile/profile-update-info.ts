import { FastifyInstance } from 'fastify';
import z from 'zod';
import { prisma } from '../../libs/prisma';
import verifyAuth from '../../middlewares/auth-check-middleware';

export default function updateProfileInfo(app: FastifyInstance) {
  const bodySchema = z.object({
    contact: z.string().optional(),
    responsibleName: z.string().optional(),
    responsibleContact: z.string().optional(),
    medicationOrAllergy: z.string().optional(),
  });

  app.put('/info', { preHandler: [verifyAuth] }, async (req, rep) => {
    const data = bodySchema.parse(req.body);
    
    const requesterId = req.user.id; 

    if (Object.keys(data).length === 0) {
      return rep.status(400).send({ message: 'Nenhum dado enviado para atualização.' });
    }

    try {
      const updatedPractitioner = await prisma.practitioner.update({
        where: { id: requesterId },
        data: {
          contact: data.contact,
          responsibleName: data.responsibleName,
          responsibleContact: data.responsibleContact,
          medicationOrAllergy: data.medicationOrAllergy,
        },
      });

      return rep.status(200).send({
        message: 'Informações atualizadas com sucesso.',
        practitioner: {
          id: updatedPractitioner.id,
          name: updatedPractitioner.name,
          contact: updatedPractitioner.contact,
          medicationOrAllergy: updatedPractitioner.medicationOrAllergy,
          responsibleName: updatedPractitioner.responsibleName,
        }
      });
    } catch (error) {
      return rep.status(404).send({ message: 'Usuário não encontrado.' });
    }
  });
}