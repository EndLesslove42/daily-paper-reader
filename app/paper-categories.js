// Earlier reports have no category. Group versions by arXiv ID and keep their original links.
window.DPRCategories = (() => {
  const archive = {
    '关注课题组': [
      'codex-c5b3fb642c2d', 'codex-8f4e86f898c5', 'codex-034ca08a34f5', 'codex-48ea7f9e0e89', 'codex-bc2fb9e883f0', 'codex-e677f7fc3c5a',
      'codex-63cc3ed0ca37', 'codex-71156a858352', 'codex-69858de51eba', 'codex-6fc382237ad9', 'codex-40a6b68993da', 'codex-c1047019d0e6',
      'codex-dca8213271e4', 'codex-6ac814f76f63', 'codex-fc7ccb9bc9df', 'codex-48d1c3c6b633', 'codex-834b548e3d34', 'codex-38c26a37b91d',
      'codex-0c895b004731', 'codex-6a6e683dceb0', 'codex-c90e67b98379', 'codex-00056bfa40de', 'codex-f0e35d862aa6', 'codex-0bb100fd5fbd',
      'codex-8da32a9de666', 'codex-5295795eba50', 'codex-577f4f69d66a', 'codex-bbd56e6c9ff7', 'codex-e31e75c2bc72', 'codex-907bd8f768d9',
      'codex-0733198ce2f7', 'codex-c0e78c850746', 'codex-1287744db43a', 'codex-788d6b5aa5e1', 'codex-7bfac0c59eff', 'codex-edf9a8126da8',
      'codex-a6000c3ce840', 'codex-ce8cc2a18d67', 'codex-d3758020b2c7', '2607.11073', '2606.31248', '2606.10642',
      '2606.28264', '2606.23829', '2606.19642',
    ],
    '环境与大气模型': [
      'codex-c85b1b0b6fd7', 'codex-4867f986751a', 'codex-2d6c20093f4f', 'codex-99fcbce54a12', 'codex-9e8c9511d3a2', 'codex-a226688da9fd',
      'codex-c36db572866e', 'codex-a3191b426a08', 'codex-aa68e8818980', 'codex-d7e4326c54b2', 'codex-16da7d087814', 'codex-b6b983876af3',
      'codex-0c03f17f28c9', 'codex-73e024132520', 'codex-55d3aef9b00e', 'codex-5da6914ad1cb', 'codex-7d657dcd762e', 'codex-615c20cda9fc',
      'codex-e3c9f1c52c29', 'codex-56baa3d6261b', 'codex-4baa8dcc8dab', 'codex-d27b1ad0e3d4', 'codex-33edcf723deb', 'codex-9825ad632da7',
      'codex-fd499553a96d', 'codex-f60bc16ebc5e', 'codex-cf48cbf4a166', 'codex-c252edb94221', 'codex-6cfb322a784b', 'codex-47d29ee69e2c',
      'codex-7992f8305919', 'codex-246ddc0569e9', 'codex-fa10720433ca', 'codex-56a27e1b2b2c', 'codex-43bcb579c8f7', 'codex-16758c5bdb11',
      'codex-a9d3989f3b7b', 'codex-3f9fa5e8aef5', 'codex-6737aa52f425', '2608.00352', '2608.00879', '2607.25298',
      '2607.27160', '2607.26581', '2607.27152', '2607.28220', '2607.21080', '2607.25687',
      '2607.23880', '2607.21917', '2607.21460', '2607.20778', '2607.20230', '2607.18877',
      '2607.17037', '2607.14196', '2607.16080', '2607.14805', '2607.14632', '2607.11457',
      '2607.12876', '2607.14960', '2607.13360', '2607.05045', '2607.07951', '2607.07279',
      '2607.02829', '2607.06999', '2607.04516', '2607.02824', '2607.05100', '2607.05292',
      '2607.03571', '2606.29855', '2607.00944', '2606.26361', '2606.30821', '2606.29798',
      '2606.14570', '2606.25417', '2606.24593', '2606.26421', '2606.24978', '2606.24347',
      '2606.21294', '2606.19026', '2606.19825', '2606.19302', '2606.17413', '2606.17659',
      '2606.15257',
    ],
    '水文学': [
      'codex-a180aabe98c8', 'codex-89139c41054b', 'codex-e2d5385fe961', 'codex-78e58ca9d094', 'codex-fe4c3efcf037', 'codex-9d43cc8d5dfa',
      'codex-7f257261885b', 'codex-8f9ec22cbddd', 'codex-966012fe8c2f', 'codex-aaddc2e050a8', 'codex-c5c1001d5935', 'codex-7314190468b6',
      'codex-f92a37111453', 'codex-99843074638a', 'codex-8d0273237823', 'codex-5641a6c79feb', '2607.26492', '2607.23237',
      '2607.25148', '2607.09614',
    ],
    '生态学': [
      'codex-7930ac5e5bcd', 'codex-0a49a41859d3', 'codex-10e2e30d1284', 'codex-dae89d47a4ff', 'codex-4f4d7085f4f3', 'codex-503fd41df41d',
      'codex-7aecf092b2c6',
    ],
    '统计学': [
      'codex-54657d3999d8', 'codex-bdfdddc61875', 'codex-ce5f12f4dedd', 'codex-58d35e3a4137', 'codex-ed310272a6a1', 'codex-a6568b5b68a4',
      'codex-4e123a7bdfeb', 'codex-5f50e02b2a17', '2608.00287', '2607.25929', '2607.25026', '2607.28874',
      '2607.28903', '2607.27427', '2607.23396', '2607.23018', '2607.23165', '2607.27438',
      '2607.27432', '2607.23940', '2607.20703', '2607.14615', '2607.14680', '2607.14273',
      '2607.13387', '2607.12975', '2607.06776', '2607.08492', '2607.04641', '2607.01012',
      '2607.00877', '2606.28871', '2606.16086', '2606.10959', '2606.27267', '2606.26497',
      '2606.27001', '2606.22346', '2606.20920', '2606.21092', '2606.15217', '2606.20417',
      '2606.14313', '2606.17513', '2606.12164',
    ],
    '遥感与地理信息': [
      'codex-a548e5acf1f7', 'codex-67a0f9d77543', 'codex-0d50b9ae770c', 'codex-ae387c203a51', '2606.28546', '2606.27277',
    ],
    '海洋科学': [
      'codex-c79bffe8695e', '2607.19147', '2606.27168',
    ],
    '流体力学': [
      'codex-cccdaf2b7298', '2607.24569', '2607.26850', '2607.22455', '2607.20321', '2607.17376',
      '2607.17357', '2607.17297', '2607.13866', '2607.11672', '2607.04458', '2607.07925',
      '2607.07020', '2607.03301', '2607.03683', '2607.02088', '2606.10848', '2606.23251',
      '2606.25259', '2606.25820', '2606.24696', '2606.24265', '2606.18927', '2606.19562',
      '2606.14918', '2606.16765', '2606.19251',
    ],
    '数学与科学计算': [
      'codex-277a3d2f788b', '2608.01360', '2607.26341', '2607.24572', '2607.26674', '2607.25879',
      '2607.21932', '2607.21352', '2607.15171', '2607.14855', '2607.13382', '2607.11110',
      '2607.12570', '2607.10965', '2607.06841', '2607.06287', '2607.06091', '2607.06425',
      '2607.04362', '2607.04808', '2607.00391', '2607.00320', '2607.01534', '2607.01619',
      '2607.01020', '2606.17419', '2606.21828', '2606.21236', '2606.25952', '2606.24989',
      '2606.22514', '2606.17766', '2606.17497', '2606.19895', '2606.14079', '2606.15296',
    ],
    '工程与材料': [
      '2608.00212', '2608.00320', '2607.28926', '2607.25668', '2607.26345', '2607.19054',
      '2607.18544', '2607.20577', '2607.18557', '2607.15049', '2607.12954', '2607.13610',
      '2607.06237', '2607.09382', '2607.08025', '2607.04680', '2607.04450', '2607.01670',
      '2606.20983', '2606.17850', '2606.20053',
    ],
    '物理与化学': [
      '2607.25827', '2607.15857', '2607.08969', '2607.09582', '2607.06587', '2606.15622',
      '2606.15512',
    ],
    '生命与健康': [
      '2607.27137', '2607.27196', '2607.17024', '2607.07425', '2607.04416', '2606.23287',
      '2606.22364',
    ],
    '社会科学': [
      '2607.13171',
    ],
    '地球科学': [
      '2606.17180',
    ],
    '计算机与 AI': [
      'codex-83ffc47da5b1', 'codex-0f99312ff875', 'codex-85f4216aca2b', 'codex-4109e3adf21c', '2608.00852', '2607.28035',
      '2608.01217', '2607.29135', '2607.28762', '2607.29665', '2607.22811', '2607.22299',
      '2607.23404', '2607.26892', '2607.23753', '2607.24218', '2607.27062', '2607.23110',
      '2607.23466', '2607.23337', '2607.20592', '2607.24305', '2607.18020', '2607.22215',
      '2607.18416', '2607.18043', '2607.10546', '2607.14871', '2607.10669', '2607.14394',
      '2607.14665', '2607.12095', '2607.09801', '2607.13566', '2607.12122', '2607.10410',
      '2607.11094', '2607.05271', '2607.07034', '2607.07718', '2607.06348', '2607.07682',
      '2607.03682', '2607.03692', '2607.06188', '2607.02715', '2607.05134', '2607.03861',
      '2607.02437', '2607.05167', '2607.00750', '2607.02203', '2607.01128', '2607.00257',
      '2607.00669', '2607.00196', '2607.00460', '2606.29436', '2606.26652', '2606.11963',
      '2606.11518', '2606.11650', '2606.15053', '2606.16076', '2606.16900', '2606.17460',
      '2606.11162', '2606.13443', '2606.29440', '2606.28519', '2606.28122', '2606.28065',
      '2606.22496', '2606.22200', '2606.26592', '2606.23123', '2606.23957', '2606.25201',
      '2606.24300', '2606.21728', '2606.22150', '2606.24851', '2606.21945', '2606.22946',
      '2606.21189', '2606.16602', '2606.16575', '2606.18561', '2606.14913', '2606.19754',
      '2606.19853', '2606.18221', '2606.18305', '2606.12735', '2606.14597', '2606.14934',
      '2606.15959', '2606.19138', '1706.03762',
    ],
  };
  const byId = new Map();
  for (const [field, ids] of Object.entries(archive)) {
    for (const id of ids) byId.set(id, field);
  }

  const groups = '关注课题组';
  // Public paper bylines, normalized across spelling variants and arXiv revisions.
  const archiveResearchers = {
    '2606.10642': ['Veronika Eyring', 'Pierre Gentine'],
    '2606.19642': ["Pedram Hassanzadeh"],
    '2606.23829': ["Veronika Eyring"],
    '2606.28264': ["Hristo Chipilski"],
    '2606.31248': ["Michael S. Pritchard"],
    '2607.11073': ["Nicole Riemer"],
    'codex-d3758020b2c7': ["Paul A. O’Gorman"],
    'codex-ce8cc2a18d67': ["Tapio Schneider"],
    'codex-a6000c3ce840': ["Sam J. Silva","Pierre Gentine"],
    'codex-edf9a8126da8': ["Michael S. Pritchard","Tom Beucler","Pierre Gentine"],
    'codex-7bfac0c59eff': ["Randall V. Martin"],
    'codex-788d6b5aa5e1': ["Tapio Schneider"],
    'codex-1287744db43a': ["Paul A. O’Gorman"],
    'codex-c0e78c850746': ["Sam J. Silva"],
    'codex-0733198ce2f7': ["Sam J. Silva"],
    'codex-bbd56e6c9ff7': ["Sam J. Silva"],
    'codex-e31e75c2bc72': ["Tapio Schneider"],
    'codex-907bd8f768d9': ["Nicole Riemer"],
    'codex-8da32a9de666': ["Michael S. Pritchard","Tom Beucler","Pierre Gentine"],
    'codex-5295795eba50': ["Laure Zanna"],
    'codex-577f4f69d66a': ["Meilin Yu"],
    'codex-00056bfa40de': ["Tapio Schneider"],
    'codex-f0e35d862aa6': ["Nicole Riemer"],
    'codex-0bb100fd5fbd': ["Michael S. Pritchard","Paul A. O’Gorman","Tom Beucler","Pierre Gentine"],
    'codex-0c895b004731': ["Michael S. Pritchard"],
    'codex-6a6e683dceb0': ["Randall V. Martin"],
    'codex-c90e67b98379': ["Hristo Chipilski"],
    'codex-48d1c3c6b633': ["Sam J. Silva"],
    'codex-834b548e3d34': ["Nicole Riemer"],
    'codex-38c26a37b91d': ["Pierre Gentine"],
    'codex-dca8213271e4': ["Sam J. Silva"],
    'codex-6ac814f76f63': ["Tapio Schneider"],
    'codex-fc7ccb9bc9df': ["Paul A. O’Gorman"],
    'codex-6fc382237ad9': ["Sam J. Silva"],
    'codex-40a6b68993da': ["Duncan Watson-Parris"],
    'codex-c1047019d0e6': ["Pedram Hassanzadeh"],
    'codex-63cc3ed0ca37': ["Duncan Watson-Parris"],
    'codex-71156a858352': ["Tom Beucler","Veronika Eyring"],
    'codex-69858de51eba': ["Nicole Riemer"],
    'codex-48ea7f9e0e89': ["Randall V. Martin"],
    'codex-bc2fb9e883f0': ["Nicole Riemer"],
    'codex-e677f7fc3c5a': ["Meilin Yu"],
    'codex-c5b3fb642c2d': ["Tapio Schneider","Tom Beucler"],
    'codex-8f4e86f898c5': ["Randall V. Martin"],
    'codex-034ca08a34f5': ["Sam J. Silva"],
    'codex-774f6fc4819f': ["Duncan Watson-Parris"],
    'codex-339e806b5151': ["Randall V. Martin"],
    'codex-451a86545d97': ["Paris Perdikaris"],
    'codex-b97ee7505878': ["Nils Thuerey"],
    'codex-cf791807e0cc': ["Tapio Schneider"],
    'codex-4487313ca7cb': ["Sam J. Silva"],
    'codex-2703529fb856': ["Pedram Hassanzadeh","Laure Zanna"],
    'codex-785951b146ba': ["Duncan Watson-Parris"],
  };
  const researchers = new WeakMap();
  let researcher = '';
  const environment = '环境与大气模型';
  const other = '其他学科';
  let selected = '';
  let discipline = '';
  let restore = () => {};

  function classify(link, payload) {
    const slug = link.hash.split('/').pop();
    const key = slug.match(/^(codex-[a-f0-9]{12}|\d{4}\.\d+)/)?.[1];
    const field = payload.category || byId.get(key);
    if (!field) return;
    const category = field === groups || field === environment ? field : other;
    link.dataset.category = category;
    if (category === groups) {
      const names = payload.group_authors || archiveResearchers[key] || [];
      researchers.set(link, names);
      if (names.length) {
        const label = document.createElement('div');
        label.className = 'dpr-group-byline';
        label.textContent = names.join(' · ');
        link.prepend(label);
      }
    }
    if (category === other) {
      link.dataset.discipline = field;
      const badge = document.createElement('span');
      badge.className = 'dpr-discipline';
      badge.textContent = field;
      link.querySelector('.dpr-sidebar-meta-line').prepend(badge);
    }
  }

  const statusKey = 'dpr_paper_status_v1';
  const labels = { unread: '未读', read: '已阅未下载', downloaded: '已下载' };
  let statusFilter = '';
  function loadStatuses() {
    try {
      return JSON.parse(localStorage.getItem(statusKey)) || {};
    } catch { return {}; }
  }
  function mount(paperId, onChange, priorReads, autoRead) {
    const nav = document.querySelector('.sidebar-nav');
    if (!nav) return;
    const links = Array.from(nav.querySelectorAll('a.dpr-sidebar-item-link[data-category]'));
    const firstDay = links[0]?.closest('ul.sidebar-day-content');
    if (!firstDay) return;
    const archiveRow = firstDay.parentElement.parentElement.closest('li');
    if (!archiveRow) return;

    const current = links.find(link => link.hash === '#/' + paperId);
    const overrides = loadStatuses();
    const ids = new Map(links.map(link => [link, link.hash.slice(2)]));
    const states = new Map();
    const badges = new Map();
    const editors = new Map();
    const statusMenu = document.createElement('select');
    statusMenu.setAttribute('aria-label', '按阅读状态筛选');
    function updateState(link, value) {
      states.set(link, value);
      const badge = badges.get(link);
      badge.textContent = labels[value];
      badge.dataset.status = value;
      const editor = editors.get(link);
      if (editor) editor.value = value;
    }
    for (const link of links) {
      const id = ids.get(link);
      const badge = link.querySelector('.dpr-read-badge') || document.createElement('span');
      badge.className = 'dpr-read-badge';
      link.querySelector('.dpr-sidebar-meta-line').prepend(badge);
      badges.set(link, badge);
      const fallback = priorReads[id] || (link === current && autoRead) ? 'read' : 'unread';
      updateState(link, Object.hasOwn(labels, overrides[id]) ? overrides[id] : fallback);
    }
    function addEditor(anchor, link) {
      if (!link) return;
      const editor = document.createElement('select');
      editor.className = 'dpr-read-editor';
      editor.title = '手动设置阅读状态，保存在此浏览器';
      editor.setAttribute('aria-label', '设置论文阅读状态');
      for (const [key, label] of Object.entries(labels)) editor.add(new Option(label, key));
      editor.value = states.get(link);
      editors.set(link, editor);
      editor.onchange = () => {
        const next = editor.value;
        try {
          const latest = loadStatuses();
          latest[ids.get(link)] = next;
          localStorage.setItem(statusKey, JSON.stringify(latest));
        } catch {
          editor.value = states.get(link);
          window.alert('浏览器无法保存阅读状态，请检查本地存储设置。');
          return;
        }
        updateState(link, next);
        show();
      };
      anchor.before(editor);
    }
    const title = document.querySelector('.markdown-section .dpr-title-bar');
    if (current?.dataset.discipline && title) {
      const tag = current.querySelector('.dpr-discipline').cloneNode(true);
      tag.classList.add('dpr-paper-discipline');
      title.after(tag);
    }

    const panel = document.createElement('li');
    panel.className = 'dpr-categories';
    const buttons = document.createElement('div');
    buttons.setAttribute('role', 'group');
    buttons.setAttribute('aria-label', '分类浏览');
    const select = document.createElement('select');
    select.setAttribute('aria-label', '筛选学科');
    select.add(new Option('全部学科', ''));
    const counts = new Map();
    const totals = new Map();
    const people = document.createElement('select');
    people.setAttribute('aria-label', '按老师筛选论文');
    people.add(new Option('全部老师', ''));
    const fields = new Map();
    for (const link of links) {
      for (const name of researchers.get(link) || []) {
        totals.set(name, (totals.get(name) || 0) + 1);
      }
      const { category, discipline: field } = link.dataset;
      counts.set(category, (counts.get(category) || 0) + 1);
      if (field) fields.set(field, (fields.get(field) || 0) + 1);
    }
    for (const [field, count] of [...fields].sort((a, b) => b[1] - a[1])) {
      select.add(new Option(field + ' · ' + count, field));
    }
    if (!counts.has(selected)) selected = '';
    if (!fields.has(discipline)) discipline = '';
    select.value = discipline;
    for (const name of [...totals.keys()].sort((a, b) => a.localeCompare(b, 'en'))) {
      people.add(new Option(name + ' · ' + totals.get(name) + ' 篇', name));
    }
    if (!totals.has(researcher)) researcher = '';
    people.value = researcher;
    const list = document.createElement('ul');
    list.className = 'dpr-category-papers';
    const controls = document.createElement('div');
    controls.className = 'dpr-category-controls';
    // Docsify closes the mobile drawer on bubbling clicks. Filters stay in the drawer.
    controls.addEventListener('click', event => event.stopPropagation());
    controls.append(buttons, select, people, statusMenu);
    statusMenu.onchange = () => {
      statusFilter = statusMenu.value;
      show();
    };
    panel.append(controls, list);
    archiveRow.before(panel);

    // Move real entries so ratings, read state and keyboard navigation use one set of links.
    const positions = new Map();
    function restoreEntries() {
      for (const [item, placeholder] of positions) placeholder.replaceWith(item);
      positions.clear();
      archiveRow.classList.remove('dpr-archive-hidden');
    }
    restore = () => {
      restoreEntries();
      panel.remove();
    };
    function show(scrollToStart = true) {
      restoreEntries();
      for (const button of buttons.children) {
        button.setAttribute('aria-pressed', String(button.value === selected));
      }
      select.hidden = selected !== other;
      people.hidden = selected !== groups;
      const matches = links.filter(link =>
        (!selected || link.dataset.category === selected) &&
        (selected !== groups || !researcher || researchers.get(link)?.includes(researcher)) &&
        (selected !== other || !discipline || link.dataset.discipline === discipline));
      statusMenu.replaceChildren(new Option('全部状态 · ' + matches.length, ''));
      for (const [key, label] of Object.entries(labels)) {
        statusMenu.add(new Option(label + ' · ' + matches.filter(link => states.get(link) === key).length, key));
      }
      statusMenu.value = statusFilter;
      list.hidden = !selected && !statusFilter;
      list.replaceChildren();
      if (!list.hidden) {
        archiveRow.classList.add('dpr-archive-hidden');
        for (const link of matches) {
          if (statusFilter && states.get(link) !== statusFilter) continue;
          const item = link.closest('li');
          const placeholder = document.createComment('paper');
          positions.set(item, placeholder);
          item.replaceWith(placeholder);
          list.append(item);
        }
        if (!positions.size) {
          const empty = document.createElement('li');
          empty.textContent = '没有匹配的论文，可切换到全部状态';
          list.append(empty);
        }
      } else {
        for (const day of archiveRow.querySelectorAll('li:not(.sidebar-day-collapsed) > ul.sidebar-day-content')) {
          day.style.maxHeight = day.scrollHeight + 'px';
        }
      }
      onChange(scrollToStart);
    }
    for (const category of ['', groups, environment, other]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.value = category;
      button.textContent = category || '全部日期';
      const number = document.createElement('span');
      number.textContent = String(category ? counts.get(category) || 0 : links.length);
      button.append(number);
      button.disabled = !!category && !counts.has(category);
      button.onclick = () => {
        if (selected !== category) {
          selected = category;
          researcher = people.value = '';
          discipline = '';
          select.value = '';
          show();
        }
      };
      buttons.append(button);
    }
    select.onchange = () => {
      discipline = select.value;
      show();
    };
    function filterBy(name) {
      selected = groups;
      researcher = people.value = name;
      show();
    }
    people.onchange = () => filterBy(people.value);
    // Keep filters outside the paper anchor so keyboard navigation remains accessible.
    function addByline(anchor, names) {
      if (!names?.length) return;
      const row = document.createElement('div');
      row.className = 'dpr-group-row';
      row.append('关注课题组');
      for (const name of names) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.textContent = name + ' · ' + totals.get(name) + ' 篇';
        chip.title = '在左栏查看 ' + name + ' 的相关论文';
        chip.onclick = event => {
          event.stopPropagation();
          filterBy(name);
          const sidebar = nav.closest('.sidebar');
          if (sidebar && sidebar.getBoundingClientRect().left < -1) {
            document.querySelector('.sidebar-toggle')?.click();
          }
          controls.scrollIntoView({block: 'nearest'});
        };
        row.append(chip);
      }
      anchor.before(row);
    }
    document.querySelectorAll('.markdown-section .dpr-group-row, .markdown-section .dpr-read-editor').forEach(row => row.remove());
    if (title && current) addByline(title, researchers.get(current));
    if (title && current) addEditor(title, current);
    if (!current) {
      const byHash = new Map(links.map(link => [link.hash, link]));
      for (const a of document.querySelectorAll('.markdown-section li > a[href^="#/"]')) {
        const link = byHash.get(a.hash);
        addByline(a, researchers.get(link));
        addEditor(a, link);
      }
    }
    show(false);
  }
  return { classify, mount, reset: () => restore() };
})();
