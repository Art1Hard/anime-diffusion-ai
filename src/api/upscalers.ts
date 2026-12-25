import axios from "axios";
import sdApi from "./sd-api";

type UpscalerItem = { name: string };

export const fetchUpscalers = async (signal: AbortSignal) => {
	const options = { signal, timeout: 5000 };
	const [upscalers, latentModes] = await Promise.all([
		sdApi.get<UpscalerItem[]>("/upscalers", options),
		sdApi.get<UpscalerItem[]>("/latent-upscale-modes", options).catch((error: unknown) => {
			if (axios.isAxiosError(error) && error.response?.status === 404) return null;
			throw error;
		}),
	]);

	const names = [...(latentModes?.data ?? []), ...upscalers.data]
		.map(({ name }) => name)
		.filter((name) => typeof name === "string" && name.trim() !== "");
	return [...new Set(names)];
};
