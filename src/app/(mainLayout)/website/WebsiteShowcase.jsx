/* eslint-disable @next/next/no-img-element */
"use client";

// Our websites, as simple as possible: pick a type, click a card, the live site opens in a new tab.
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { LuArrowUpRight, LuImage, LuSearch } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/context/LanguageContext";
import { optimizeImage } from "@/lib/optimizeImage";

const WHATSAPP = "https://wa.me/8801711946614";
const host = (url) => {
    try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return ""; }
};

function SiteCard({ site, isBn, eager }) {
    const bn = isBn ? "hind-siliguri" : "";
    const href = site.demo || optimizeImage(site.image, 1800);
    const label = site.demo ? (isBn ? "ডেমো দেখুন" : "View Demo") : (isBn ? "ছবি দেখুন" : "View Design");
    const Icon = site.demo ? LuArrowUpRight : LuImage;

    // the whole card is one link, so a visitor can click anywhere on it
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label}: ${site.title}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[color:var(--tone-soft)] outline-none transition-colors duration-300 hover:border-[#F8921C]/70 focus-visible:ring-2 focus-visible:ring-[#F8921C]"
        >
            <div className="aspect-[16/10] overflow-hidden bg-white/[0.04]">
                <img
                    src={optimizeImage(site.image, 800)}
                    alt={`${site.title} website design`}
                    loading={eager ? "eager" : "lazy"}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
            </div>
            <div className="flex flex-1 flex-col p-5">
                <h2 style={{ color: "#fff" }} className="line-clamp-2 text-[16px] font-semibold leading-snug">{site.title}</h2>
                <p className="mb-4 mt-1.5 truncate text-[13px] text-white/55">{host(site.demo) || site.category}</p>
                <span className={`mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-lg text-[14.5px] font-semibold transition-colors ${bn} ${site.demo ? "bg-[#F8921C] text-black group-hover:bg-[#ffa53d]" : "border border-white/15 text-white group-hover:border-[#F8921C]"}`}>
                    {label} <Icon size={17} />
                </span>
            </div>
        </a>
    );
}

export default function WebsiteShowcase({ sites = [] }) {
    const { language } = useLanguage();
    const isBn = language === "bn";
    const bn = isBn ? "hind-siliguri" : "";
    const [category, setCategory] = useState("");
    const [query, setQuery] = useState("");

    const categories = useMemo(() => {
        const count = new Map();
        sites.forEach((s) => count.set(s.category, (count.get(s.category) || 0) + 1));
        return [...count].sort((a, b) => b[1] - a[1]);
    }, [sites]);

    // category pages link here as /website?category=<slug>
    useEffect(() => {
        const slug = new URLSearchParams(window.location.search).get("category");
        const match = slug && sites.find((s) => s.categorySlug === slug || s.category.toLowerCase() === slug.toLowerCase());
        // eslint-disable-next-line react-hooks/set-state-in-effect -- the address bar is only readable after the page has loaded
        if (match) setCategory(match.category);
    }, [sites]);

    const q = query.trim().toLowerCase();
    const shown = sites.filter((s) => (!category || s.category === category) && (!q || `${s.title} ${s.category} ${host(s.demo)}`.toLowerCase().includes(q)));

    const chip = (value, text, n) => (
        <button
            key={text}
            type="button"
            onClick={() => setCategory(value)}
            aria-pressed={category === value}
            className={`h-10 shrink-0 whitespace-nowrap rounded-full border px-4 text-[13.5px] font-semibold transition-colors ${bn} ${category === value ? "border-[#F8921C] bg-[#F8921C] text-black" : "border-white/15 text-white/75 hover:border-white/40 hover:text-white"}`}
        >
            {text} <span className={category === value ? "text-black/60" : "text-white/45"}>{n}</span>
        </button>
    );

    return (
        <div className="min-h-screen bg-[color:var(--tone-deep)] pb-20 pt-10 text-white lg:pb-28 lg:pt-14">
            <div className="container mx-auto px-5 sm:px-6 lg:px-10">
                <h1 style={{ color: "#fff" }} className={`text-[1.9rem] font-bold leading-tight sm:text-[2.4rem] ${bn}`}>
                    {isBn ? "আমাদের তৈরি ওয়েবসাইট" : "Websites We Have Built"}
                    <span className="mt-2 block text-[14px] font-semibold leading-snug text-[#F8921C] sm:text-[15px]">Custom Website Development in Bangladesh</span>
                </h1>
                <p className={`mt-3 text-[15px] text-white/65 ${bn}`}>
                    {isBn ? "যেকোনো কার্ডে ক্লিক করুন, ওয়েবসাইটটি নতুন ট্যাবে খুলবে।" : "Click any card and the website opens in a new tab."}
                </p>

                <div className="mb-8 mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
                        {chip("", isBn ? "সব" : "All", sites.length)}
                        {categories.map(([name, n]) => chip(name, name, n))}
                    </div>
                    <div className="relative w-full shrink-0 lg:w-72">
                        <LuSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/45" size={16} />
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            aria-label={isBn ? "ওয়েবসাইট খুঁজুন" : "Search websites"}
                            placeholder={isBn ? "ওয়েবসাইট খুঁজুন" : "Search websites"}
                            className={`h-11 w-full rounded-full border border-white/15 bg-white/[0.04] pl-11 pr-4 text-[16px] text-white outline-none placeholder:text-white/45 focus:border-[#F8921C] sm:text-sm ${bn}`}
                        />
                    </div>
                </div>

                {shown.length > 0 ? (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                        {shown.map((s, i) => <SiteCard key={s.id} site={s} isBn={isBn} eager={i < 3} />)}
                    </div>
                ) : (
                    <div className={`py-20 text-center text-white/65 ${bn}`}>
                        <p>{isBn ? "এই নামে কোনো ওয়েবসাইট নেই।" : "No website matches that."}</p>
                        <button type="button" onClick={() => { setCategory(""); setQuery(""); }} className="mt-4 font-semibold text-[#F8921C] hover:underline">
                            {isBn ? "সব ওয়েবসাইট দেখুন" : "Show all websites"}
                        </button>
                    </div>
                )}

                <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
                    <p className={`text-lg font-semibold ${bn}`}>{isBn ? "এরকম একটা ওয়েবসাইট চান?" : "Want a website like these?"}</p>
                    <div className="flex flex-wrap gap-3">
                        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/15 px-5 text-sm font-semibold text-white transition-colors hover:border-[#25D366] hover:text-[#25D366]">
                            <FaWhatsapp size={18} /> WhatsApp
                        </a>
                        <Link href="/confirm-order" className={`inline-flex h-11 items-center rounded-lg bg-[#F8921C] px-5 text-sm font-semibold text-black transition-colors hover:bg-[#ffa53d] ${bn}`}>
                            {isBn ? "অর্ডার করুন" : "Confirm Order"}
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
