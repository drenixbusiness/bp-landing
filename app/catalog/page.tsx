import type { Metadata } from 'next';
import Catalog from '@/components/Catalog';
import { Kicker } from '@/components/ui';
import JsonLd from '@/components/JsonLd';
import { getTrucks } from '@/lib/trucks';
import { breadcrumbJsonLd, pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Available Trucks for Drivers – Truck Catalog',
  description:
    'Trucks available to drive with Bipolar Bear: Freightliner, Volvo and more. See year, location, condition and pay (% of gross or CPM) with photos of every truck.',
  path: '/catalog',
});

// the list comes from the Google Sheet; refresh it at most every 5 minutes
export const revalidate = 300;

export default async function CatalogPage() {
  const trucks = await getTrucks();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Truck Catalog', path: '/catalog' }])} />
      <section className="page-hero catalog-hero" aria-labelledby="cat-h1">
        <div className="container">
          <Kicker>Inventory</Kicker>
          <h1 id="cat-h1" className="h1" data-reveal>
            Truck Catalog
          </h1>
          <p className="lead" data-reveal style={{ ['--d' as string]: '.08s' }}>
            Available trucks with photo gallery and truck details.
          </p>
        </div>
      </section>
      <section className="section catalog-sec">
        <div className="container">
          <Catalog trucks={trucks} />
        </div>
      </section>
    </>
  );
}
