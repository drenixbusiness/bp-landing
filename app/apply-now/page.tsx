import type { Metadata } from 'next';
import { Phone } from 'lucide-react';
import SceneConfig from '@/components/SceneConfig';
import LeadForm from '@/components/LeadForm';
import { Kicker } from '@/components/ui';
import JsonLd from '@/components/JsonLd';
import { COMPANY } from '@/lib/content';
import { breadcrumbJsonLd, pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Apply to Drive – Owner-Operators & Drivers',
  description:
    'Apply to drive with Bipolar Bear Enterprises LLC. Send your details in two minutes and our team will call you back with loads and terms. 24/7: +1 (601) 427 1757.',
  path: '/apply-now',
});

export default function ApplyPage() {
  return (
    <>
      <SceneConfig />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Apply Now', path: '/apply-now' }])} />
      <section className="apply" aria-labelledby="apply-h1">
        <div className="container apply-grid">
          <div className="apply-text">
            <Kicker>{COMPANY.ids}</Kicker>
            <h1 id="apply-h1" className="h1 on-scene" data-reveal>
              APPLY NOW
            </h1>
            <p className="lead on-scene" data-reveal style={{ ['--d' as string]: '.08s' }}>
              Please fill out the fields below
            </p>
            <a href={COMPANY.phoneHref} className="btn btn-ghost" data-reveal style={{ ['--d' as string]: '.14s' }}>
              <Phone size={17} aria-hidden="true" />
              <span className="mono">{COMPANY.phone}</span>
            </a>
          </div>
          <div className="glass-light form-card" data-reveal style={{ ['--d' as string]: '.1s' }}>
            <LeadForm variant="apply" />
          </div>
        </div>
      </section>
    </>
  );
}
