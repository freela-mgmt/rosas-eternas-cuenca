import {Arrow} from '@editorial/design-system';
import type {CatalogueContent} from '../domain/ports/cms/cms.port';
import type {Product, ProductSummary} from '../domain/value-objects/catalogue/product';

export function ProductPrice({product, labels}: {
  product: Pick<Product, 'price' | 'previousPrice' | 'currency'>;
  labels: CatalogueContent['labels'];
}) {
  const format = (value: number) => `${product.currency} ${new Intl.NumberFormat('es-EC', {minimumFractionDigits: 2, maximumFractionDigits: 2}).format(value)}`;
  return <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-sans text-sm font-semibold tabular-nums">
    <span>{product.price === null ? labels.priceOnRequest : format(product.price)}</span>
    {product.previousPrice !== null && <span className="text-xs font-normal text-muted-foreground"><span className="sr-only">{labels.previousPrice}: </span><s>{format(product.previousPrice)}</s></span>}
  </div>;
}

export function ProductCard({product, basePath, labels}: {
  product: ProductSummary; basePath: string; labels: CatalogueContent['labels'];
}) {
  return <article className="group min-w-0" data-product-id={product.id}>
    <a href={`${basePath}/catalogo/${product.slug}/`} className="block rounded-panel">
      <div className="relative aspect-square overflow-hidden rounded-panel border border-border bg-card">
        <img src={basePath + product.image.thumbnail} srcSet={product.image.width > product.image.thumbnailWidth ? `${basePath + product.image.thumbnail} ${product.image.thumbnailWidth}w, ${basePath + product.image.src} ${product.image.width}w` : undefined} sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw" alt={product.image.alt} width={product.image.width} height={product.image.height} loading="lazy" decoding="async" className="h-full w-full object-contain motion-safe:transition-transform motion-safe:duration-reveal motion-safe:ease-out motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.02]"/>
      </div>
      <div className="flex items-start justify-between gap-4 pb-3 pt-5">
        <div className="min-w-0"><h3 className="mb-3 font-display text-lg font-semibold leading-snug tracking-tight md:text-xl">{product.name}</h3><ProductPrice product={product} labels={labels}/></div>
        <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-card text-primary"><Arrow diagonal/></span>
      </div>
      <span className="sr-only">{labels.viewProduct}: {product.name}</span>
    </a>
  </article>;
}
