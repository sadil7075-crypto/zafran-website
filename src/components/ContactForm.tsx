'use client';
import type { ReactNode } from 'react';
import type { Lang } from '@/data/types';
import { say } from '@/i18n/live';
import { MessageForm } from './MessageForm';

export const ContactForm = ({ lang, ready, label, children }: { lang: Lang; ready: string; label: string; children: ReactNode }) => (
  <MessageForm swap className="letter" lang={lang} title={ready} messageLabel={label} write={(a) => ({ subject: a['c-topic'], text: `${a['c-topic']}\n\n${a['c-msg']}\n\n${a['c-name']}\n${say(lang, 'Reply to:')} ${a['c-reach']}` })}>{children}</MessageForm>
);
