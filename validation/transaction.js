const Joi = require('joi');

const borrowSchema = Joi.object({
  userId: Joi.string().required(),
  bookId: Joi.string().required()
});

module.exports = { borrowSchema };
