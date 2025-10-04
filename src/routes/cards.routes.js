import { Router } from "express";

import auth from "../middleware/auth.js";
import validate from "../middleware/validate.js";
import { createCardSchema, updateCardSchema } from "../validations/cards.schema.js";
import { create, getOne, like, list, myCards, remove, update } from "../controllers/cards.controller.js";

const r = Router();

r.get("/", list);
r.get("/my-cards", auth(), myCards);
r.get("/:id", getOne);
r.post("/", auth(), validate(createCardSchema), create);
r.put("/:id", auth(), validate(updateCardSchema), update);
r.patch("/:id", auth(), like);
r.delete("/:id", auth(), remove);

export default r;
