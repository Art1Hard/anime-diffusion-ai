export default function formatDanbooruTags(tags: string): string {
	return tags.replace(/\s+/g, ", ").replace(/_/g, " ");
}
