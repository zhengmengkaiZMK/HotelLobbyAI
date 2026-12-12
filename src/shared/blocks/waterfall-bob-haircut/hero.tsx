'use client';

import { TemplateGenerator } from '../viral-home/generator';
import { ViralHeader } from '../viral-home/header';
import styles from './page.module.css';
import { bobTemplate } from './template';

export function BobHero({ zh }: { zh: boolean }) {
  return (
    <>
      <ViralHeader
        onStart={() => document.getElementById('generator')?.scrollIntoView()}
      />
      <section className={`hero ${styles.hero}`}>
        <div className="container">
          <h1>Waterfall Bob Haircut</h1>
          <p className="lead">
            {zh
              ? '上传一张正面照，预览自己剪瀑布波波头的样子。5 秒竖屏视频里，发尾收至肩上，脸颊两侧留出柔和的 S 形波纹。'
              : 'Try a waterfall bob on your own face. Upload one portrait for a five-second video that takes your hair to just above the shoulders with soft waves around your cheeks.'}
          </p>
          <TemplateGenerator
            template={bobTemplate}
            open
            embedded
            onOpenChange={() => {}}
          />
        </div>
      </section>
    </>
  );
}
