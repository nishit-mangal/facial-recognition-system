export interface IPhoto {
	fileName: string;
	filePath: string;
}
export interface IScanResult {
	totalPhotos: number;
	photos: IPhoto[];
}
