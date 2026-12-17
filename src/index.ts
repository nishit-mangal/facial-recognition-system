import express from "express";
import { photosRouter } from "./routers/photosRouter.js";
import { initializeFaceApi } from "./services/faceService.js";

await initializeFaceApi();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

app.get("/", (req, res) => {
	res.send("Face Photo Segregator API is running!");
});

app.use("/photos", photosRouter);

app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}...`);
});
