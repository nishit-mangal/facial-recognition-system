import { JScanPhotosSchema } from "../validations/photosValidation.js";
import { APIError } from "../classes/error.js";
import { scanPhotosLogic } from "../services/photosServices.js";

export const scanPhotos = async (req: any, res: any) => {
	const response = {
		isSuccess: false,
		message: "Internal Server Error",
		data: null as any
	};
	try {
		// Logic to scan photos goes here
		const { error } = JScanPhotosSchema.validate(req.body);
		if (error) {
			response.message = error.details[0]?.message ?? "Invalid request";
			throw new APIError(response.message, 400);
		}
		const { folderPath } = req.body;
		// Assuming scanPhotosLogic is a function that handles the scanning of photos
		const result = await scanPhotosLogic(folderPath);
		if (!result) throw new APIError("Failed to scan photos", 500);

		response.isSuccess = true;
		response.message = "Photos scanned successfully";
		response.data = result;
		return res.status(200).json(response);
	} catch (err: any) {
		console.error("Error in fn::scanPhotos:", err.message ?? err);
		response.message = err.message ?? "Internal Server Error";
		return res.status(err.statusCode ?? 500).json(response);
	}
};
