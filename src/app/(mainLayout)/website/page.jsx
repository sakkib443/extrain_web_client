import WebsiteShowcase from "./WebsiteShowcase";
import { getClosedDemos } from "@/lib/demoStatus";
import { OG_IMAGE } from "@/config/business";

export const metadata = {
    title: "Website Development in Bangladesh — Our Websites | Extrain Web",
    description: "See the websites Extrain Web builds — e-commerce, business, real-estate, education and more. Click any site to open its live demo. Call +880 1711-946614.",
    keywords: "website development Bangladesh, our websites, website portfolio, website demo, e-commerce website, real estate website, LMS website",
    alternates: { canonical: "https://www.extrainweb.com/website" },
    openGraph: {
        title: "Our Websites | Extrain Web",
        description: "Websites we have built. Click any one to open its live demo.",
        url: "https://www.extrainweb.com/website",
        images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Extrain Web — our websites" }],
    },
};

export default async function WebsitePage() {
    let list = [];
    try {
        const res = await fetch("https://api.extrainweb.com/api/websites?limit=100", { next: { revalidate: 60 } });
        list = (await res.json()).data || [];
    } catch (error) {
        console.error("Failed to fetch websites for SSR:", error);
    }

    const closed = new Set(await getClosedDemos(list.map((w) => w.previewUrl).filter(Boolean)));
    const sites = list
        .map((w) => ({
            id: w._id,
            title: w.title,
            image: w.images?.[0] || w.image || "",
            category: w.category?.name || "Website",
            categorySlug: w.category?.slug || "",
            demo: w.previewUrl && !closed.has(w.previewUrl) ? w.previewUrl : "",
        }))
        // sites whose demo opens come first; the order inside each group stays as the admin panel has it
        .sort((a, b) => Number(!!b.demo) - Number(!!a.demo));

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "CollectionPage",
                        name: "Websites built by Extrain Web",
                        url: "https://www.extrainweb.com/website",
                        mainEntity: {
                            "@type": "ItemList",
                            numberOfItems: sites.length,
                            itemListElement: sites.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title })),
                        },
                    }).replace(/</g, "\\u003c"),
                }}
            />
            <WebsiteShowcase sites={sites} />
        </>
    );
}
