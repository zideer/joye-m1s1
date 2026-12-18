import { chapters } from '../data/chapters.js';
import { site, seriesPlan } from '../data/site.js';
import { getStoriesByChapter } from '../data/stories/index.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const principles = [
  {
    icon: 'clover',
    title: '原创，是第一原则',
    text: '青禾初级中学、于佳宜、何棠、秦朗、罗一鸣、江小鸥，以及这个系列里的每一个小故事，都是为它独立创作的。不复制、不模仿、不仿写任何已有儿童文学的人物关系、标志性语言、口头禅与具体情节，也不使用任何已有作品的插画或角色形象。'
  },
  {
    icon: 'leaf',
    title: '成长藏在很小的事情里',
    text: '一张被风吹起的分班榜、一声食堂二楼的“哎”、一场跑到最后一圈才敢掉的眼泪。故事不追求惊天动地的转折，而是把一天认真看完：一个小孩是怎么从“我不懂”走到“我先问一问”，再走到“我敢一个人往前走”的。'
  },
  {
    icon: 'heart',
    title: '不把孩子写成小大人',
    text: '佳宜会着急、会嫉妒、会把问题憋在心里不敢举手。大人也会犯错：爸爸答应的事会忘，妈妈被一道题问得心里发虚，老师也会说错话，第二天再补一句。每个人都在自己的速度里长大。'
  },
  {
    icon: 'book',
    title: '给亲子共读留位置',
    text: '每篇故事后的两个问题，不是阅读理解考试。参考答案只是给大人的扶手，真正重要的，是孩子说出的那个也许完全不同、却属于他自己的答案。'
  }
];

const catalog = () => `
  <div class="catalog">
    ${chapters
      .map(
        (chapter) => `
      <details class="catalog__chapter" style="--catalog-color:${chapter.color};--catalog-soft:${chapter.soft}">
        <summary>
          <span class="catalog__num">第 ${chapter.id} 章</span>
          <span class="catalog__title">${chapter.title}</span>
          <span class="catalog__range">${chapter.range} · ${getStoriesByChapter(chapter.id).length} 篇</span>
          <span class="catalog__toggle">${icon('chevronDown')}</span>
        </summary>
        <ol class="catalog__list">
          ${getStoriesByChapter(chapter.id)
            .map(
              (story) => `<li><a href="#/stories/${story.id}"><span>${String(story.id).padStart(2, '0')}</span>${escapeHTML(story.title)}</a></li>`
            )
            .join('')}
        </ol>
      </details>
    `
      )
      .join('')}
  </div>
`;

const sceneGallery = site.sceneGallery;

const faqs = site.faqs;

export const aboutPage = {
  title: '关于这个系列',
  description: '《佳宜时光》的创作手记：世界观、创作原则、M1-S1 目录、初中六学期计划，以及这个纯静态网站的制作方式。',
  render: () => `
    <div class="page page--about">
      <section class="about-hero">
        <div class="page-shell about-hero__inner">
          <div class="about-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个系列</p>
            <h1>一个普通女孩，<br />不普通的成长。</h1>
            <p class="about-hero__lead">《佳宜时光》是一套原创中文儿童校园成长故事。这一册翻开新的一页：十二岁半的于佳宜升入青禾初级中学，开始初一上学期的 ${site.storyCount} 篇新日记。九月一日，分班榜贴在校门口——四叶草小队六个人，分进了六间不同的教室。新同桌叫何棠，后桌叫罗一鸣；老队员们散在同一栋楼里，只能在食堂二楼、放学路上和运动会上碰头。这个学期，她要学会的第一件事是：朋友分开了，友情怎么接着长。</p>
            <div class="about-hero__meta">
              <span>${icon('book')} ${site.semesterCode} · ${site.storyCount} 篇</span>
              <span>${icon('user')} ${site.ageRange}</span>
              <span>${icon('clover')} ${site.school} · ${site.className}</span>
            </div>
          </div>
          <figure class="about-hero__image">
            <img src="${asset('images/scenes/clover-still-life.webp')}" alt="木桌上摊开的日记本、四叶草、铅笔和一杯热牛奶" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sun')} 一本日记，一支铅笔，一整个学期。</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="about-section" id="world">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>世界观的起点</p>
            <h2>如果学校是一张地图</h2>
          </div>
          <div class="worldview-grid">
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('home')}</span>
              <h3>${site.school}</h3>
              <p>一所普通的城市初级中学：三栋楼，一个操场，一条种满法桐的路。这学期，故事从“你在几班”开始：分班榜前的那一小块沉默，军训口令里晒黑的第一张脸，食堂二楼靠窗的“老位置”，运动会看台上隔空喊出的旧绰号。小学的毕业树还站在隔壁，初中的新教室先在五楼等着——楼层高了，路远了一点，人却未必走散。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clock')}</span>
              <h3>${site.semester}</h3>
              <p>故事从九月一日开学开始，到一月的期末与寒假结束。秋天开学，冬天散学，一个学期装下四十多个新名字和六间教室的距离。日期、天气和课程都尽量连续，中秋、国庆、重阳、冬至、元旦这些日子，都按真实日期排进日记。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clover')}</span>
              <h3>新同桌、老队长与初一（5）班</h3>
              <p>四叶草小队没有散，只是换了坐法：恒之在一班，子默在二班，程野在四班，佳宜在五班，清和在六班，依菡在八班。新朋友一个接一个来报到——同桌何棠跑四百米像一阵风，学习委员秦朗说话慢而准，后桌罗一鸣是历史故事篓子，文娱委员江小鸥一开口全班就安静。初中的第一课不是数学，是重新认识“我们”。</p>
            </article>
          </div>
          <blockquote class="about-quote">
            “我们想记录的不是一个孩子如何变得优秀，而是一个孩子如何慢慢认识自己，也认识别人。”
            <cite>——《佳宜时光》创作组</cite>
          </blockquote>
        </section>

        <section class="about-section" id="places">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事发生的地方</p>
            <h2>把镜头放在小事旁边</h2>
            <p>校门口的分班红榜、五楼走廊尽头的新教室、食堂二楼靠窗的第四张桌子、操场上画着白线的八百米起点、隔壁班门口那一声“哎”。这些地方很普通，但一个孩子的一天，大都发生在这里。</p>
          </div>
          <div class="scene-gallery">
            ${sceneGallery
              .map(
                (scene) => `<figure class="scene-card">
                  <img src="${asset(scene.src)}" alt="${escapeHTML(scene.label)}：${escapeHTML(scene.note)}" width="1024" height="768" loading="lazy" />
                  <figcaption><strong>${scene.label}</strong><span>${scene.note}</span></figcaption>
                </figure>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="principles">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>创作原则</p>
            <h2>我们认真守住的四件事</h2>
            <p>这些原则决定了故事可以写什么，也决定了什么坚决不写。</p>
          </div>
          <div class="principles-grid">
            ${principles
              .map(
                (item, index) => `<article class="principles-grid__item">
                  <span class="principles-grid__num">0${index + 1}</span>
                  <span class="principles-grid__icon">${icon(item.icon)}</span>
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </article>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="catalog">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>${site.semesterCode} 完整目录</p>
            <h2>${site.storyCount} 篇，一次看完</h2>
            <p>${site.chapterCount} 个章节，故事按日期一段一段排好。点开任意一章，可以直接进入那一篇。</p>
          </div>
          ${catalog()}
        </section>

        <section class="about-section" id="plan">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>长期计划</p>
            <h2>小学十二册写完，初中从这里开始</h2>
            <p>一到六年级的十二个学期已经全部完结；初中计划六个学期，跟着佳宜和她的新同学一起长大——老队员们会一直在隔壁班，等着在食堂、在放学路上、在运动会上碰头。</p>
          </div>
          <div class="series-plan">
            ${seriesPlan
              .map(
                (semester) => `<div class="series-plan__item ${semester.status === 'done' ? 'is-done' : ''}">
                  <span class="series-plan__code">${semester.code}</span>
                  <span class="series-plan__name">${semester.semester}</span>
                  <span class="series-plan__status">${semester.note}${semester.countLabel ? ` · ${semester.countLabel}` : ''}</span>
                </div>`
              )
              .join('')}
          </div>
          <p class="series-plan__note">${icon('leaf')} 小学十二册（四百三十四篇）已经完结；初中的第一册从这里开始——问题没有毕业，故事换了个地方继续。</p>
        </section>

        <section class="about-section" id="site">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个网站</p>
            <h2>一个安静的纯静态小站</h2>
          </div>
          <div class="site-facts">
            <div class="site-facts__item">
              <span>${icon('book')}</span>
              <h3>不依赖后端</h3>
              <p>网站由 Vite 构建，使用原生 HTML、CSS 和 JavaScript。没有账号、数据库、追踪脚本，也没有收集任何个人信息。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('heart')}</span>
              <h3>收藏留在本地</h3>
              <p>收藏、阅读进度和字号偏好只保存在浏览器的 localStorage 中。换一台设备、换一个浏览器，它们不会跟着走。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('sun')}</span>
              <h3>所有图片都在本地</h3>
              <p>站内不引用任何外部图片链接。每张插画都以本地 WebP 文件加载，并为图片准备了替代文字与本地占位图。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('leaf')}</span>
              <h3>可以安静地读</h3>
              <p>页面照顾手机、平板与桌面，支持键盘操作和减少动效偏好。正文提供四档字号，故事默认在舒适的行宽里排版。</p>
            </div>
          </div>
          <div class="about-links">
            <a class="text-link" href="#/stories">开始读故事 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/characters">认识新同学与老队员 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="about-section" id="faq">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>常见问题</p>
            <h2>一些被问过的问题</h2>
          </div>
          <div class="faq-list">
            ${faqs
              .map(
                (faq) => `<details class="faq-item">
                  <summary>${escapeHTML(faq.q)}<span>${icon('chevronDown')}</span></summary>
                  <p>${escapeHTML(faq.a)}</p>
                </details>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="dad-note">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>写信的人</p>
            <h2>佳宜爸爸的寄语</h2>
          </div>
          <div class="dad-note">
            <div class="dad-note__portrait">
              <img src="${asset('images/characters/dad.webp')}" alt="佳宜爸爸：细框眼镜、浅蓝色连帽卫衣，手里拿着一本书，站在落满阳光的窗边微笑" width="900" height="1200" loading="lazy" />
              <span>佳宜爸爸</span>
            </div>
            <div class="dad-note__body">
              <h3 id="dad-note-title">写给佳宜，也写给正在读的你</h3>
              ${site.dadNote.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
              <p class="dad-note__sign">—— 佳宜爸爸</p>
            </div>
          </div>
        </section>

        <aside class="about-footer-card">
          <span class="about-footer-card__mark">${icon('clover')}</span>
          <div>
            <h2>${site.title}</h2>
            <p>${site.english} · ${site.semester} · ${site.semesterCode}</p>
            <p class="about-footer-card__small">本作品为原创虚构故事。人物、学校与事件均为创作，如有雷同纯属巧合。插画为原创 AI 生成画面，不使用任何已有出版物的插图或角色形象。</p>
            <span>© Joye's Golden Times 创作组</span>
          </div>
        </aside>
      </div>
    </div>
  `
};
