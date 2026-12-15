export class InvalidDanbooruUrlError extends Error {
	constructor() {
		super("Invalid Danbooru url");
		this.name = "InvalidDanbooruUrlError";
	}
}
