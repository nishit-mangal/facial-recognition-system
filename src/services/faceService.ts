import * as tf from "@tensorflow/tfjs";
import * as wasm from "@tensorflow/tfjs-backend-wasm";
import { Canvas, Image, ImageData } from "canvas";
//import { createRequire } from "node:module";
import path from "node:path";
import faceapi from "@vladmandic/face-api/dist/face-api.node-wasm.js";

//const require = createRequire(import.meta.url);

let isInitialized = false;

export const initializeFaceApi = async (): Promise<void> => {
	if (isInitialized) {
		return;
	}

	// Load WASM binaries from the matching TensorFlow.js version.
	wasm.setWasmPaths(
		"https://cdn.jsdelivr.net/npm/@tensorflow/tfjs-backend-wasm@4.22.0/dist/",
		true
	);

	// Register Canvas APIs in the Node.js environment.
	faceapi.env.monkeyPatch({
		Canvas: Canvas as unknown as typeof HTMLCanvasElement,
		Image: Image as unknown as typeof HTMLImageElement,
		ImageData: ImageData as unknown as typeof globalThis.ImageData
	});

	await tf.setBackend("wasm");
	await tf.ready();

	const modelPath = path.resolve(process.cwd(), "src/aiModels");

	console.log("Loading face recognition models...");

	await faceapi.nets.tinyFaceDetector.loadFromDisk(modelPath);
	await faceapi.nets.faceLandmark68Net.loadFromDisk(modelPath);
	await faceapi.nets.faceRecognitionNet.loadFromDisk(modelPath);

	console.log("TensorFlow backend:", tf.getBackend());
	console.log("All face recognition models loaded successfully.");

	isInitialized = true;
};

export { faceapi };
