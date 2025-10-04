import { Router } from "express";

import auth, { requireAdmin } from "../middleware/auth.js";
import validate from "../middleware/validate.js";
import { loginSchema, registerSchema, updateUserSchema } from "../validations/users.schema.js";
import {
  getAll,
  getOne,
  login,
  register,
  removeUser,
  toggleBusiness,
  update,
} from "../controllers/users.controller.js";

const r = Router();

r.post("/", validate(registerSchema), register);
r.post("/login", validate(loginSchema), login);
r.get("/", auth(), requireAdmin, getAll);
r.get("/:id", auth(), getOne);
r.put("/:id", auth(), validate(updateUserSchema), update);
r.patch("/:id", auth(), toggleBusiness);
r.delete("/:id", auth(), removeUser);

export default r;
