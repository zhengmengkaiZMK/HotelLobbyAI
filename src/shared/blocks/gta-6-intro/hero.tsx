'use client';

import type { ReactNode } from 'react';

import { TemplateGenerator } from '@/shared/blocks/viral-home/generator';
import { ViralHeader } from '@/shared/blocks/viral-home/header';

import styles from './page.module.css';
import { gtaIntroTemplate } from './templates';

export function GtaIntroHero({
  heading,
  lead,
}: {
  heading: ReactNode;
  lead: string;
}) {
  return (
    <>
      <ViralHeader
        onStart={() => document.getElementById('generator')?.scrollIntoView()}
      />
      <section className={`hero ${styles.hero}`}>
        <div className="container">
          <h1>{heading}</h1>
          <p className="lead">{lead}</p>
          <TemplateGenerator
            template={gtaIntroTemplate}
            open
            embedded
            onOpenChange={() => {}}
          />
        </div>
      </section>
    </>
  );
}
