import { Role } from "@prisma/client";
import { FastifyReply, FastifyRequest } from "fastify";

export default async function verifyAdmin(req: FastifyRequest, rep: FastifyReply) {
  if (req.user.role !== Role.MASTER) {
    return rep.status(401).send({
      message: "Invalid role"
    })
  }
}