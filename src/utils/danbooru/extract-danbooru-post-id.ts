import { InvalidDanbooruUrlError } from "./invalid-danbooru-url-error";

const extractDanbooruPostId = (url: string): number => {
	const match = url
		.trim()
		.match(
			/^(?:https?:\/\/)?(?:www\.)?danbooru\.donmai\.us\/posts\/(\d+)(?:[?#].*)?$/,
		);

	if (!match) {
		throw new InvalidDanbooruUrlError();
	}

	return Number(match[1]);
};

export default extractDanbooruPostId;
