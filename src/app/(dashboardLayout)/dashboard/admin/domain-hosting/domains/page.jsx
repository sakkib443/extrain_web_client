'use client';

import React, { Suspense } from 'react';
import Registry from '@/components/DomainHosting/Registry';

export default function DomainsPage() {
    return (
        <Suspense fallback={<div className="py-20 text-center text-slate-400">লোড হচ্ছে…</div>}>
            <Registry scope="domain" />
        </Suspense>
    );
}
