import { Request } from '@prisma/client';
import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import z from 'zod';
import { prisma } from '../../libs/prisma';
import verifyAuth from '../../middlewares/auth-check-middleware';
import { beltSchema } from '../../schema/belt-schema';
import { editBeltSchema } from '../../schema/edit-belt-schema';
import verifyAdmin from '../../middlewares/admin-check-middleware';

export default function approveRequest(app: FastifyInstance) {
  const paramsSchema = z.object({
    id: z.coerce.number(),
  });

  app.post(
    '/requests/:id/approve',
    { preHandler: [verifyAuth, verifyAdmin] }, 
    async (req, rep) => {
      const { id } = paramsSchema.parse(req.params);

      const request = await prisma.request.findUnique({
        where: { id },
      });

      if (!request)
        return rep.status(404).send({
          message: 'Essa requisição não foi encontrada.',
        });

      const isPending = request.status === 'PENDING';

      if (!isPending)
        return rep.status(400).send({
          message: 'Essa requisição não está pendente.',
        });

      // const isOwner = request.requesterId == req.user.id

      // if (isOwner) return rep.status(400).send({
      //   message: "Você não pode aceitar uma solicitação sua."
      // })

      switch (request.type) {
        case 'CREATE_BELT':
          return handleCreateBeltRequest(request, req, rep);
        case 'EDIT_BELT':
          return handleEditBeltRequest(request, req, rep);
        default:
          return rep.status(500).send({ message: 'Tipo de requisição não reconhecido.' });
      }
    }
  );
}

// TODO: melhorar isso
async function handleApproveRequest(request: Request, req: FastifyRequest) {
  const user = req.user;

  await prisma.request.update({
    where: {
      id: request.id,
    },
    data: {
      reviewDate: new Date(),
      reviewerId: user.id,
      status: 'ACCEPTED',
    },
  });
}

async function handleEditBeltRequest(request: Request, req: FastifyRequest, rep: FastifyReply) {
  const payload = request.payload as any;

  const beltId = payload.id; // TODO: tipar isso um dia
  const edit = payload.after; // TODO: tipar isso um dia

  const { date, degrees } = editBeltSchema.partial({ id: true }).parse(edit);

  await handleApproveRequest(request, req);

  if (degrees === undefined) {
    const belt = await prisma.belt.update({
      where: { id: beltId },
      data: { date: new Date(date) },
      include: { degrees: true },
    });

    return rep.send(belt);
  }

  if (degrees.length === 0) {
    const belt = await prisma.belt.update({
      where: { id: beltId },
      data: {
        date: new Date(date),
        degrees: { deleteMany: {} },
      },
      include: { degrees: true },
    });

    return rep.send(belt);
  }

  const current = await prisma.degree.findMany({ where: { beltId } });
  const currentIds = current.map((d) => d.id);
  const incomingIds = degrees.filter((d) => d.id).map((d) => d.id!);

  const idsToDelete = currentIds.filter((id) => !incomingIds.includes(id));
  const toCreate = degrees.filter((d) => !d.id);
  const toUpdate = degrees.filter((d) => d.id);

  const result = await prisma.belt.update({
    where: { id: beltId },
    data: {
      date: new Date(date),

      degrees: {
        deleteMany: { id: { in: idsToDelete } },
        create: toCreate.map((d) => ({ date: new Date(d.date) })),
        update: toUpdate.map((d) => ({
          where: { id: d.id },
          data: { date: new Date(d.date) },
        })),
      },
    },
    include: { degrees: true },
  });

  return rep.send(result);
}

async function handleCreateBeltRequest(request: Request, req: FastifyRequest, rep: FastifyReply) {
  const { date, color, degrees } = beltSchema.parse(request.payload as any);

  await handleApproveRequest(request, req);

  if (degrees === undefined || degrees.length === 0) {
    const belt = await prisma.belt.create({
      data: {
        date,
        color,
        practitionerId: request.requesterId,
      },
    });

    return rep.status(200).send(belt);
  }

  const belt = await prisma.belt.create({
    data: {
      date,
      color,
      practitionerId: request.requesterId,
      degrees: {
        create: degrees.map((d) => ({
          date: d.date,
        })),
      },
    },
    include: {
      degrees: true,
    },
  });

  rep.status(200).send(belt);
}
