import { unstable_cache } from "next/cache";

// Is a client's live site really open right now? Server only, remembered for an hour.
// Only clear failures count as "down" (paused 402, missing 404/410, server error, no answer).
// A site that merely blocks robots (403, 429) is open for people, so it counts as open.
async function isOpen(url) {
    const tryOnce = async () => {
        try {
            const res = await fetch(url, {
                cache: "no-store",
                redirect: "follow",
                signal: AbortSignal.timeout(8000),
                headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36" },
            });
            res.body?.cancel().catch(() => {});
            return ![402, 404, 410].includes(res.status) && res.status < 500;
        } catch {
            return false;
        }
    };
    return (await tryOnce()) || (await tryOnce());
}

// returns the demo links that are down
export const getClosedDemos = unstable_cache(
    async (urls) => {
        const open = await Promise.all(urls.map(isOpen));
        return urls.filter((_, i) => !open[i]);
    },
    ["closed-demos"],
    { revalidate: 3600 }
);
