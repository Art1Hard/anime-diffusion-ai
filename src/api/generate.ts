import { ITxt2ImgPayload, ITxt2ImgResponse } from "@/types/model-presets";
import sdApi from "./sd-api";
import axios from "axios";

export const generateImage = async (
	body: ITxt2ImgPayload,
): Promise<ITxt2ImgResponse> => {
	try {
		const res = await sdApi.post<ITxt2ImgResponse>("/txt2img", body, {
			headers: { "Content-Type": "application/json" },
		});

		return res.data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			console.log("[FORGE ERROR]", {
				status: error.response?.status,
				data: error.response?.data,
				message: error.message,
			});
		}

		throw error;
	}
};
