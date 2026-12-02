'use client';

// ===================================================================
// Domain & Hosting — Client list.
// One row per client: what they have with us (domain / hosting), the money, and the next expiry.
// ===================================================================

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { FiArrowLeft, FiRefreshCw, FiSearch, FiUsers, FiMessageCircle } from 'react-icons/fi';
import { useTheme } from '@/providers/ThemeProvider';
import useDomainHosting from '@/components/DomainHosting/useDomainHosting';
import { useDomainModals } from '@/components/DomainHosting/Modals';
import { useCx, Kpi, TypePill, DaysText } from '@/components/DomainHosting/ui';
import { taka, fmtKey, waLink, reminderText } from '@/lib/domainLogic';
import { isEditor } from '@/lib/access';

// the same person can appear under several projects — group by phone, else by name
const clientKey = (it) => it.digits || (it.owner || it.linkedClientName || 'Unknown').trim().toLowerCase();

export default function DomainHostingClients() {
    const { isDark } = useTheme();
    const cx = useCx(isDark);
    const editor = isEditor();
    const { items, projects, loading, reload, today } = useDomainHosting();
    const { open, element } = useDomainModals({ isDark, items, projects, today, onChanged: reload });
    const [q, setQ] = useState('');

    const clients = useMemo(() => {
        const map = new Map();
        items.filter((i) => i.status !== 'cancelled').forEach((it) => {
            const k = clientKey(it);
            const c = map.get(k) || { key: k, name: it.owner || it.linkedClientName || 'Unknown', phone: it.phone, projects: new Set(), items: [], cost: 0, revenue: 0, paid: 0, next: null };
            c.items.push(it);
            if (it.projectCode) c.projects.add(it.projectCode);
            if (!c.phone && it.phone) c.phone = it.phone;
            c.cost += it.cost; c.revenue += it.revenue; c.paid += it.paid;
            if (it.expiry && (!c.next || it.expiry < c.next.expiry)) c.next = it;
            map.set(k, c);
        });
        return [...map.values()]
            .map((c) => ({
                ...c,
                projects: [...c.projects],
                domains: c.items.filter((i) => i.type === 'domain' || i.type === 'both').length,
                hostings: c.items.filter((i) => i.type === 'hosting' || i.type === 'both').length,
                hay: [c.name, c.phone, ...c.items.map((i) => i.domainName), ...c.items.map((i) => i.projectCode)].join(' ').toLowerCase(),
            }))
            .sort((a, b) => (a.next?.expiry || '9999').localeCompare(b.next?.expiry || '9999'));
    }, [items]);

    const shown = useMemo(() => {
        const s = q.trim().toLowerCase();
        return s ? clients.filter((c) => c.hay.includes(s)) : clients;
    }, [clients, q]);

    const sum = shown.reduce((t, c) => ({ cost: t.cost + c.cost, revenue: t.revenue + c.revenue, paid: t.paid + c.paid, records: t.records + c.items.length }), { cost: 0, revenue: 0, paid: 0, records: 0 });

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <Link href="/dashboard/admin/domain-hosting" className={cx.iconBtn}><FiArrowLeft size={16} /></Link>
                    <div>
                        <h1 className={`text-2xl font-bold ${cx.strong}`}>Client List</h1>
                        <p className={`text-sm ${cx.muted}`}>{loading ? 'লোড হচ্ছে…' : `${clients.length} জন ক্লায়েন্ট · ${sum.records}টা ডোমেইন/হোস্টিং`}</p>
                    </div>
                </div>
                <button onClick={reload} title="Refresh" className={cx.iconBtn}><FiRefreshCw size={16} className={loading ? 'animate-spin' : ''} /></button>
            </div>

            <div className={`grid grid-cols-2 gap-3 ${editor ? 'md:grid-cols-2' : 'md:grid-cols-4'}`}>
                <Kpi isDark={isDark} icon={FiUsers} label="ক্লায়েন্ট" value={shown.length} tone="brand" sub={`${sum.records}টা রেকর্ড`} />
                {!editor && <>
                    <Kpi isDark={isDark} label="কেনা দাম (Buy)" value={taka(sum.cost)} tone="rose" />
                    <Kpi isDark={isDark} label="বেচা দাম (Sell)" value={taka(sum.revenue)} tone="sky" />
                    <Kpi isDark={isDark} label="ক্লায়েন্ট দিয়েছে" value={taka(sum.paid)} tone="emerald" sub={sum.revenue - sum.paid > 0 ? `বাকি ${taka(sum.revenue - sum.paid)}` : 'সব পরিশোধিত ✅'} />
                </>}
            </div>

            <div className="relative max-w-md">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="নাম, ফোন, ডোমেইন বা প্রজেক্ট কোড…" className={`${cx.ctrl} w-full pl-9`} />
            </div>

            <div className={`rounded-xl border overflow-x-auto ${cx.card}`}>
                <table className="w-full min-w-[760px]">
                    <thead>
                        <tr>
                            <th className={cx.th}>Client</th>
                            <th className={cx.th}>Domain / Hosting</th>
                            {!editor && <th className={`${cx.th} text-right`}>Buy · Sell · Paid</th>}
                            <th className={cx.th}>Next expiry</th>
                            <th className={cx.th} />
                        </tr>
                    </thead>
                    <tbody className={`divide-y ${cx.divide}`}>
                        {shown.length === 0 && (
                            <tr><td colSpan={5} className={`${cx.td} text-center py-10 ${cx.muted}`}>{loading ? 'লোড হচ্ছে…' : 'কোনো ক্লায়েন্ট পাওয়া যায়নি।'}</td></tr>
                        )}
                        {shown.map((c) => {
                            const wa = c.next && c.phone ? waLink(c.phone, reminderText(c.next)) : '';
                            return (
                                <tr key={c.key}>
                                    <td className={cx.td}>
                                        <p className={`font-semibold ${cx.strong}`}>{c.name}</p>
                                        <p className={cx.sub}>{c.phone || '—'}{c.projects.length ? ` · ${c.projects.join(', ')}` : ''}</p>
                                        <p className={cx.sub}>{c.domains} domain · {c.hostings} hosting</p>
                                    </td>
                                    <td className={cx.td}>
                                        <ul className="space-y-1">
                                            {c.items.map((it) => (
                                                <li key={it.id} className="flex items-center gap-2 min-w-0">
                                                    <button onClick={() => open.detail(it)} className={`truncate hover:underline text-left ${cx.text}`}>{it.domainName}</button>
                                                    <TypePill type={it.type} isDark={isDark} />
                                                </li>
                                            ))}
                                        </ul>
                                    </td>
                                    {!editor && (
                                        <td className={`${cx.td} text-right whitespace-nowrap`}>
                                            <p className="text-rose-500">{taka(c.cost)}</p>
                                            <p className="text-sky-500">{taka(c.revenue)}</p>
                                            <p className="text-emerald-500 font-semibold">{taka(c.paid)}</p>
                                        </td>
                                    )}
                                    <td className={`${cx.td} whitespace-nowrap`}>
                                        {c.next ? <><p>{fmtKey(c.next.expiry)}</p><DaysText days={c.next.daysLeft} /></> : <span className={cx.muted}>—</span>}
                                    </td>
                                    <td className={`${cx.td} text-right`}>
                                        {wa && <a href={wa} target="_blank" rel="noopener noreferrer" title="WhatsApp" className="inline-flex p-2 rounded-lg text-[#25D366] hover:bg-[#25D366]/10"><FiMessageCircle size={16} /></a>}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {element}
        </div>
    );
}
