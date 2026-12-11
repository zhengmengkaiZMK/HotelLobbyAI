'use client';

import { TemplateGenerator } from '../viral-home/generator';
import { ViralHeader } from '../viral-home/header';
import styles from './page.module.css';
import { elfTemplate } from './template';

export function ElfHero({ zh }: { zh: boolean }) {
  return (
    <>
      <ViralHeader
        onStart={() => document.getElementById('generator')?.scrollIntoView()}
      />
      <section className={`hero ${styles.hero}`}>
        <div className="container">
          <h1>Elf on the Shelf AI</h1>
          <p className="lead">
            {zh
              ? '上传一张人物照片，让红帽精灵趁主角熟睡时偷偷爬上肩头。'
              : 'Cast one photo as the sleeper. Watch a red-hatted elf sneak up to their shoulder.'}
          </p>
          <TemplateGenerator
            template={elfTemplate}
            open
            embedded
            onOpenChange={() => {}}
          />
        </div>
      </section>
    </>
  );
}
