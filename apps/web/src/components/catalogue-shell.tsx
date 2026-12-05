import {Arrow} from '@editorial/design-system';
import type {CatalogueContent} from '../domain/ports/cms/cms.port';

export function CatalogueHeader({name, basePath, labels, whatsapp}: {
  name: string; basePath: string; labels: CatalogueContent['labels']; whatsapp: string;
}) {
  return <header className="bg-foreground text-surface [&_:focus-visible]:outline-secondary">
    <div className="mx-auto flex max-w-site items-center justify-between gap-5 border-b border-border/30 px-gutter py-5 md:py-7">
      <a href={`${basePath}/`} className="font-display text-xl font-bold tracking-tight md:text-2xl">{name}<span className="mt-1 block font-sans text-[9px] font-normal tracking-widest">{labels.catalogue}</span></a>
      <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-secondary px-5 font-sans text-xs font-semibold text-on-secondary motion-safe:transition-transform motion-safe:duration-release motion-safe:ease-out motion-safe:[&:active:not(:focus-visible)]:scale-[.97] motion-safe:[&:active]:duration-press"><span className="hidden md:inline">{labels.contact}</span><span className="md:hidden">{labels.contactShort}</span><Arrow diagonal/></a>
    </div>
  </header>;
}

export function CatalogueFooter({basePath, labels}: {basePath: string; labels: CatalogueContent['labels']}) {
  return <footer className="mx-auto flex max-w-site flex-col justify-between gap-5 px-gutter py-10 font-sans text-xs leading-6 text-muted-foreground md:flex-row">
    <div><a href={`${basePath}/`} className="font-semibold text-foreground">{labels.footer}</a><p className="mt-2">{labels.preview}</p><p className="mt-2 max-w-xl text-[10px]">{labels.rightsNotice}</p></div>
    <a href={`${basePath}/catalogo/`} className="inline-flex min-h-11 items-center gap-4 self-start underline underline-offset-4">{labels.catalogue}<Arrow/></a>
  </footer>;
}
