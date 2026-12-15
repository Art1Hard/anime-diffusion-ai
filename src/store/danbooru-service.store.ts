import danbooruApi from "@/api/danbooru-api";
import { IDanbooruPost } from "@/types/danbooru";
import extractDanbooruPostId from "@/utils/danbooru/extract-danbooru-post-id";
import { InvalidDanbooruUrlError } from "@/utils/danbooru/invalid-danbooru-url-error";
import axios from "axios";
import { create } from "zustand";

type DanbooruServiceStore = {
	post: IDanbooruPost | null;
	error: string;

	fetchPostByUrl: (url: string) => Promise<void>;
};

export const useDanbooruServiceStore = create<DanbooruServiceStore>((set) => ({
	post: null,
	error: "",

	fetchPostByUrl: async (url) => {
		try {
			set({ error: "" });
			const postId = extractDanbooruPostId(url);

			const { data } = await danbooruApi.get<IDanbooruPost>(
				`/posts/${postId}.json`,
			);

			set({ post: data });
		} catch (error: unknown) {
			if (error instanceof InvalidDanbooruUrlError) {
				set({ error: error.message });
				return;
			}

			if (axios.isAxiosError(error)) {
				console.error("Danbooru API error:", error.response?.status);
			} else {
				console.error("Unexpected error:", error);
			}
		}
	},
}));
