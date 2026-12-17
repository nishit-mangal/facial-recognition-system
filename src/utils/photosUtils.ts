import path from "path";
import fs from "node:fs/promises";
import type {
	IPhoto,
	IPhotoWithFaces
} from "../interfaces/photosInterfaces.js";
import { SUPPORTED_EXTENSIONS } from "../constants/photosConstants.js";

export const scanDirectory = async (
	directoryPath: string
): Promise<IPhoto[]> => {
	try {
		const photos: IPhoto[] = [];

		const entries = await fs.readdir(directoryPath, {
			withFileTypes: true
		});

		for (const entry of entries) {
			const fullPath = path.join(directoryPath, entry.name);

			if (entry.isDirectory()) {
				photos.push(...(await scanDirectory(fullPath)));
				continue;
			}

			// Ignore symbolic links and unsupported files.
			if (!entry.isFile()) continue;

			const extension = path.extname(entry.name).toLowerCase();

			if (SUPPORTED_EXTENSIONS.has(extension)) {
				photos.push({
					fileName: entry.name,
					filePath: fullPath
				});
			}
		}

		return photos;
	} catch (err: any) {
		console.error("Error in fn::scanDirectory:", err.message ?? err);
		return [];
	}
};
