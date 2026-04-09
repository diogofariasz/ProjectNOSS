import { FastifyInstance } from 'fastify';
import z from 'zod';
import { prisma } from '../../libs/prisma';
import verifyAuth from '../../middlewares/auth-check-middleware';

export default function getMyRequests(app: FastifyInstance) {
  const querySchema = z.object({
    page: z.coerce.number().min(1).default(1),
    perPage: z.coerce.number().min(1).max(50).default(10),
  });

  app.get('/requests', { preHandler: [verifyAuth] }, async (req, rep) => {
    const { page, perPage } = querySchema.parse(req.query);

    const userId = req.user.id;
    
    const totalCount = await prisma.request.count({
      where: {
        requesterId: userId,
      },
    });

    const requests = await prisma.request.findMany({
      where: {
        requesterId: userId,
      },
      omit: {
        requesterId: true,
        reviewerId: true
      },
      include: {
        reviewer: {
          omit: { 
            birth: true,
            contact: true,
            creationDate: true,
            email: true,
            id: true,
            medicationOrAllergy: true,
            password: true,
            responsibleContact: true,
            responsibleName: true,
            role: true,
          }
        }
      },
      orderBy: {
        creationDate: 'desc',
      },
      skip: (page - 1) * perPage,
      take: perPage,              
    });

    return rep.status(200).send({
      data: requests,
      meta: {
        page,
        perPage,
        totalCount,
        totalPages: Math.ceil(totalCount / perPage),
      },
    });
  });
}