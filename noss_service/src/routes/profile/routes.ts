import { FastifyInstance } from "fastify";
import getBelts from "./profile-get-belts";
import createBeltRequest from "./profile-create-belt-request";
import editBeltRequest from "./profile-edit-belt-request";
import cancelRequest from "./profile-cancel-request";
import getMyRequests from "./profile-get-requests";
import updateProfileInfo from './profile-update-info';
import getAcademy from "./profile-get-academy";
import getProfileInfo from "./profile-get-info";

export default function profileRoutes(app: FastifyInstance) {
  app.register(editBeltRequest)
  app.register(createBeltRequest)
  app.register(cancelRequest)
  app.register(getBelts);
  app.register(getMyRequests);
  app.register(updateProfileInfo);
  app.register(getAcademy);
  app.register(getProfileInfo);
}
