import { metadataFor, PageView } from '@/views';

export const metadata = metadataFor('fa', 'home');

export default function Page() {
  return <PageView lang="fa" slug="home" />;
}
