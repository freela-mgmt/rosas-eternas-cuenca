import type {Metadata} from 'next';
import {Eyebrow} from '@editorial/design-system';
import {content, config} from '../../lib/content';
import {CatalogueHeader, CatalogueFooter} from '../../components/catalogue-shell';
import {ProductCatalogue} from '../../components/product-catalogue';

const c = content.catalogue;
export const metadata: Metadata = {
  title: c.labels.metaTitle, description: c.labels.metaDescription,
  alternates: {canonical: config.siteUrl + 'catalogo/'},
  openGraph: {title: c.labels.metaTitle, description: c.labels.metaDescription, url: config.siteUrl + 'catalogo/'}
};

export default function CataloguePage() {
  const products = c.products.map(({description, images, code, availability, ...product}) => ({...product, image: images[0]}));
  return <>
    <a href="#catalogue-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:p-4 focus:font-sans focus:text-on-accent">{content.skip}</a>
    <CatalogueHeader name={content.name} basePath={config.basePath} labels={c.labels} whatsapp={content.contact.whatsapp}/>
    <main id="catalogue-content">
      <section className="bg-foreground text-surface"><div className="mx-auto max-w-site px-gutter pb-14 pt-10 md:pb-20">
        <Eyebrow>{c.eyebrow}</Eyebrow><h1 className="mt-6 max-w-4xl font-display text-section font-semibold">{c.title}<span className="block text-secondary">{c.italic}</span></h1>
        <div className="mt-7 flex flex-col justify-between gap-5 md:flex-row md:items-end"><p className="max-w-xl font-body text-xl leading-8 text-surface/90">{c.body}</p><p className="font-sans text-xs tabular-nums text-border">{c.products.length} {c.labels.results} · {c.categories.length} {c.labels.collections.toLocaleLowerCase('es-EC')}</p></div>
      </div></section>
      <section aria-label={c.labels.catalogue} className="mx-auto max-w-site px-gutter py-10 md:py-14"><h2 className="sr-only">{c.labels.catalogue}</h2><ProductCatalogue products={products} categories={c.categories} labels={c.labels} basePath={config.basePath}/></section>
      <aside className="mx-auto max-w-site px-gutter pb-14"><div className="rounded-panel border border-border bg-card p-6 md:p-8"><p className="max-w-3xl font-sans text-xs leading-6 text-muted-foreground">{c.snapshot}</p><h2 className="mt-5 font-display text-lg font-semibold">{c.labels.paymentTitle}</h2><p className="mt-2 font-body text-base leading-7 text-muted-foreground">{c.labels.paymentBody}</p><a href={content.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center font-sans text-xs font-semibold text-primary underline underline-offset-4">{c.labels.contact}</a></div></aside>
    </main>
    <CatalogueFooter basePath={config.basePath} labels={c.labels}/>
  </>;
}
