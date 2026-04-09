import { FastifyReply, FastifyRequest } from 'fastify';
import { prisma } from '../libs/prisma';
import { verifyToken } from '../utils/auth-tokens';

export default async function verifyAuth(req: FastifyRequest, rep: FastifyReply) {
  const { authorization } = req.headers;

  if (!authorization) {
    return rep.status(401).send({
      message: 'Unauthorized.',
    });
  }

  const token = authorization.split(' ')[1];

  try {
    const { id } = verifyToken(token);

    const practitioner = await prisma.practitioner.findUnique({
      where: { id },
    });

    if (!practitioner)
      return rep.status(401).send({
        message: 'Invalid practitioner id.',
      });

    const { password: _, ...loggedPractitioner } = practitioner;

    req.user = loggedPractitioner;
  } catch (error) {
    rep.status(401).send({
      message: "Token inválido ou expirado."
    })
  }
}
