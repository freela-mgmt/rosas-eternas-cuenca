import type content from '../../../../content/es-EC/site.json';
import type catalogue from '../../../../content/es-EC/catalogue.json';
import type {Product, ProductCategory} from '../../value-objects/catalogue/product';
export type CatalogueContent = Omit<typeof catalogue, 'products' | 'categories'> & {
  products: Product[];
  categories: ProductCategory[];
};
export type SiteContent=typeof content & {catalogue: CatalogueContent};
export interface CmsPort {read():SiteContent;}
