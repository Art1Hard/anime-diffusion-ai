import { generateImage } from "@/api/generate";
import sdApi from "@/api/sd-api";
import { MODEL_DEFAULT_PRESETS } from "@/constants/model-presets";
import { getAdvancedOverrides } from "@/constants/advanced-generation";
import {
	IImageInfo,
	IProgressResponse,
	ITxt2ImgPayload,
} from "@/types/model-presets";
import { convertBase64ToFile } from "@/utils/image-process";
import { create } from "zustand";
import { useGenerationSettingsStore } from "@/store/generation-settings.store";
import { getRatingPrompts } from "@/utils/rating";
import { buildPrompt } from "@/utils/prompt";
import { useGalleryStore } from "./gallery.store";
import { buildAdetailerConfig } from "@/constants";
import { useLoraStore } from "./lora.store";
import convertActiveLorasToString from "@/utils/lora/convertLorasToString";

type GenerationStore = {
	image: string | null;
	lastImageParams: ITxt2ImgPayload | null;
	lastImageInfo: IImageInfo | null;

	previewImage: string | null;
	progress: number;

	isLoading: boolean;
	isPolling: boolean;

	intervalId: ReturnType<typeof setInterval> | null;

	startPolling: () => void;
	stopPolling: () => void;

	generate: (isHires?: boolean) => Promise<void>;
	interrupt: () => Promise<void>;
};

export const useGenerationStore = create<GenerationStore>((set, get) => ({
	image: null,
	lastImageParams: null,
	lastImageInfo: null,

	isLoading: false,
	isPolling: false,

	intervalId: null,

	previewImage: null,
	progress: 0,

	startPolling: () => {
		const { intervalId } = get();

		if (intervalId) clearInterval(intervalId);

		set({ isPolling: true, progress: 0, previewImage: null });

		let last = 0;
		let lastPreview: string | null = null;

		const id = setInterval(async () => {
			try {
				const res = await sdApi.get<IProgressResponse>("/progress");
				const data = res.data;

				last = Math.max(last, data.progress);

				if (data.currentImage) lastPreview = data.currentImage;

				set({
					progress: last,
					previewImage: lastPreview,
				});

				if (data.state?.jobCount === 0) {
					get().stopPolling();
				}
			} catch {
				get().stopPolling();
			}
		}, 700);

		set({ intervalId: id });
	},
	stopPolling: () => {
		const { intervalId } = get();

		if (intervalId) {
			clearInterval(intervalId);
		}

		set({
			intervalId: null,
			isPolling: false,
		});
	},

	generate: async (isHires = false) => {
		const settings = useGenerationSettingsStore.getState();
		const activeLoras = useLoraStore.getState().activeLoras;

		const {
			prompt,
			negativePrompt,
			selectedModelPath,
			rating,
			seed,
			isDetailedFace,
			isHires: isSettingHires,
			orientation,
			advancedSettings,
		} = settings;

		const { lastImageParams, lastImageInfo, startPolling, stopPolling } = get();

		const modelPreset = MODEL_DEFAULT_PRESETS.find(
			(mp) => mp.path === selectedModelPath,
		);

		if (!modelPreset) return;

		const rp = getRatingPrompts(rating);

		let body: ITxt2ImgPayload = {
			prompt: buildPrompt({
				ratingPrompt: rp.positive,
				prompt,
				basePrompt: modelPreset.params.basePrompt,
				loraString: convertActiveLorasToString(activeLoras),
			}),
			negativePrompt: buildPrompt({
				ratingPrompt: rp.negative,
				prompt: negativePrompt,
				basePrompt: modelPreset.params.baseNegativePrompt,
			}),
			seed,
			enableHr: isSettingHires,
			hrAdditionalModules:
				modelPreset.params?.overrideSettings?.forgeAdditionalModules ?? [],
			...modelPreset.params,
			width:
				orientation === "landscape"
					? modelPreset.params.height
					: orientation === "square"
						? 1024
						: modelPreset.params.width,
			height:
				orientation === "landscape"
					? modelPreset.params.width
					: orientation === "square"
						? 1024
						: modelPreset.params.height,
		};

		if (isHires && lastImageParams && lastImageInfo) {
			body = {
				...lastImageParams,
				enableHr: true,
				seed: lastImageInfo.seed,
			};
		}

		const runModelPath = body.overrideSettings?.sdModelCheckpoint ?? selectedModelPath;
		const overrides = advancedSettings[runModelPath];
		if (body.enableHr) {
			body = { ...body, ...getAdvancedOverrides("hires", overrides?.hires) };
		}

		if (isDetailedFace) {
			const runModelPreset = MODEL_DEFAULT_PRESETS.find((preset) => preset.path === runModelPath) ?? modelPreset;
			const scripts = {
				alwaysonScripts: {
					...buildAdetailerConfig(runModelPreset, overrides?.adetailer),
				},
			};
			body = {
				...body,
				...scripts,
			};
		} else {
			delete body.alwaysonScripts;
		}

		set({ isLoading: true });

		startPolling();

		try {
			const data = await generateImage(body);

			stopPolling();

			const path = await convertBase64ToFile(data.images[0]);
			const imageInfo = JSON.parse(data.info);


			set({
				image: path,
				lastImageInfo: imageInfo,
				lastImageParams: data.parameters,
			});

			await useGalleryStore.getState().addImage({
				uri: path,
				prompt: body.prompt,
				negativePrompt: body.negativePrompt,
				seed: imageInfo.seed,
			});
		} catch (e) {
			console.log(e);
			stopPolling();
		} finally {
			set({ isLoading: false });
		}
	},

	interrupt: async () => {
		try {
			await sdApi.post("/interrupt");
		} finally {
		}
	},
}));
