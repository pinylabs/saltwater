/**
 * A photo at the widths a page needs. The photos are linked, never downloaded: Unsplash and Pexels serve each address
 * at the width its `w` parameter asks for, so one address gives a set of widths up to its own, and the browser takes the
 * smallest that fills the place it is drawn in. An address with no `w` is drawn as it is.
 */
const widths = [480, 800, 1200, 1600, 2400];

export interface Photo {
	src: string;
	srcset?: string;
}

export function photo(address: string): Photo {
	let url: URL;
	try {
		url = new URL(address);
	} catch {
		return { src: address };
	}
	const own = Number(url.searchParams.get("w"));
	if (!own) return { src: address };
	const at = (width: number) => {
		const one = new URL(url);
		one.searchParams.set("w", String(width));
		return `${one.toString()} ${width}w`;
	};
	const set = [...widths.filter((width) => width < own), own];
	return { src: address, srcset: set.map(at).join(", ") };
}
