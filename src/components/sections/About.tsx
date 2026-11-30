'use client';

import { useI18n } from '@/i18n/context';
import { profileData } from '@/data/profile';
import Card from '../ui/Card';
import { ArrowUpRight } from 'lucide-react';

const certifications = {
  en: [
    'High school, Colégio Cleoracy Aparecida Gil (expected graduation: 2027)',
    'Anthropic Academy: AI Capabilities and Limitations (Aug 2026, credential n7y526j4hw3t)',
    'React JS 19 and Next.js 15',
    'Complete Web Development (20 courses and 20 projects)'
  ],
  pt: [
    'Ensino médio, Colégio Cleoracy Aparecida Gil (conclusão prevista: 2027)',
    'Anthropic Academy: AI Capabilities and Limitations (ago/2026, credencial n7y526j4hw3t)',
    'React JS 19 e Next.js 15',
    'Desenvolvimento Web Completo (20 cursos e 20 projetos)'
  ]
};

export default function About() {
  const { locale, t } = useI18n();
  return (
    <section id="about" className="section-shell">
      <h2 className="section-title">{t.about.title}</h2>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="max-w-[65ch] space-y-5 text-text-secondary leading-7">
          <p>{profileData.bio[locale]}</p>
          <p>{profileData.story[locale]}</p>
          <p>{profileData.passions[locale]}</p>
        </div>
        <Card hoverEffect={false} className="flex flex-col justify-between gap-6 lg:self-start">
          <div>
            <h3 className="font-semibold mb-3">{locale === 'pt' ? 'O próximo passo' : 'Looking ahead'}</h3>
            <p className="text-sm text-text-secondary leading-relaxed">{profileData.goals[locale]}</p>
          </div>
          <a href="#education" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:underline underline-offset-4 rounded-md">
            {locale === 'pt' ? 'Minha experiência internacional' : 'My international experience'}<ArrowUpRight className="size-4" />
          </a>
          <div className="border-t border-border-custom pt-5">
            <h3 className="font-semibold mb-3">{locale === 'pt' ? 'Formação e certificações' : 'Education and certifications'}</h3>
            <ul className="space-y-2.5 text-sm text-text-secondary leading-relaxed">
              {certifications[locale].map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </Card>
      </div>
    </section>
  );
}
