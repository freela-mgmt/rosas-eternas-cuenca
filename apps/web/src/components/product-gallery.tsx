'use client';
import {useState} from 'react';
import {PressButton} from '@editorial/design-system';
import type {ProductImage} from '../domain/value-objects/catalogue/product';
import type {CatalogueContent} from '../domain/ports/cms/cms.port';

export function ProductGallery({images, basePath, labels}: {
  images: ProductImage[]; basePath: string; labels: CatalogueContent['labels'];
}) {
  const [selected, setSelected] = useState(0);
  const image = images[selected];
  return <div role="group" aria-label={labels.photos} className="min-w-0">
    <div className="aspect-square overflow-hidden rounded-panel border border-border bg-card">
      <img src={basePath + image.src} srcSet={image.width > image.thumbnailWidth ? `${basePath + image.thumbnail} ${image.thumbnailWidth}w, ${basePath + image.src} ${image.width}w` : undefined} sizes="(max-width: 1024px) 90vw, 48vw" alt={image.alt} width={image.width} height={image.height} fetchPriority="high" className="h-full w-full object-contain"/>
    </div>
    {images.length > 1 && <div className="mt-4 flex flex-wrap gap-3">
      {images.map((photo, index) => <PressButton type="button" key={photo.src} onClick={() => setSelected(index)} aria-label={`${labels.photo} ${index + 1} ${labels.of} ${images.length}`} aria-pressed={selected === index} className={`h-16 w-16 overflow-hidden rounded-xl border-2 bg-card md:h-20 md:w-20 ${selected === index ? 'border-primary' : 'border-transparent'}`}>
        <img src={basePath + photo.thumbnail} alt="" width="80" height="80" loading="lazy" className="h-full w-full object-contain"/>
      </PressButton>)}
    </div>}
    <p className="mt-4 font-sans text-[10px] leading-5 text-muted-foreground">{labels.sourceNote}</p>
  </div>;
}
