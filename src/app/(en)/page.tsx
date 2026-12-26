import { metadataFor, PageView } from '@/views';

export const metadata = metadataFor('en', 'home');

export default function Page() {
  return <PageView lang="en" slug="home" />;
}
