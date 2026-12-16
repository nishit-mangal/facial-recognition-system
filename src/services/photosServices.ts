import path from "path";
import fs from "node:fs/promises";
import { APIError } from "../classes/error.js";
import { scanDirectory } from "../utils/photosUtils.js";
import type { IPhoto, IScanResult } from "../interfaces/photosInterfaces.js";

export const scanPhotosLogic = async (folderPath: string) => {
	try {
		const resolvedPath = path.resolve(folderPath);
		const folderStats = await fs.stat(resolvedPath);
		if (!folderStats.isDirectory())
			throw new APIError("The supplied path is not a directory", 500);

		const photosScanned: IPhoto[] = await scanDirectory(resolvedPath);
		const result: IScanResult = {
			totalPhotos: photosScanned.length,
			photos: photosScanned
		};
		return result;
	} catch (err: any) {
		console.error("Error in fn::scanPhotosLogic:", err.message ?? err);
		return null;
	}
};
