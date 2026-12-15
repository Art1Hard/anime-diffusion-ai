import axios, { type CreateAxiosDefaults } from "axios";
import camelcaseKeys from "camelcase-keys";
import snakecaseKeys from "snakecase-keys";

interface CreateApiClientOptions extends CreateAxiosDefaults {
	preserveRequestDataKeys?: string[];
}

export function createApiClient({
	preserveRequestDataKeys = [],
	...axiosConfig
}: CreateApiClientOptions) {
	const api = axios.create(axiosConfig);

	api.interceptors.request.use((config) => {
		if (config.data && typeof config.data === "object") {
			const preserved: Record<string, unknown> = {};
			const data = { ...config.data };

			for (const key of preserveRequestDataKeys) {
				if (key in data) {
					preserved[key] = data[key];
					delete data[key];
				}
			}

			config.data = {
				...snakecaseKeys(data, { deep: true }),
				...preserved,
			};
		}

		return config;
	});

	api.interceptors.response.use((response) => {
		if (response.data) {
			response.data = camelcaseKeys(response.data, { deep: true });
		}

		return response;
	});

	return api;
}
