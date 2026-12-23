import type { IParsedLora } from "@/types/lora";

const normalizeTag = (tag: string) => tag.trim().replace(/\s+/g, " ").toLowerCase();

const splitPromptTags = (prompt: string) => {
	const tags: string[] = [];
	let depth = 0;
	let start = 0;

	for (const match of prompt.matchAll(/\\[\s\S]|[()[\],]/g)) {
		const token = match[0];
		if (token === "(" || token === "[") depth++;
		if (token === ")" || token === "]") depth = Math.max(0, depth - 1);
		if (token === "," && depth === 0) {
			tags.push(prompt.slice(start, match.index));
			start = match.index + 1;
		}
	}

	tags.push(prompt.slice(start));
	return tags;
};

const extractLoraTriggerWords = (
	prompt: string,
	importedLoras: { lora: IParsedLora; weight: number }[],
) => {
	const tags = splitPromptTags(prompt);
	const availableTags = new Set(tags.map(normalizeTag));
	availableTags.delete("");
	const extractedTags = new Set<string>();

	const loras = importedLoras.map(({ lora, weight }) => {
		const enabledTriggerWords = new Set<string>();
		for (const word of lora.triggerWords) {
			const tag = normalizeTag(word);
			if (availableTags.delete(tag)) {
				enabledTriggerWords.add(word);
				extractedTags.add(tag);
			}
		}
		return { lora, weight, enabledTriggerWords };
	});

	return {
		prompt: extractedTags.size
			? tags.filter((tag) => tag.trim() && !extractedTags.has(normalizeTag(tag))).join(",").trim()
			: prompt,
		loras,
	};
};

export default extractLoraTriggerWords;
