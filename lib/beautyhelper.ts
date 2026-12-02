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

/** Returns only verified, visible retailer links with direct product links ordered first. */
export function getVisibleRetailerLinks(product: BeautyProduct): RetailerLink[] {
  const visible = product.links.filter(
    (l) =>
      l.visible &&
      Boolean(l.url) &&
      (l.status === 'verified_product' || l.status === 'verified_search')
  );

  return visible.sort((a, b) => {
    if (a.kind === b.kind) return 0;
    return a.kind === 'product' ? -1 : 1;
  });
}

/** Formats user-facing button labels without claiming unverified prices. */
export function getRetailerButtonLabel(link: RetailerLink): string {
  if (link.kind === 'search') {
    return `Search on ${link.retailer}`;
  }
  return link.availabilityNote ? `View on ${link.retailer}` : `Shop on ${link.retailer}`;
}
