import path from "path";
import fs from "node:fs/promises";
import { APIError } from "../classes/error.js";
import { scanDirectory } from "../utils/photosUtils.js";
import type {
	IDetectedFace,
	IPhoto,
	IPhotoWithFaces,
	IScanResult
} from "../interfaces/photosInterfaces.js";
import { loadImage, createCanvas } from "canvas";
import { faceapi } from "./faceService.js";

export const scanPhotosLogic = async (folderPath: string) => {
	try {
		const resolvedPath = path.resolve(folderPath);
		const folderStats = await fs.stat(resolvedPath);
		if (!folderStats.isDirectory())
			throw new APIError("The supplied path is not a directory", 500);

		const photosScanned: IPhoto[] = await scanDirectory(resolvedPath);

		const photosWithFaces: IPhotoWithFaces[] = await Promise.all(
			photosScanned.map(async (photo) => {
				try {
					const faces = await detectFacesInImage(photo.filePath);

					return {
						...photo,
						faces
					};
				} catch (error: any) {
					console.error(`Failed to process ${photo.filePath}:`, error.message);

					return {
						...photo,
						faces: [],
						processingError: error.message ?? "Image processing failed"
					};
				}
			})
		);
		const result: IScanResult = {
			totalPhotos: photosScanned.length,
			processedPhotos: photosWithFaces.filter((photo) => !photo.processingError)
				.length,
			failedPhotos: photosWithFaces.filter((photo) => !!photo.processingError)
				.length,
			totalFacesDetected: photosWithFaces.reduce(
				(total, photo) => total + photo.faces.length,
				0
			),
			photos: photosWithFaces
		};
		return result;
	} catch (err: any) {
		console.error("Error in fn::scanPhotosLogic:", err.message ?? err);
		return null;
	}
};

export const detectFacesInImage = async (
	imagePath: string
): Promise<IDetectedFace[]> => {
	console.log("Processing image with path:", imagePath);
	// Load the image from disk.
	const image = await loadImage(imagePath);

	// Convert the image into a Canvas instance.
	const canvas = createCanvas(image.width, image.height);
	const context = canvas.getContext("2d");

	context.drawImage(image, 0, 0);

	// Detect faces and generate their descriptors.
	const results = await faceapi
		.detectAllFaces(
			canvas as unknown as HTMLCanvasElement,
			new faceapi.TinyFaceDetectorOptions({
				inputSize: 416,
				scoreThreshold: 0.5
			})
		)
		.withFaceLandmarks()
		.withFaceDescriptors();

	return results.map((result: any) => ({
		detection: {
			score: result.detection.score,
			box: {
				x: result.detection.box.x,
				y: result.detection.box.y,
				width: result.detection.box.width,
				height: result.detection.box.height
			}
		},
		descriptor: Array.from(result.descriptor as Float32Array)
	}));
};
