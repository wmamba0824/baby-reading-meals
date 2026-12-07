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
      if (!source) continue;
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
    card.append(header);

    if (item.vaccines && item.vaccines.length) {
      const freeLabel = element('p', '🟢 一类免费常规', 'vaccine-tier-label is-free');
      const list = element('ul');
      for (const vaccine of item.vaccines) list.append(element('li', vaccine));
      card.append(freeLabel, list);
    } else {
      card.append(element('p', '🟢 本月无固定国家免费接种，适合缓冲补种或安排自费档期', 'growth-muted'));
    }

    if (item.optional && item.optional.length) {
      const optLabel = element('p', '🔵 当月常见自费／替代参考', 'vaccine-tier-label is-paid');
      const optList = element('ul', '', 'vaccine-optional-list');
      for (const opt of item.optional) optList.append(element('li', opt));
      card.append(optLabel, optList);
    }

    if (item.focus) {
      card.append(element('p', '📌 ' + item.focus, 'vaccine-focus-tip'));
    }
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

  // Render panoramic comparison table + free vs paid PK section + 3 CDC rules
  const overview = $('growth-vaccine-overview');
  if (overview && Array.isArray(data.catalog)) {
    const tableSection = element('section', '', 'growth-panel vaccine-catalog-section');
    const tableTitle = element('h2', '全部免费 & 常见自费疫苗全景对比表');
    tableTitle.id = 'vaccine-table';
    tableTitle.tabIndex = -1;
    const tableDesc = element(
      'p',
      '标明免费/自费属性、预防的核心重症疾病、全球及国内临床验证应用年限与常规月龄窗口，支持按类别一键筛选。',
      'growth-muted'
    );

    const filterBar = element('div', '', 'vaccine-filters');
    filterBar.setAttribute('role', 'group');
    filterBar.setAttribute('aria-label', '按费用与替代属性筛选疫苗');
    const filters = [
      {key: 'all', label: `全部（${data.catalog.length}）`},
      {key: 'free', label: `🟢 一类免费必打（${data.catalog.filter(x => x.fee === 'free').length}）`},
      {key: 'paid', label: `🔵 二类自费常见（${data.catalog.filter(x => x.fee === 'paid').length}）`},
      {key: 'replace', label: '🔄 涉及替代/升级'}
    ];

    const tableWrap = element('div', '', 'vaccine-table-wrap');
    const table = element('table', '', 'vaccine-compare-table');
    const thead = element('thead');
    const headRow = element('tr');
    for (const col of ['疫苗名称', '费用属性', '预防核心疾病', '临床验证年限', '常规月龄与剂次', '选型提示与依据']) {
      headRow.append(element('th', col));
    }
    thead.append(headRow);
    const tbody = element('tbody');
    table.append(thead, tbody);
    tableWrap.append(table);

    let activeFilter = 'all';
    const filterButtons = [];

    function renderTableRows() {
      tbody.replaceChildren();
      const rows = data.catalog.filter(item => {
        if (activeFilter === 'free') return item.fee === 'free';
        if (activeFilter === 'paid') return item.fee === 'paid';
        if (activeFilter === 'replace') return Boolean(item.replaceable);
        return true;
      });
      for (const item of rows) {
        const tr = element('tr');
        tr.dataset.fee = item.fee;

        const tdName = element('td');
        tdName.append(element('strong', item.name));
        tdName.append(element('span', item.tech, 'vaccine-cell-sub'));

        const tdFee = element('td');
        tdFee.append(
          element(
            'span',
            item.fee === 'free' ? '🟢 ' + item.feeLabel : '🔵 ' + item.feeLabel,
            'vaccine-fee-pill ' + (item.fee === 'free' ? 'is-free' : 'is-paid')
          )
        );

        const tdPrevents = element('td', item.prevents);
        const tdHistory = element('td');
        tdHistory.append(element('span', item.history, 'vaccine-history-badge'));
        const tdSchedule = element('td', item.schedule);

        const tdTip = element('td');
        tdTip.append(element('span', item.tip));
        if (item.refs && item.refs.length) tdTip.append(sourceLinks(item.refs));

        tr.append(tdName, tdFee, tdPrevents, tdHistory, tdSchedule, tdTip);
        tbody.append(tr);
      }
    }

    for (const f of filters) {
      const btn = element('button', f.label, 'vaccine-filter-btn');
      btn.type = 'button';
      btn.dataset.vaccineFilter = f.key;
      btn.setAttribute('aria-pressed', f.key === activeFilter ? 'true' : 'false');
      btn.addEventListener('click', () => {
        activeFilter = f.key;
        for (const b of filterButtons) {
          b.setAttribute('aria-pressed', b.dataset.vaccineFilter === activeFilter ? 'true' : 'false');
        }
        renderTableRows();
      });
      filterButtons.push(btn);
      filterBar.append(btn);
    }

    renderTableRows();
    tableSection.append(tableTitle, tableDesc, filterBar, tableWrap);
    overview.append(tableSection);
    cards.set('table', {card: tableSection, title: tableTitle, badge: element('span')});

    if (Array.isArray(data.comparisons) && data.comparisons.length) {
      const pkSection = element('section', '', 'growth-panel vaccine-pk-section');
      const pkTitle = element('h2', '免费 vs 自费“二选一替代升级”对比');
      pkTitle.id = 'vaccine-pk';
      pkTitle.tabIndex = -1;
      const pkGrid = element('div', '', 'vaccine-pk-grid');
      for (const item of data.comparisons) {
        const box = element('article', '', 'vaccine-pk-card');
        box.append(element('h3', item.title));
        const pFree = element('p', '', 'vaccine-pk-row');
        pFree.append(element('strong', '🟢 免费方案：'), document.createTextNode(item.freePlan));
        const pPaid = element('p', '', 'vaccine-pk-row');
        pPaid.append(element('strong', '🔵 自费升级：'), document.createTextNode(item.paidPlan));
        const pVerdict = element('p', '📌 ' + item.verdict, 'vaccine-focus-tip');
        box.append(pFree, pPaid, pVerdict);
        pkGrid.append(box);
      }
      pkSection.append(pkTitle, pkGrid);

      if (Array.isArray(data.rules) && data.rules.length) {
        const rulesTitle = element('h3', '三条疾控省心接种原则', 'vaccine-rules-heading');
        const rulesList = element('ul', '', 'vaccine-rules-list');
        for (const rule of data.rules) rulesList.append(element('li', rule));
        pkSection.append(rulesTitle, rulesList, sourceLinks(['chinacdc', 'who']));
      }

      overview.append(pkSection);
      cards.set('pk', {card: pkSection, title: pkTitle, badge: element('span')});
    }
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
      if (id === 'table' || id === 'pk') continue;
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
    if (months === null) preview.textContent = '按年龄查北京常规接种与免费/自费全景对比。设置出生日期后可看近期参考。';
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
