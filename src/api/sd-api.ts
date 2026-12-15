import { createApiClient } from "./create-api-client";

const sdApi = createApiClient({
	baseURL: `${process.env.EXPO_PUBLIC_SD_HOST}/sdapi/v1`,
});

export default sdApi;
