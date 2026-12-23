import {
	useGenerationSettingsStore,
	useGenerationStore,
	useLoraStore,
} from "@/store";
import importFromImage from "@/utils/image-process/importFromImage";
import extractLoraTriggerWords from "@/utils/lora/extractLoraTriggerWords";
import { useEffect, useState } from "react";

const useGenerationButtons = ({ isLoading }: { isLoading: boolean }) => {
	const setPrompt = useGenerationSettingsStore((gs) => gs.setPrompt);
	const setNegativePrompt = useGenerationSettingsStore(
		(gs) => gs.setNegativePrompt,
	);
	const setSeed = useGenerationSettingsStore((gs) => gs.setSeed);
	const setSelectedModelPath = useGenerationSettingsStore(
		(gs) => gs.setSelectedModelPath,
	);

	const clearActiveLoras = useLoraStore((s) => s.clearActiveLoras);
	const fetchLoras = useLoraStore((s) => s.fetchLoras);
	const findLoraByNameOrAlias = useLoraStore((s) => s.findLoraByNameOrAlias);
	const addLora = useLoraStore((s) => s.addLora);

	const generate = useGenerationStore((gs) => gs.generate);
	const interrupt = useGenerationStore((gs) => gs.interrupt);
	const [isInterrupting, setIsInterrupting] = useState(false);

	const startInterrupting = () => setIsInterrupting(true);
	const stopInterrupting = () => setIsInterrupting(false);

	useEffect(() => {
		if (!isLoading) {
			stopInterrupting();
		}
	}, [isLoading]);

	const onGenerate = () => {
		if (isLoading) {
			startInterrupting();
			interrupt();
			return;
		}
		generate();
	};

	const onImport = async () => {
		const result = await importFromImage();
		if (!result) return;
		if (result.loras.length) await fetchLoras();

		const importedLoras = result.loras.flatMap(({ alias, weight }) => {
			const lora = findLoraByNameOrAlias(alias);
			return lora ? [{ lora, weight }] : [];
		});
		const { prompt, loras } = extractLoraTriggerWords(result.prompt, importedLoras);

		clearActiveLoras();
		setPrompt(prompt);
		setNegativePrompt(result.negativePrompt);
		setSeed(result.seed);
		if (result.model) setSelectedModelPath(result.model.path);

		loras.forEach(({ lora, weight, enabledTriggerWords }) => {
			addLora(lora, { weight, enableTriggerWords: enabledTriggerWords });
		});
	};

	return { isInterrupting, onGenerate, onImport };
};

export default useGenerationButtons;
