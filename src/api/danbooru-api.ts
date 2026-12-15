import { createApiClient } from "./create-api-client";

const danbooruApi = createApiClient({
	baseURL: "https://danbooru.donmai.us",
	timeout: 10000,
});

export default danbooruApi;
