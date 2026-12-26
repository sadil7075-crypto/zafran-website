import { steepSteps } from '@/data/help';
import type { Text } from '@/i18n';
import type { Page } from '@/lib/page';
import { SteepDial } from './SteepDial';

export const Steps = ({ page, steps }: { page: Page; steps: [Text, Text][] }) => (
  <ol className="steps">{steps.map(([title, text]) => <li key={title}><h3>{page.t(title)}</h3><p>{page.t(text)}</p></li>)}</ol>
);

export const Steep = ({ page, id }: { page: Page; id: string }) => (
  <SteepDial lang={page.lang} id={id} title={<h2 className="big">{page.t('Let it steep')}</h2>}>
    <Steps page={page} steps={steepSteps} />
  </SteepDial>
);
