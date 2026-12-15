export type RetailerLinkKind = 'product' | 'search';

export type LinkAuditStatus =
  | 'verified_product'
  | 'verified_search'
  | 'hidden_404'
  | 'hidden_invalid_redirect'
  | 'hidden_unverified_rate_limited'
  | 'hidden_unverified';

export interface RetailerLink {
  retailer: string;
  kind: RetailerLinkKind;
  status: LinkAuditStatus;
  url: string | null;
  visible: boolean;
  verifiedAt?: string;
  verifiedSpec?: string;
  availabilityNote?: string;
  reason?: string;
}

export interface BeautyProduct {
  id: string;
  brand: string;
  name: string;
  shade: string;
  category: string;
  season: string;
  subtone: string;
  swatchHex: string;
  whyItFits: string;
  links: RetailerLink[];
}

/** Returns only verified, visible retailer links with direct product links and Amazon US ordered first. */
export function getVisibleRetailerLinks(product: BeautyProduct): RetailerLink[] {
  const visible = product.links.filter(
    (l) =>
      l.visible &&
      Boolean(l.url) &&
      (l.status === 'verified_product' || l.status === 'verified_search')
  );

  return visible.sort((a, b) => {
    if (a.kind !== b.kind) {
      return a.kind === 'product' ? -1 : 1;
    }
    const aAmz = a.retailer === 'Amazon US' ? 0 : 1;
    const bAmz = b.retailer === 'Amazon US' ? 0 : 1;
    return aAmz - bAmz;
  });
}

/** Builds retailer destination URL, attaching Amazon Associate tag when configured in env. */
export function buildRetailerUrl(link: RetailerLink): string {
  const baseUrl = link.url || '#';
  if (link.retailer !== 'Amazon US' || !baseUrl.startsWith('https://')) {
    return baseUrl;
  }
  const tag = (process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG || '').trim();
  if (!tag || !/^[a-zA-Z0-9-]{3,40}$/.test(tag)) {
    return baseUrl;
  }
  try {
    const parsed = new URL(baseUrl);
    if (!parsed.searchParams.has('tag')) {
      parsed.searchParams.set('tag', tag);
    }
    return parsed.toString();
  } catch {
    return baseUrl;
  }
}

/** Formats user-facing button labels without claiming unverified prices. */
export function getRetailerButtonLabel(link: RetailerLink): string {
  if (link.kind === 'search') {
    return `Search on ${link.retailer}`;
  }
  return link.availabilityNote ? `View on ${link.retailer}` : `Shop on ${link.retailer}`;
}
