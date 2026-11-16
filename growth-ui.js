(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const page = $('growth');
  const calendar = window.BABY_TODAY;
  const data = window.BABY_VACCINES;
  if (!page || !calendar || !data) return;

  const route = '#growth/vaccines';
  const cards = new Map();
  const agePoints = data.groups.flatMap(group => group.items).filter(item => Number.isInteger(item.months));

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function sourceLinks(ids) {
    const line = element('p', '', 'vaccine-refs');
    for (const id of ids) {
      const source = data.sources[id];
      const link = element('a', source.label);
      link.href = source.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      line.append(link);
    }
    return line;
  }

  function renderCard(item) {
    const card = element('article', '', 'vaccine-card');
    const header = element('div', '', 'vaccine-card-header');
    const title = element('h3', item.label);
    title.id = 'vaccine-' + item.id;
    title.tabIndex = -1;
    const badge = element('span', '', 'vaccine-age-badge');
    badge.hidden = true;
    header.append(title, badge);
    const list = element('ul');
    for (const vaccine of item.vaccines) list.append(element('li', vaccine));
    card.append(header, list);
    if (item.note) card.append(element('p', item.note, 'growth-muted'));
    if (item.refs) card.append(sourceLinks(item.refs));

    if (item.months !== 0) {
      const add = element('button', '预约已确认，加入待办', 'vaccine-task-button');
      add.type = 'button';
      add.dataset.familyTask = `疫苗接种预约（${item.label}）`;
      add.dataset.familySource = route + '/' + item.id;
      add.setAttribute('aria-label', `${item.label}，预约已确认，加入待办`);
      card.append(add);
    }

    cards.set(item.id, {card, title, badge});
    return card;
  }

  const container = $('growth-vaccine-list');
  for (const group of data.groups) {
    const section = element('section', '', 'vaccine-group');
    const header = element('h2', group.title);
    const grid = element('div', '', 'vaccine-grid');
    for (const item of group.items) grid.append(renderCard(item));
    section.append(header, grid);
    container.append(section);
  }

  function ageLabel(months) {
    if (months === 0) return '未满 1 月龄';
    if (months < 12) return `${months} 月龄`;
    const years = `${Math.floor(months / 12)} 周岁`;
    return months % 12 ? `${years} ${months % 12} 个月` : years;
  }

  let shownMonths;
  function showAge({birthDate, today}) {
    const months = calendar.completedMonths(birthDate, today);
    if (months === shownMonths) return;
    shownMonths = months;

    const current = months !== null && months < 84
      ? agePoints.filter(item => item.months <= months).at(-1)
      : null;
    const next = months !== null ? agePoints.find(item => item.months > months) : null;
    for (const [id, {card, badge}] of cards) {
      const state = id === current?.id ? 'current' : id === next?.id ? 'next' : '';
      card.dataset.ageStage = state;
      badge.hidden = !state;
      badge.textContent = state === 'current' ? '当前年龄段' : '下个年龄节点';
    }

    const nextValue = $('growth-next-value');
    if (next) {
      const link = element('a', next.label + ' →');
      link.href = route + '/' + next.id;
      nextValue.replaceChildren(link);
    } else {
      nextValue.textContent = months === null ? '设置出生日期后查看' : '按学校通知和门诊安排核对';
    }

    $('growth-age-value').textContent = months === null ? '尚未设置出生日期' : ageLabel(months);
    const preview = $('vaccine-preview-info');
    if (months === null) preview.textContent = '按年龄查北京常规接种。设置出生日期后可看近期参考。';
    else if (next) preview.textContent = `${ageLabel(months)} · 下个年龄节点 ${next.label}。接种日期以门诊预约为准。`;
    else preview.textContent = `${ageLabel(months)} · 查看学龄接种安排，按接种证和门诊记录核对。`;
  }

  function revealRoute() {
    if (page.hidden) return;
    const hash = location.hash;
    const target = cards.get(hash.slice(route.length + 1));
    requestAnimationFrame(() => {
      if (location.hash !== hash) return;
      if (target) target.card.scrollIntoView?.({block: 'start'});
      (target?.title || $('growth-title')).focus({preventScroll: true});
    });
  }

  window.addEventListener('baby:todayrender', event => showAge(event.detail));
  window.addEventListener('hashchange', revealRoute);
  revealRoute();
})();
