import { Practitioner, Role } from "@prisma/client";


declare module 'fastify' {

  interface loggedPractitioner {
    id: number;
    name: string;
    email: string;
    birth: Date;
    contact: string;
    responsibleName: string;
    responsibleContact: string;
    medicationOrAllergy: string;
    role: Role;
    creationDate: Date;
  }

  interface FastifyRequest {
    user: loggedPractitioner
  }
}