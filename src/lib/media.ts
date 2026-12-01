/**
 * The address a stored media item is served from, for the places EmDash's `<Image>` cannot draw: the coast clip and
 * its poster. Photos go through `<Image>` from `emdash/ui`, which sizes them for each place.
 */
import type { FileValue, ImageValue } from "emdash";

interface Locals {
	emdash?: { getPublicMediaUrl?: (storageKey: string) => string };
}

export function mediaUrl(value: FileValue | ImageValue | null | undefined, locals: unknown): string {
	if (!value) return "";
	const key = typeof value.meta?.storageKey === "string" ? value.meta.storageKey : "";
	if (key) {
		const resolve = (locals as Locals | undefined)?.emdash?.getPublicMediaUrl;
		return resolve ? resolve(key) : `/_emdash/api/media/file/${key}`;
	}
	const direct = (value as { src?: string; url?: string }).src ?? (value as { url?: string }).url;
	return direct || `/_emdash/api/media/file/${value.id}`;
}
