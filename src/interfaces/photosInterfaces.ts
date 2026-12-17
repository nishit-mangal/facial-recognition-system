export interface IPhoto {
	fileName: string;
	filePath: string;
}
export interface IPhotoWithFaces extends IPhoto {
	faces: IDetectedFace[];
	processingError?: string;
}
export interface IScanResult {
	totalPhotos: number;
	processedPhotos: number;
	failedPhotos: number;
	totalFacesDetected: number;
	photos: IPhotoWithFaces[];
}
export interface IDetectedFace {
	detection: {
		score: number;
		box: {
			x: number;
			y: number;
			width: number;
			height: number;
		};
	};
	descriptor: number[];
}
