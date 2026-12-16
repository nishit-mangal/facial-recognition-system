import Joi from "joi";

export const JScanPhotosSchema: Joi.ObjectSchema = Joi.object({
	folderPath: Joi.string().trim().required().messages({
		"string.base": "folderPath must be a string",
		"string.empty": "folderPath cannot be empty",
		"any.required": "folderPath is required"
	})
});
