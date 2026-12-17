export interface IPhoto {
	fileName: string;
	filePath: string;
}
export interface IScanResult {
	totalPhotos: number;
	photos: IPhoto[];
}
export interface DetectedFace {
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
