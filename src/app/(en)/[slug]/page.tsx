import { slugOf, slugs } from '@/lib/links';
import { metadataFor, PageView } from '@/views';

type Props = { params: Promise<{ slug: string }> };

// "not-found" is the designed 404 page. src/proxy.ts shows it for every unknown address.
export const dynamicParams = false;
export const generateStaticParams = () => [...slugs, 'not-found'].map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  return metadataFor('en', slugOf((await params).slug));
}

export default async function Page({ params }: Props) {
  return <PageView lang="en" slug={slugOf((await params).slug)} />;
}
