// Pagination utilities for Canvas API

export interface PaginationLinks {
  current?: string;
  next?: string;
  prev?: string;
  first?: string;
  last?: string;
}

export interface PaginationParams {
  per_page?: number;
  page?: number;
}

/**
 * Extract pagination links from Link header
 */
export function parseLinkHeader(linkHeader: string | null): PaginationLinks {
  const links: PaginationLinks = {};

  if (!linkHeader) {
    return links;
  }

  const linkParts = linkHeader.split(',');
  for (const part of linkParts) {
    const match = part.match(/<([^>]+)>;\s*rel="([^"]+)"/);
    if (match) {
      const url = match[1];
      const rel = match[2];
      links[rel as keyof PaginationLinks] = url;
    }
  }

  return links;
}

/**
 * Extract page number from URL
 */
export function extractPageFromUrl(url: string): number | null {
  const match = url.match(/[?&]page=(\d+)/);
  return match ? parseInt(match[1], 10) : null;
}

/**
 * Build query string for pagination
 */
export function buildPaginationQuery(params: PaginationParams): string {
  const queryParams: string[] = [];

  if (params.per_page) {
    queryParams.push(`per_page=${params.per_page}`);
  }

  if (params.page) {
    queryParams.push(`page=${params.page}`);
  }

  return queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
}

/**
 * Get all pages from a paginated endpoint
 */
export async function getAllPages<T>(
  fetchPage: (page: number) => Promise<{ data: T[]; links?: PaginationLinks }>
): Promise<T[]> {
  const allItems: T[] = [];
  let currentPage = 1;
  let hasMore = true;

  while (hasMore) {
    const response = await fetchPage(currentPage);
    allItems.push(...response.data);

    if (response.links?.next) {
      const nextPage = extractPageFromUrl(response.links.next);
      if (nextPage && nextPage > currentPage) {
        currentPage = nextPage;
      } else {
        hasMore = false;
      }
    } else {
      hasMore = false;
    }
  }

  return allItems;
}

