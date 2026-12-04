import type {SiteContent} from '../domain/ports/cms/cms.port';
import {Arrow, Eyebrow, MediaRail} from '@editorial/design-system';

export function SocialGallery({data, basePath}: {data: SiteContent['gallery']; basePath: string}) {
  return <section id={data.id} className="bg-muted px-gutter py-section"><div className="mx-auto max-w-site">
    <div className="mb-10 grid items-end gap-7 md:grid-cols-[1.2fr_.8fr]">
      <div><Eyebrow>{data.eyebrow}</Eyebrow><h2 className="mt-5 max-w-2xl font-display text-section font-semibold">{data.title}</h2></div>
      <div><p className="max-w-lg font-body text-xl leading-8 text-muted-foreground">{data.body}</p><a href={data.profile} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-4 font-sans text-xs font-semibold underline underline-offset-4">{data.profileLabel}<Arrow diagonal/></a></div>
    </div>
    <MediaRail id="photo-rail" title={data.title} labels={data.labels} itemClassName="basis-[84%] sm:basis-[46%] lg:basis-[31%]" items={data.items.map(item =>
      <figure key={item.image} className="overflow-hidden rounded-panel bg-card">
        <img src={basePath + item.image} srcSet={`${basePath + item.smallImage} 480w, ${basePath + item.image} ${item.width}w`} sizes="(max-width: 639px) 80vw, (max-width: 1023px) 43vw, 30vw" width={item.width} height={item.height} alt={item.alt} loading="lazy" className="aspect-square w-full object-contain"/>
        <figcaption className="px-5 py-6"><p className="font-display text-lg font-semibold leading-6">{item.title}</p><a href={item.source} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-3 font-sans text-xs text-foreground underline underline-offset-4">{data.sourceLabel}<Arrow diagonal/></a></figcaption>
      </figure>
    )}/>
    <p className="mt-4 max-w-2xl font-sans text-xs leading-6 text-muted-foreground">{data.note}</p>
  </div></section>;
}
