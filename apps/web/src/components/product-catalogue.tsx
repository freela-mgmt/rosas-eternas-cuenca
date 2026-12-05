'use client';
import {useEffect, useMemo, useRef, useState} from 'react';
import {PressButton} from '@editorial/design-system';
import type {CatalogueContent} from '../domain/ports/cms/cms.port';
import type {ProductCategory, ProductSummary} from '../domain/value-objects/catalogue/product';
import {ProductCard} from './product-card';

const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es-EC');
const pageSize = 12;

export function ProductCatalogue({products, categories, labels, basePath}: {
  products: ProductSummary[]; categories: ProductCategory[];
  labels: CatalogueContent['labels']; basePath: string;
}) {
  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const [visible, setVisible] = useState(pageSize);
  const grid = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const nextFocus = useRef<number | null>(null);
  useEffect(() => {
    if (nextFocus.current === null) return;
    grid.current?.querySelectorAll<HTMLAnchorElement>('[data-product-id] > a')[nextFocus.current]?.focus();
    nextFocus.current = null;
  }, [visible]);
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('coleccion');
    if (requested && categories.some(item => item.id === requested)) setCategory(requested);
  }, [categories]);
  const filtered = useMemo(() => {
    const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
    const matches = products.filter(product => (!category || product.categories.includes(category)) && terms.every(term => normalize(`${product.name} ${product.categories.map(id => categories.find(item => item.id === id)?.name ?? '').join(' ')}`).includes(term)));
    if (sort !== 'featured') matches.sort((a, b) => {
      if (a.price === null) return b.price === null ? 0 : 1;
      if (b.price === null) return -1;
      return sort === 'low' ? a.price - b.price : b.price - a.price;
    });
    return matches;
  }, [products, categories, category, query, sort]);
  function chooseCategory(value: string) {
    setCategory(value); setVisible(pageSize);
    const url = new URL(window.location.href);
    if (value) url.searchParams.set('coleccion', value); else url.searchParams.delete('coleccion');
    window.history.replaceState(null, '', url.pathname + url.search);
  }
  function reset() {setQuery(''); setSort('featured'); chooseCategory('');}
  return <div>
    <div className="grid gap-4 border-b border-border pb-8 md:grid-cols-[1.2fr_1fr_1fr]">
      <label className="block font-sans text-xs font-semibold">{labels.search}<input ref={search} type="search" value={query} onChange={event => {setQuery(event.target.value); setVisible(pageSize);}} placeholder={labels.searchPlaceholder} className="mt-3 min-h-12 w-full rounded-full border border-primary/30 bg-card px-5 font-normal text-foreground placeholder:text-muted-foreground"/></label>
      <label className="block font-sans text-xs font-semibold">{labels.category}<select value={category} onChange={event => chooseCategory(event.target.value)} className="mt-3 min-h-12 w-full rounded-full border border-primary/30 bg-card px-5 font-normal text-foreground"><option value="">{labels.all}</option>{categories.map(item => <option key={item.id} value={item.id}>{item.name} ({products.filter(product => product.categories.includes(item.id)).length})</option>)}</select></label>
      <label className="block font-sans text-xs font-semibold">{labels.sort}<select value={sort} onChange={event => {setSort(event.target.value); setVisible(pageSize);}} className="mt-3 min-h-12 w-full rounded-full border border-primary/30 bg-card px-5 font-normal text-foreground"><option value="featured">{labels.featured}</option><option value="low">{labels.priceLow}</option><option value="high">{labels.priceHigh}</option></select></label>
    </div>
    <p role="status" className="py-6 font-sans text-xs tabular-nums text-muted-foreground">{labels.showing} {Math.min(visible, filtered.length)} {labels.of} {filtered.length} {labels.results}</p>
    <div ref={grid} className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3" id="catalogue-products">
      {filtered.slice(0, visible).map(product => <ProductCard key={product.id} product={product} basePath={basePath} labels={labels}/>)}
    </div>
    {filtered.length === 0 && <div className="rounded-panel border border-border bg-card px-6 py-12 text-center"><p className="font-body text-xl">{labels.empty}</p><PressButton type="button" onClick={event => {reset(); if (event.detail === 0) search.current?.focus();}} className="mt-5 min-h-12 rounded-full bg-primary px-6 font-sans text-xs font-semibold text-on-primary">{labels.reset}</PressButton></div>}
    {visible < filtered.length && <div className="mt-12 text-center"><PressButton type="button" aria-controls="catalogue-products" onClick={event => {if (event.detail === 0) nextFocus.current = visible; setVisible(count => count + pageSize);}} className="min-h-12 rounded-full border border-primary bg-primary px-8 py-4 font-sans text-xs font-semibold text-on-primary">{labels.loadMore}</PressButton></div>}
  </div>;
}
