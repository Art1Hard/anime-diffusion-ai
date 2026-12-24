import type { IModelParams } from "@/types/model-presets";

type AdvancedField = {
	key: string;
	label: string;
	range?: { min: number; max: number; integer?: boolean };
};

export const ADVANCED_FIELDS = {
	adetailer: [
		{ key: "ad_model", label: "Detector model" },
		{ key: "ad_confidence", label: "Detection confidence", range: { min: 0, max: 1 } },
		{ key: "ad_mask_blur", label: "Mask blur", range: { min: 0, max: 64, integer: true } },
		{ key: "ad_denoising_strength", label: "Denoising strength", range: { min: 0, max: 1 } },
		{ key: "ad_inpaint_only_masked_padding", label: "Mask padding", range: { min: 0, max: 256, integer: true } },
		{ key: "ad_sampler", label: "Sampler" },
		{ key: "ad_steps", label: "Steps", range: { min: 1, max: 150, integer: true } },
		{ key: "ad_cfg_scale", label: "CFG scale", range: { min: 0, max: 30 } },
	],
	hires: [
		{ key: "hrUpscaler", label: "Upscaler" },
		{ key: "hrScale", label: "Upscale by", range: { min: 1, max: 4 } },
		{ key: "hrSecondPassSteps", label: "Second-pass steps", range: { min: 0, max: 150, integer: true } },
		{ key: "denoisingStrength", label: "Denoising strength", range: { min: 0, max: 1 } },
		{ key: "hrCfg", label: "CFG scale", range: { min: 0, max: 30 } },
	],
} as const satisfies Record<string, readonly AdvancedField[]>;

export type AdvancedSettingsGroup = keyof typeof ADVANCED_FIELDS;
export type AdvancedSettingsDraft = Partial<Record<(typeof ADVANCED_FIELDS)[AdvancedSettingsGroup][number]["key"], string>>;

export const parseAdvancedSetting = (field: AdvancedField, draft?: string) => {
	const value = draft?.trim();
	if (!value) return undefined;
	if (!field.range) return value;

	const normalized = value.replace(",", ".");
	if (!/^\d*\.?\d+$/.test(normalized)) return undefined;

	const number = Number(normalized);
	const { min, max, integer } = field.range;
	if (number < min || number > max || (integer && !Number.isInteger(number))) {
		return undefined;
	}
	return number;
};

export const getAdvancedOverrides = (group: AdvancedSettingsGroup, draft?: AdvancedSettingsDraft) => {
	const overrides: Record<string, string | number> = {};
	for (const field of ADVANCED_FIELDS[group]) {
		const value = parseAdvancedSetting(field, draft?.[field.key]);
		if (value !== undefined) overrides[field.key] = value;
	}
	return overrides;
};

export const getHiresDefaults = (params: IModelParams) => ({
	hrUpscaler: params.hrUpscaler,
	hrScale: params.hrScale,
	hrSecondPassSteps: params.hrSecondPassSteps,
	denoisingStrength: params.denoisingStrength,
	hrCfg: params.hrCfg,
});
