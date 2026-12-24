import { ViewerParameter } from "../../../Overlay";
import type { IImageItem } from "@/types/model-presets";

const Header = ({ image }: { image: IImageItem }) => (
	<>
		<ViewerParameter label="Prompt" value={image.prompt?.trim() || "Not set"} />
		<ViewerParameter label="Negative prompt" value={image.negativePrompt?.trim() || "Not set"} />
		<ViewerParameter label="Seed" value={image.seed ?? "Not set"} />
	</>
);

export default Header;
