import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { buildMetadata } from '@/lib/seo';
import { SetupChecklist } from './SetupChecklist';

export const metadata: Metadata = buildMetadata({
  title: 'AI Setup Check: Personal & Business Checklist',
  description:
    'A simple checklist with copy-ready prompts to see what AI can find about you and your business, and to tighten your AI setup.',
  canonical: '/resources/ai-setup-check',
});

export default function AISetupCheckPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <SetupChecklist />
      <Footer minimal />
    </div>
  );
}
