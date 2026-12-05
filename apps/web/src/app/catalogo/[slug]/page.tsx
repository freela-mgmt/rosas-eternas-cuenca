import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {Button, Eyebrow} from '@editorial/design-system';
import {content, config} from '../../../lib/content';
import {CatalogueHeader, CatalogueFooter} from '../../../components/catalogue-shell';
import {ProductGallery} from '../../../components/product-gallery';
import {ProductPrice} from '../../../components/product-card';

const c = content.catalogue;
export const dynamicParams = false;
export function generateStaticParams() {return c.products.map(product => ({slug: product.slug}));}
type Props = {params: Promise<{slug: string}>};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  const product = c.products.find(item => item.slug === slug);
  if (!product) return {};
  const title = `${product.name} | ${content.name} Cuenca`;
  return {title, description: product.description.slice(0, 160) || c.labels.metaDescription,
    alternates: {canonical: `${config.siteUrl}catalogo/${product.slug}/`},
    openGraph: {title, url: `${config.siteUrl}catalogo/${product.slug}/`, images: [{url: config.siteUrl.replace(/\/$/, '') + product.images[0].src}]}
  };
}

export default async function ProductPage({params}: Props) {
  const {slug} = await params;
  const product = c.products.find(item => item.slug === slug);
  if (!product) notFound();
  const categories = c.categories.filter(category => product.categories.includes(category.id));
  const message = c.labels.askMessage.replace('{name}', product.name).replace('{url}', product.sourceUrl);
  const inquiry = `https://wa.me/593987848674?text=${encodeURIComponent(message)}`;
  const structured = {
    '@context': 'https://schema.org', '@type': 'Product', name: product.name,
    description: product.description, image: product.images.map(image => config.siteUrl.replace(/\/$/, '') + image.src),
    url: `${config.siteUrl}catalogo/${product.slug}/`, brand: {'@type': 'Brand', name: content.name}
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structured).replace(/</g, '\\u003c')}}/>
    <a href="#product-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:p-4 focus:font-sans focus:text-on-accent">{content.skip}</a>
    <CatalogueHeader name={content.name} basePath={config.basePath} labels={c.labels} whatsapp={content.contact.whatsapp}/>
    <main id="product-content" className="mx-auto max-w-site px-gutter pb-16 pt-6 md:pb-24">
      <nav aria-label={c.labels.catalogue} className="mb-7 flex flex-wrap items-center gap-3 font-sans text-xs leading-6 text-muted-foreground"><a href={`${config.basePath}/`}>{c.labels.home}</a><span aria-hidden="true">/</span><a href={`${config.basePath}/catalogo/`} className="underline underline-offset-4">{c.labels.catalogue}</a><span aria-hidden="true">/</span><span className="text-foreground">{product.name}</span></nav>
      <div className="grid items-start gap-9 lg:grid-cols-2 lg:gap-14">
        <ProductGallery images={product.images} basePath={config.basePath} labels={c.labels}/>
        <div className="lg:pt-6">
          <Eyebrow>{categories[0]?.name ?? c.labels.catalogue}</Eyebrow>
          <h1 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl lg:text-5xl">{product.name}</h1>
          <div className="my-7 border-b border-border pb-7 [&_span:first-child]:text-xl"><ProductPrice product={product} labels={c.labels}/></div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-wider">{c.labels.productDescription}</h2>
          <p className="mt-4 whitespace-pre-line break-words font-body text-lg leading-8 text-muted-foreground">{product.description || c.labels.descriptionMissing}</p>
          {/adicional/i.test(product.description) && <p className="mt-5 font-sans text-xs leading-6 text-muted-foreground">{c.labels.extrasNote}</p>}
          {product.code && <p className="mt-5 font-sans text-xs">{c.labels.code}: {product.code}</p>}
          {product.availability && <p className="mt-3 font-sans text-xs">{c.labels.availability}: {product.availability}</p>}
          <div className="mt-8"><Button href={inquiry} target="_blank" rel="noopener noreferrer">{c.labels.ask}</Button></div>
          <p className="mt-5 max-w-lg font-sans text-xs leading-6 text-muted-foreground">{c.labels.conditions}</p>
          <a href={product.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center font-sans text-xs font-semibold underline underline-offset-4">{c.labels.source}</a>
          {categories.length > 0 && <div className="mt-7 flex flex-wrap gap-2 border-t border-border pt-6">{categories.map(category => <a key={category.id} href={`${config.basePath}/catalogo/?coleccion=${encodeURIComponent(category.id)}`} className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 font-sans text-[11px]">{category.name}</a>)}</div>}
        </div>
      </div>
      <p className="mt-12 max-w-3xl border-t border-border pt-6 font-sans text-[11px] leading-6 text-muted-foreground">{c.snapshot}</p>
      <a href={`${config.basePath}/catalogo/`} className="mt-5 inline-flex min-h-11 items-center font-sans text-xs font-semibold text-primary underline underline-offset-4">← {c.labels.back}</a>
    </main>
    <CatalogueFooter basePath={config.basePath} labels={c.labels}/>
  </>;
}
