import Joi from "joi";

export const createCardSchema = Joi.object({
  title: Joi.string().min(2).max(100).required(),
  subtitle: Joi.string().allow(""),
  description: Joi.string().allow(""),
  phone: Joi.string().allow(""),
  email: Joi.string().email().allow(""),
  web: Joi.string().uri().allow(""),
  imageUrl: Joi.string().uri().allow(""),
  imageAlt: Joi.string().allow(""),
  address: Joi.object({
    state: Joi.string().allow(""),
    country: Joi.string().allow(""),
    city: Joi.string().allow(""),
    street: Joi.string().allow(""),
    houseNumber: Joi.string().allow(""),
    zip: Joi.string().allow(""),
  }).default({}),
});

export const updateCardSchema = createCardSchema;
