import { FastifyInstance } from 'fastify';
import z from 'zod';
import { prisma } from '../../libs/prisma';
import verifyAuth from '../../middlewares/auth-check-middleware';
import verifyAdmin from '../../middlewares/admin-check-middleware';

export default function getStudentsList(app: FastifyInstance) {
  const querySchema = z.object({
    page: z.coerce.number().min(1).default(1),
    perPage: z.coerce.number().min(1).max(100).default(10),
    query: z.string().optional(),
  });

  app.get('/students', { preHandler: [verifyAuth, verifyAdmin] }, async (req, rep) => {
    const { page, perPage, query } = querySchema.parse(req.query);

    const whereClause = {
      role: 'NORMAL' as const,
      ...(query && {
        OR: [
          { name: { contains: query } },
          { email: { contains: query } },
        ],
      }),
    };

    const totalCount = await prisma.practitioner.count({
      where: whereClause,
    });

    const students = await prisma.practitioner.findMany({
      where: whereClause,
      select: {
        id: true,
        email: true,
        name: true,
        birth: true,
        creationDate: true,
      },
      orderBy: {
        name: 'asc',
      },
      take: perPage,
      skip: (page - 1) * perPage,
    });

    const totalPages = Math.ceil(totalCount / perPage);

    return rep.status(200).send({
      data: students,
      meta: {
        page,
        perPage,
        totalCount,
        totalPages,
      },
    });
  });
}