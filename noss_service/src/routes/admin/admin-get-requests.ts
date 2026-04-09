import { FastifyInstance } from 'fastify';
import z from 'zod';
import { prisma } from '../../libs/prisma';
import verifyAdmin from '../../middlewares/admin-check-middleware';
import verifyAuth from '../../middlewares/auth-check-middleware';

export default function getRequests(app: FastifyInstance) {
  const querySchema = z.object({
    page: z.coerce.number().min(1).default(1),
    perPage: z.coerce.number().min(1).max(50).default(10),
  });

  app.get('/requests', { preHandler: [verifyAuth, verifyAdmin] }, async (req, rep) => {
    const { page, perPage } = querySchema.parse(req.query);

    const totalCount = await prisma.request.count({
      where: {
        status: "PENDING"
      }
    });

    const requests = await prisma.request.findMany({
      orderBy: {
        creationDate: 'desc',
      },
      skip: (page - 1) * perPage,
      take: perPage,
      include: {
        requester: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true
          }
        }
      },
      where: {
        status: "PENDING"
      }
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