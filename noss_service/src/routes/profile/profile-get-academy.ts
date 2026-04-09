import { FastifyInstance } from 'fastify';
import NodeCache from 'node-cache';
import { prisma } from '../../libs/prisma';
import verifyAuth from '../../middlewares/auth-check-middleware';
import z from 'zod';

const cache = new NodeCache({ stdTTL: 60 * 60 * 2, checkperiod: 60 * 30 });

const querySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  perPage: z.coerce.number().min(1).max(50).default(10),
});

export default function getAcademy(app: FastifyInstance) {
  app.get('/academy', { preHandler: [verifyAuth] }, async (req, rep) => {
    const { page, perPage } = querySchema.parse(req.query);
    const offset = (page - 1) * perPage;

    const cacheKey = `students:page:${page}:limit:${perPage}`;
    const cached = cache.get(cacheKey);
    if (cached) {
      return rep.send(cached);
    }

    const totalCount = await prisma.practitioner.count();

    const practitioners = await prisma.$queryRawUnsafe<any[]>(`
      SELECT
        ROW_NUMBER() OVER (
          ORDER BY
            CASE b.color
              WHEN 'WHITE' THEN 1
              WHEN 'GRAY' THEN 2
              WHEN 'YELLOW' THEN 3
              WHEN 'ORANGE' THEN 4
              WHEN 'GREEN' THEN 5
              WHEN 'BLUE' THEN 6
              WHEN 'PURPLE' THEN 7
              WHEN 'BROWN' THEN 8
              WHEN 'BLACK' THEN 9
            END DESC,
            COUNT(d.id) DESC
        ) AS position,
        p.id,
        p.name,
        b.color,
        b.date AS belt_date,
        MAX(d.date) AS last_degree_date,
        COUNT(d.id) AS degree_count
      FROM "Practitioner" p
      JOIN "Belt" b
        ON b.id = (
          SELECT b2.id
          FROM "Belt" b2
          WHERE b2."practitionerId" = p.id
          ORDER BY b2.date DESC
          LIMIT 1
        )
      LEFT JOIN "Degree" d
        ON d."beltId" = b.id
      GROUP BY
        p.id,
        p.name,
        b.color,
        b.date
      ORDER BY
        CASE b.color
          WHEN 'WHITE' THEN 1
          WHEN 'GRAY' THEN 2
          WHEN 'YELLOW' THEN 3
          WHEN 'ORANGE' THEN 4
          WHEN 'GREEN' THEN 5
          WHEN 'BLUE' THEN 6
          WHEN 'PURPLE' THEN 7
          WHEN 'BROWN' THEN 8
          WHEN 'BLACK' THEN 9
        END DESC,
        degree_count DESC
      LIMIT ${perPage}
      OFFSET ${offset};
    `);

    const safePractitioners = practitioners.map((p) => ({
      position: Number(p.position),
      id: Number(p.id),
      name: String(p.name),
      color: String(p.color),
      belt_date: new Date(p.belt_date),
      last_degree_date: p.last_degree_date ? new Date(Number(p.last_degree_date)) : null,
      degree_count: Number(p.degree_count),
    }));

    const response = {
      data: safePractitioners,
      meta: {
        page,
        perPage,
        totalCount,
        totalPages: Math.ceil(totalCount / perPage),
      },
    };

    cache.set(cacheKey, response);

    return rep.send(response);
  });
}
