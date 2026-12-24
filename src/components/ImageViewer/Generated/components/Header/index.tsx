import StyledText from "@/components/ui/StyledText";
import { ViewerParameter } from "../../../Overlay";
import type { ITxt2ImgPayload } from "@/types/model-presets";

const Header = ({ lastImageParams }: { lastImageParams: ITxt2ImgPayload | null }) => {
	if (!lastImageParams) return <StyledText>No generation details available.</StyledText>;

	const { prompt, negativePrompt, seed, ...otherParams } = lastImageParams;

	return (
		<>
			<ViewerParameter label="Prompt" value={prompt?.trim() || "Not set"} />
			<ViewerParameter label="Negative prompt" value={negativePrompt?.trim() || "Not set"} />
			<ViewerParameter label="Seed" value={seed ?? "Not set"} />
			{Object.entries(otherParams).map(([name, value]) => (
				<ViewerParameter key={name} label={name} value={String(value)} />
			))}
		</>
	);
};

export default Header;
