import {Button, Eyebrow} from '@editorial/design-system';
import type {CatalogueContent} from '../domain/ports/cms/cms.port';
import {ProductCard} from './product-card';

export function CataloguePreview({data, basePath}: {data: CatalogueContent; basePath: string}) {
  const products = data.products.slice(0, 6);
  return <section id={data.id} className="border-y border-border bg-muted">
    <div className="mx-auto max-w-site px-gutter py-section">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl"><Eyebrow>{data.eyebrow}</Eyebrow><h2 className="mt-5 font-display text-section font-semibold">{data.previewTitle}</h2><p className="mt-5 max-w-xl font-body text-xl leading-8 text-muted-foreground">{data.previewBody}</p></div>
        <div><Button href={`${basePath}/catalogo/`}>{data.labels.viewAll}</Button></div>
      </div>
      <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">{products.map(({images, description, code, availability, ...product}) => <ProductCard key={product.id} product={{...product, image: images[0]}} basePath={basePath} labels={data.labels}/>)}</div>
      <p className="mt-8 max-w-3xl font-sans text-[11px] leading-6 text-muted-foreground">{data.snapshot}</p>
    </div>
  </section>;
}
