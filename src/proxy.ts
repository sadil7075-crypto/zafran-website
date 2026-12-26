import { NextResponse, type NextRequest } from 'next/server';
import { slugOf } from '@/lib/links';

/** Unknown addresses get the designed 404 page of their language, with a real 404 status and the right lang and dir in the HTML. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (slugOf(pathname) !== '404') return NextResponse.next();
  const page = /^\/fa(\/|$)/.test(pathname) ? '/fa/not-found' : '/not-found';
  return NextResponse.rewrite(new URL(page, request.url), { status: 404 });
}

// everything except Next's own files, the pictures and the icon
export const config = { matcher: ['/((?!_next/|img/|icon\\.svg).*)'] };
