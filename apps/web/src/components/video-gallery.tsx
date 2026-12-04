'use client';
import {useEffect, useRef} from 'react';
import type {SiteContent} from '../domain/ports/cms/cms.port';
import {Arrow, Eyebrow, MediaRail} from '@editorial/design-system';

export function VideoGallery({data, basePath}: {data: SiteContent['videos']; basePath: string}) {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const videos = [...section.current?.querySelectorAll('video') || []];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (!entry.isIntersecting) (entry.target as HTMLVideoElement).pause();
    }, {threshold: 0.1});
    videos.forEach(video => observer.observe(video));
    return () => observer.disconnect();
  }, []);
  return <section id={data.id} ref={section} className="mx-auto max-w-site px-gutter py-section">
    <div className="mb-10 grid items-end gap-7 md:grid-cols-[1.2fr_.8fr]"><div><Eyebrow>{data.eyebrow}</Eyebrow><h2 className="mt-5 max-w-2xl font-display text-section font-semibold">{data.title}</h2></div><p className="max-w-lg font-body text-xl leading-8 text-muted-foreground">{data.body}</p></div>
    <MediaRail id="video-rail" title={data.title} labels={data.labels} itemClassName="basis-[82%] sm:basis-[42%] lg:basis-[24%]" items={data.items.map(item =>
      <figure key={item.video}>
        <video controls playsInline muted preload="none" poster={basePath + item.poster} width={item.width} height={item.height} aria-label={item.title} aria-describedby={item.id + '-description'} onPlay={event => {
          section.current?.querySelectorAll('video').forEach(video => {if (video !== event.currentTarget) video.pause();});
        }} className="aspect-[9/16] w-full rounded-panel bg-foreground object-cover">
          <source src={basePath + item.video} type="video/mp4"/>
          <a href={item.source}>{data.originalLabel}</a>
        </video>
        <figcaption className="py-6"><p className="font-sans text-[10px] uppercase tracking-wider text-muted-foreground">{data.formatLabel}</p><h3 className="mt-3 font-display text-xl font-semibold leading-7">{item.title}</h3><p id={item.id + '-description'} className="mt-3 font-body text-lg leading-7 text-muted-foreground">{item.description}</p><a href={item.source} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-3 font-sans text-xs font-semibold underline underline-offset-4">{data.originalLabel}<Arrow diagonal/></a></figcaption>
      </figure>
    )}/>
  </section>;
}
