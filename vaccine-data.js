(() => {
  'use strict';

  const sources = {
    national: {
      label: '国家免疫规划 2026 年版',
      url: 'https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2073005020766703616.html'
    },
    beijing: {
      label: '北京市免疫规划 2025 年版',
      url: 'https://jkj.beijing.gov.cn/zwgk/tzgg/202609/P020260901521850910358.pdf'
    },
    hepatitis: {
      label: '北京市防治病毒性肝炎行动计划',
      url: 'https://www.beijing.gov.cn/zhengce/zhengcefagui/202607/t20260727_4792085.html'
    },
    hpv: {
      label: '北京市疾控中心：免费 HPV 接种',
      url: 'https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202607/t20260714_4762293.html'
    },
    chinacdc: {
      label: '国家卫健委／中疾控：非免疫规划指导原则',
      url: 'https://www.chinacdc.cn/'
    },
    fluGuide: {
      label: '中疾控：流感疫苗预防接种技术指南',
      url: 'https://ivdc.chinacdc.cn/cnic/fascc/202609/t20260903_1839790.htm'
    },
    who: {
      label: 'WHO：全球疫苗立场文件总库',
      url: 'https://www.who.int/teams/immunization-vaccines-and-biologicals/policies/position-papers'
    }
  };

  // The numbers are age milestones for browsing. Interval and school-grade
  // requirements come from the clinic and must never be derived from these rows.
  const groups = [
    {
      title: '出生至 11 月龄（逐月对号入座）',
      items: [
        {
          id: 'birth', months: 0, label: '出生时',
          vaccines: ['乙肝疫苗第 1 剂', '卡介苗'],
          optional: ['无自费疫苗；产院核对首针记录与维生素 K，出院后准备社区建档'],
          focus: '出生 24 小时内打乙肝首针 + 左臂卡介苗；乙肝阳性妈妈务必提前告知产院阻断。',
          note: '常规乙肝首剂在出生后 24 小时内接种，卡介苗由产院评估。妈妈乙肝表面抗原阳性或结果不详时，请立即告知产院。北京市对阳性产妇所生婴儿要求在 6 小时内尽早接种乙肝疫苗并注射乙肝免疫球蛋白，具体由医护安排。',
          refs: ['national', 'hepatitis']
        },
        {
          id: '1m', months: 1, label: '1 月龄',
          vaccines: ['乙肝疫苗第 2 剂'],
          optional: ['本月无自费疫苗，关键动作是现场预约 2 月龄的五联、13 价肺炎与口服五价轮状苗源'],
          focus: '满月打乙肝第 2 剂时，顺便把 2 月龄自费疫苗苗源锁定，避免热门门诊缺苗。',
          refs: ['national']
        },
        {
          id: '2m', months: 2, label: '2 月龄',
          vaccines: ['脊灰疫苗第 1 剂（灭活 IPV）', '百白破疫苗第 1 剂'],
          optional: [
            '13 价肺炎结合疫苗第 1 剂（最早 6 周龄起）',
            '口服轮状病毒疫苗第 1 剂（进口五价建议 6–12 周龄，红线 ≤15 周龄）',
            '五联疫苗第 1 剂（可替代免费百白破 + 脊灰 + 自费 Hib）或单苗 Hib'
          ],
          focus: '首波接种高峰：国家新规百白破已提前至 2 月龄；五联/肺炎/轮状可同天不同部位接种。',
          refs: ['national', 'chinacdc', 'who']
        },
        {
          id: '3m', months: 3, label: '3 月龄',
          vaccines: ['脊灰疫苗第 2 剂（灭活 IPV）'],
          optional: [
            '五联疫苗第 2 剂（按 2/3/4 月龄程序；若已选五联则替代免费脊灰第 2 剂）',
            '口服五价轮状病毒疫苗第 2 剂（与首剂间隔 4–10 周）',
            '部分 3 月龄起获批的流脑结合疫苗（按所选产品说明书核对）'
          ],
          focus: '衔接第 2 剂基础免疫，留意口服轮状剂次间隔。',
          refs: ['national', 'chinacdc']
        },
        {
          id: '4m', months: 4, label: '4 月龄',
          vaccines: ['脊灰疫苗第 3 剂（口服减毒活 bOPV）', '百白破疫苗第 2 剂'],
          optional: [
            '五联疫苗第 3 剂（替代免费脊灰第 3 剂 + 百白破 + Hib）',
            '13 价肺炎结合疫苗第 2 剂',
            '口服五价轮状病毒疫苗第 3 剂（全部 3 剂必须在 ≤32 周龄前服完）'
          ],
          focus: '基础免疫冲刺月；进口五价轮状务必在 32 周龄封口前完成第 3 剂。',
          refs: ['national', 'chinacdc', 'who']
        },
        {
          id: '5m', months: 5, label: '5 月龄',
          vaccines: [],
          optional: ['缓冲补漏窗：若此前因黄疸、发热或湿疹推迟了五联、肺炎或轮状，本月可顺接补齐'],
          focus: '本月无固定国家免费接种，专门留作前半岁查漏补缺。',
          note: '生病推迟接种遵循“缺几针补几针”，之前已打剂次全部有效，无需从第一针重来。',
          refs: ['chinacdc']
        },
        {
          id: '6m', months: 6, label: '6 月龄',
          vaccines: ['乙肝疫苗第 3 剂', '百白破疫苗第 3 剂', 'A 群流脑多糖疫苗第 1 剂'],
          optional: [
            '13 价肺炎结合疫苗第 3 剂',
            '流感疫苗第 1 剂（满 6 月龄起可打，首次打灭活需 2 剂、间隔 ≥4 周）',
            'EV71 手足口病灭活疫苗第 1 剂（共 2 剂，鼓励 12 月龄前完成）',
            '可用自费 AC 流脑结合或四价流脑结合替代免费 A 群流脑多糖'
          ],
          focus: '半岁大节点：完成乙肝/百白破基础三针，同时解锁流感与 EV71 手足口疫苗。',
          refs: ['national', 'chinacdc', 'fluGuide']
        },
        {
          id: '7m', months: 7, label: '7 月龄',
          vaccines: [],
          optional: [
            '流感疫苗第 2 剂（与 6 月龄首剂间隔 ≥4 周）',
            'EV71 手足口病灭活疫苗第 2 剂（与首剂间隔 1 个月）'
          ],
          focus: '本月无固定免费苗，正好从容打完自费流感与手足口第 2 剂，错开 8 月龄麻腮风。',
          refs: ['chinacdc', 'fluGuide']
        },
        {
          id: '8m', months: 8, label: '8 月龄',
          vaccines: ['麻腮风疫苗第 1 剂'],
          optional: ['若前期未打完 EV71 或流感第 2 剂，可与麻腮风同天不同部位或按门诊安排接种'],
          focus: '麻腮风首针（注射类减毒活疫苗）；注意乙脑首剂的国家版 vs 北京版地区差异。',
          note: '乙脑首剂的参考年龄有差别：国家 2026 年版列 8 月龄，北京市 2025 年版列 1 周岁。接近 8 月龄时，请先向北京接种门诊核实首剂时间和疫苗类型。',
          refs: ['national', 'beijing']
        },
        {
          id: '9m', months: 9, label: '9 月龄',
          vaccines: ['A 群流脑多糖疫苗第 2 剂'],
          optional: ['若已选流脑结合疫苗（AC 或四价），按所选疫苗说明书剂次间隔衔接；10–11 月龄收尾 1 岁前 EV71'],
          focus: '完成流脑基础免疫，周岁前查漏补缺。',
          refs: ['national', 'chinacdc']
        }
      ]
    },
    {
      title: '1 至 6 周岁（加强与入园节点）',
      items: [
        {
          id: '1y', months: 12, label: '1 周岁',
          vaccines: ['乙脑减毒活疫苗首剂（北京 2025 年版所列）'],
          optional: [
            '水痘减毒活疫苗第 1 剂（推荐 12–18 月龄；与乙脑减毒若未同天打须间隔 ≥28 天）',
            '13 价肺炎结合疫苗第 4 剂（加强针，12–15 月龄完成）'
          ],
          focus: '周岁大站：北京乙脑首剂 + 自费水痘首针 + 13 价肺炎第 4 剂加强。',
          note: '国家 2026 年版的首剂节点为 8 月龄。若已接种过乙脑疫苗，带接种证请门诊核对剂次和后续安排。',
          refs: ['national', 'beijing', 'chinacdc']
        },
        {
          id: '18m', months: 18, label: '18 月龄',
          vaccines: ['百白破疫苗第 4 剂', '麻腮风疫苗第 2 剂', '甲肝灭活疫苗第 1 剂（北京）'],
          optional: ['五联疫苗第 4 剂（前期打五联的宝宝本月用五联第 4 剂替代百白破第 4 剂完成收官）'],
          focus: '一岁半加强高峰：麻腮风第 2 剂 + 甲肝首剂 + 百白破/五联加强。',
          note: '甲肝疫苗的剂次随产品类型不同。北京程序表列的是灭活疫苗，已接种过其他甲肝疫苗时请带记录核对。',
          refs: ['beijing', 'chinacdc']
        },
        {
          id: '2y', months: 24, label: '2 周岁',
          vaccines: ['乙脑减毒活疫苗第 2 剂', '甲肝灭活疫苗第 2 剂（北京）'],
          optional: ['每年秋季流感季前接种 1 剂当季流感疫苗'],
          focus: '完成乙脑与北京甲肝灭活第 2 剂闭环。',
          note: '乙脑后续剂次取决于已使用的疫苗类型和间隔，按接种门诊确认的安排。',
          refs: ['national', 'beijing']
        },
        {
          id: '3y', months: 36, label: '3 周岁',
          vaccines: ['A 群 C 群流脑多糖疫苗第 1 剂'],
          optional: ['水痘疫苗第 2 剂（入园前推荐补齐第 2 剂）；每年秋季流感疫苗'],
          focus: '入幼儿园前查验关键节点：流脑 AC 加强 + 建议补齐水痘第 2 剂。',
          refs: ['national', 'beijing', 'chinacdc']
        },
        {
          id: '4y', months: 48, label: '4 周岁',
          vaccines: ['脊灰疫苗第 4 剂（口服减毒活 bOPV）'],
          optional: ['若前期已按程序打满 4 剂含 IPV 的五联疫苗，请带接种证由门诊核对是否已满剂次'],
          focus: '核对脊灰第 4 剂加强。',
          refs: ['national', 'chinacdc']
        },
        {
          id: '6y', months: 72, label: '6 周岁',
          vaccines: ['百白破疫苗第 5 剂', '麻腮风疫苗第 3 剂（北京）'],
          optional: ['重要提醒：即使 0–18 月龄打的是自费五联疫苗，6 周岁仍须按国家程序接种百白破第 5 剂！'],
          focus: '入小学查验节点：升级版百白破第 5 剂 + 北京麻腮风第 3 剂。',
          note: 'A 群 C 群流脑多糖疫苗后续一剂，国家 2026 年版列 6 周岁，北京市 2025 年版列小学四年级。到 6 周岁前可带接种证向北京门诊核对，已有记录的剂次由门诊判断是否需要接种。',
          refs: ['national', 'beijing']
        }
      ]
    },
    {
      title: '学龄与青少年',
      items: [
        {
          id: 'grade4', label: '小学四年级',
          vaccines: ['A 群 C 群流脑多糖疫苗后续一剂（北京 2025 年版所列）'],
          note: '按学校和接种门诊通知核对。国家 2026 年版列在 6 周岁，已接种过的带记录给门诊确认。',
          refs: ['national', 'beijing']
        },
        {
          id: 'junior1', label: '初中一年级',
          vaccines: ['乙肝疫苗加强一剂（北京）'],
          note: '按学校与接种门诊安排核对。',
          refs: ['beijing', 'hepatitis']
        },
        {
          id: '13y', label: '13 周岁 · 符合条件的女孩',
          vaccines: ['国产双价 HPV 疫苗，共 2 剂'],
          optional: ['9–14 周岁女孩也可自愿自费选择九价 HPV（同样 2 剂）'],
          note: '政策对象为 2011 年 11 月 10 日以后出生、年满 13 周岁的女孩。第 2 剂与第 1 剂间隔 6 个月。已完成 HPV 全程或曾接种部分剂次的，凭记录向门诊核对。',
          refs: ['national', 'hpv']
        },
        {
          id: 'junior3', label: '初中三年级',
          vaccines: ['白破疫苗（成人及青少年用 dT，北京）'],
          note: '这是北京的学龄安排，按学校与接种门诊通知核对。',
          refs: ['beijing']
        }
      ]
    }
  ];

  // Full panoramic comparison table: all National/Beijing free vaccines + common self-paid vaccines
  const catalog = [
    {
      id: 'cat-hepb', name: '乙肝疫苗（HepB）', fee: 'free', feeLabel: '一类免费', replaceable: false,
      tech: '基因工程重组灭活', schedule: '出生 24h、1M、6M（3 剂；北京初一加强）',
      prevents: '乙型病毒性肝炎、母婴垂直传播及慢性肝硬化/肝癌',
      history: '重组乙肝疫苗 1986 年获批，临床验证 40 年',
      tip: '阳性产妇新生儿须在产院尽早完成乙肝疫苗 + 免疫球蛋白联合阻断。',
      refs: ['national', 'hepatitis']
    },
    {
      id: 'cat-bcg', name: '卡介苗（BCG）', fee: 'free', feeLabel: '一类免费', replaceable: false,
      tech: '注射减毒活疫苗', schedule: '出生时（1 剂，产院）',
      prevents: '婴幼儿结核性脑膜炎、粟粒性肺结核等重症结核',
      history: '1921 年首次用于人类，全球临床验证超 100 年',
      tip: '接种处 2 周–3 个月局部化脓结痂属正常反应，切勿挤压挑破。',
      refs: ['national', 'who']
    },
    {
      id: 'cat-polio', name: '脊灰疫苗（IPV + bOPV）', fee: 'free', feeLabel: '一类免费', replaceable: true,
      tech: '前 2 剂灭活注射 + 后 2 剂口服减毒', schedule: '2、3、4 月龄 + 4 周岁（4 剂）',
      prevents: '脊髓灰质炎（小儿麻痹症，可致终身肢体瘫痪）',
      history: 'IPV 自 1955 年、OPV 自 1960 年代起应用，验证 60–70 年',
      tip: '可用自费五联疫苗合法替代（全程灭活 IPV，少挨针）。',
      refs: ['national', 'who']
    },
    {
      id: 'cat-dtap', name: '无细胞百白破疫苗（DTaP）', fee: 'free', feeLabel: '一类免费', replaceable: true,
      tech: '无细胞组分灭活', schedule: '2、4、6、18 月龄 + 6 周岁（5 剂）',
      prevents: '百日咳（小月龄重症与窒息）、白喉、破伤风',
      history: '全细胞 1940s 起约 80 年；无细胞 DTaP 自 1981 年起验证超 40 年',
      tip: '国家新规首针已由 3 月龄提前至 2 月龄；前 4 剂可用五联/四联替代，6 岁第 5 剂仍须接种。',
      refs: ['national']
    },
    {
      id: 'cat-mpsva', name: 'A 群流脑多糖疫苗', fee: 'free', feeLabel: '一类免费', replaceable: true,
      tech: '多糖灭活疫苗', schedule: '6 月龄、9 月龄（2 剂，间隔 ≥3 月）',
      prevents: 'A 群脑膜炎球菌引起的流行性脑脊髓膜炎（流脑）',
      history: '1970–80 年代起广泛应用，临床验证超 40 年',
      tip: '预算允许可用自费 AC 结合或四价流脑结合替代，免疫记忆更久。',
      refs: ['national', 'chinacdc']
    },
    {
      id: 'cat-mmr', name: '麻腮风疫苗（MMR）', fee: 'free', feeLabel: '一类免费', replaceable: false,
      tech: '注射减毒活疫苗', schedule: '8 月龄、18 月龄（北京 6 周岁第 3 剂）',
      prevents: '麻疹、流行性腮腺炎、风疹三种高传染性病毒病',
      history: '三联 MMR 自 1971 年获批应用，临床验证超 50 年',
      tip: '属注射减毒活疫苗；与乙脑减毒、水痘未同天接种须间隔 ≥28 天。',
      refs: ['national', 'beijing']
    },
    {
      id: 'cat-je', name: '乙脑减毒活疫苗（SA14-14-2）', fee: 'free', feeLabel: '一类免费', replaceable: false,
      tech: '注射减毒活疫苗', schedule: '首剂（国家 8M / 北京 1Y）+ 2 周岁（2 剂）',
      prevents: '蚊媒传播流行性乙型脑炎（高重症率与神经后遗症）',
      history: '1989 年中国获批并通过 WHO 预认证，验证超 35 年',
      tip: '注意国家版（8M）与北京版（1Y）首剂节点不同，以当地门诊核定为准。',
      refs: ['national', 'beijing', 'who']
    },
    {
      id: 'cat-hepa', name: '甲肝疫苗（北京为灭活）', fee: 'free', feeLabel: '一类免费', replaceable: false,
      tech: '灭活（北京 2 剂）或减毒活（1 剂）', schedule: '北京：18 月龄、2 周岁（2 剂）',
      prevents: '甲型病毒性肝炎（消化道传播急性肝炎）',
      history: '1992–1995 年国内外获批应用，临床验证超 30 年',
      tip: '北京免疫规划免费提供 2 剂灭活甲肝；异地接种者带记录核对类型。',
      refs: ['national', 'beijing']
    },
    {
      id: 'cat-mpsvac', name: 'A 群 C 群流脑多糖疫苗', fee: 'free', feeLabel: '一类免费', replaceable: true,
      tech: '多糖灭活疫苗', schedule: '3 周岁 + 6 周岁（北京为小学四年级）',
      prevents: 'A 群与 C 群脑膜炎球菌流脑',
      history: '1970–80 年代起应用，临床验证超 40 年',
      tip: '也可用自费四价流脑疫苗（ACYW135）覆盖更多血清群。',
      refs: ['national', 'beijing']
    },
    {
      id: 'cat-hpv2', name: '双价 HPV 疫苗（适龄女孩）', fee: 'free', feeLabel: '一类免费', replaceable: true,
      tech: '基因工程重组灭活', schedule: '满 13 周岁女孩（2 剂，间隔 6 个月）',
      prevents: '高危型 HPV 16/18 型引起的宫颈癌',
      history: 'HPV 疫苗 2006 年全球获批（20 年），国产双价 2019 年获批并获 WHO 预认证',
      tip: '覆盖主要高危型；预算允许也可在 9–14 岁自费选九价 HPV（2 剂）。',
      refs: ['national', 'hpv', 'who']
    },
    {
      id: 'cat-pcv13', name: '13 价肺炎结合疫苗（PCV13）', fee: 'paid', feeLabel: '二类自费', replaceable: false,
      tech: '多糖蛋白结合灭活', schedule: '最早 6 周龄；2/4/6M 基础 + 12–15M 加强（4 剂）',
      prevents: '13 种高危肺炎球菌引起的重症肺炎、化脓性脑膜炎与败血症',
      history: '肺炎结合苗平台 2000 年起（超 25 年），13 价 2010 年获批（超 15 年）',
      tip: 'WHO 极高度优先推荐；超龄也有扩龄补种程序（6 岁生日前可补）。',
      refs: ['chinacdc', 'who']
    },
    {
      id: 'cat-rv', name: '口服轮状病毒疫苗（五价/三价/单价）', fee: 'paid', feeLabel: '二类自费', replaceable: true,
      tech: '口服减毒活疫苗', schedule: '五价：6–12 周首剂（≤15 周），≤32 周服完 3 剂',
      prevents: '婴幼儿秋冬季重度水样腹泻、严重脱水与电解质紊乱',
      history: '国产单价 2000 年、进口五价 2006 年获批，临床验证 20–25 年',
      tip: '不打针直接口服；五价/三价严卡首末剂周龄红线，超龄不补种，满月就得约！',
      refs: ['chinacdc', 'who']
    },
    {
      id: 'cat-penta', name: '五联疫苗（DTaP-IPV/Hib）', fee: 'paid', feeLabel: '二类自费', replaceable: true,
      tech: '联合灭活疫苗', schedule: '2、3、4、18 月龄（共 4 剂，12 针变 4 针）',
      prevents: '百日咳、白喉、破伤风、脊灰 + b 型流感嗜血杆菌（Hib）脑膜炎/会厌炎',
      history: '1997 年欧洲获批、2010 年国内获批，全球验证近 30 年（国内超 15 年）',
      tip: '少挨 8 针且全程灭活脊灰；仅管至 18 月龄，6 周岁仍须免费补打百白破第 5 剂。',
      refs: ['chinacdc']
    },
    {
      id: 'cat-menconj', name: '流脑结合疫苗（AC 结合 / 四价 ACYW135）', fee: 'paid', feeLabel: '二类自费', replaceable: true,
      tech: '多糖蛋白结合灭活', schedule: '3 月龄或 6 月龄起 2–4 剂（按具体说明书）',
      prevents: 'A/C（或 A/C/Y/W135 四群）脑膜炎球菌引起的重症流脑',
      history: '流脑结合技术 1999 年起全球临床应用，验证超 25 年',
      tip: '相比免费多糖苗，结合工艺在 2 岁以下免疫记忆更持久，四价覆盖更广。',
      refs: ['chinacdc', 'who']
    },
    {
      id: 'cat-flu', name: '流感疫苗（三价/四价）', fee: 'paid', feeLabel: '二类自费', replaceable: false,
      tech: '灭活注射（3 岁+ 可选鼻喷）', schedule: '满 6 月龄起每年秋季；首年灭活 2 剂（隔 ≥4 周），往后每年 1 剂',
      prevents: '甲/乙型流感及高热惊厥、重症肺炎、心肌炎与脑病',
      history: '灭活流感疫苗 1945 年获批应用，临床历史约 80 年',
      tip: '未满 6 月龄宝宝不能打，建议同住照护人接种建立家庭保护圈。',
      refs: ['fluGuide', 'who']
    },
    {
      id: 'cat-ev71', name: 'EV71 手足口病灭活疫苗', fee: 'paid', feeLabel: '二类自费', replaceable: false,
      tech: '灭活疫苗', schedule: '6 月龄–5 岁，共 2 剂（间隔 1 个月）；鼓励 12 月龄前完成',
      prevents: '肠道病毒 71 型引起的重症手足口病、脑干脑炎与肺水肿',
      history: '2015 年中国全球首创获批，数千万儿童真实世界验证超 10 年',
      tip: '只防重症元凶 EV71，即便得过普通手足口病，适龄仍建议接种。',
      refs: ['chinacdc']
    },
    {
      id: 'cat-var', name: '水痘减毒活疫苗（VarV）', fee: 'paid', feeLabel: '二类自费', replaceable: false,
      tech: '注射减毒活疫苗', schedule: '12–18 月龄第 1 剂 + 3–4 周岁第 2 剂（2 剂）',
      prevents: '水痘及潜伏复发的带状疱疹（托幼机构极易暴发）',
      history: '1974 年研发（Oka 株）、1980 年代广泛上市，验证超 35 年',
      tip: '北京常规自费（校园疫情应急接种免费），入园前建议完成 2 剂。',
      refs: ['beijing', 'chinacdc']
    },
    {
      id: 'cat-hib', name: 'Hib 结合疫苗（单苗）', fee: 'paid', feeLabel: '二类自费', replaceable: true,
      tech: '多糖蛋白结合灭活', schedule: '2 月龄起 4 剂（晚打按月龄减为 3/2/1 剂）',
      prevents: 'b 型流感嗜血杆菌引起的化脓性脑膜炎、急性会厌炎与肺炎',
      history: '1987 年获批上市，全球临床验证近 40 年',
      tip: '已选五联或四联疫苗的宝宝已含 Hib 成分，切勿重复单打。',
      refs: ['chinacdc', 'who']
    }
  ];

  const comparisons = [
    {
      title: '① 百白破 + 脊灰 + Hib 组合',
      freePlan: '免费百白破（4+1 针）+ 免费脊灰（4 针）+ 单补自费 Hib（4 针）＝ 18 月龄前共 12 针',
      paidPlan: '自费五联疫苗（2/3/4/18 月龄仅 4 针，全球验证近 30 年）或 四联（4 针）+ 免费脊灰（4 针）＝ 8 针',
      verdict: '预算充裕首选五联（少挨 8 针 + 全程灭活 IPV + 防 Hib）；注意五联只管到 18 月龄，6 周岁仍须免费补打百白破第 5 剂。'
    },
    {
      title: '② 流脑疫苗组合（多糖 vs 结合）',
      freePlan: '免费 A 群多糖（6/9M）+ 免费 AC 多糖（3 岁、6 岁/北京四年级）',
      paidPlan: '自费 AC 流脑结合 或 四价流脑结合 ACYW135（3M/6M 起，结合技术验证超 25 年）',
      verdict: '结合工艺在 2 岁以下免疫记忆更稳固，四价覆盖 A/C/Y/W135 四群；预算有限时免费多糖仍可兜底。'
    },
    {
      title: '③ 口服轮状病毒（五价 vs 三价 vs 单价）',
      freePlan: '无免费疫苗（均属二类自费口服滴剂）',
      paidPlan: '进口五价（≤15 周首剂 / ≤32 周完 3 剂） vs 国产三价（≤13 周首剂） vs 国产单价（2M–3Y 每年 1 剂）',
      verdict: '未满 12–15 周龄优先选五价或三价；若错过 15 周龄红线无法吃五价，再改用国产单价补位。'
    },
    {
      title: '④ 适龄女孩 HPV（免费双价 vs 自费九价）',
      freePlan: '满 13 周岁女孩免费国产双价 HPV（2 剂，防 16/18 两个最高危型）',
      paidPlan: '9–14 周岁女孩自费九价 HPV（同样仅需 2 剂，覆盖 9 种型别）',
      verdict: '免费双价性价比极高，已覆盖主要致癌型别；预算充足可在 9–14 岁窗口选九价扩展保护。'
    }
  ];

  const rules = [
    '原则 ① 同天不同部位接种：无禁忌证时，一类与二类、多种二类可同天不同部位接种（严禁混入同一注射器）；WHO 与中疾控明确不会超载免疫系统。',
    '原则 ② 28 天间隔规则：仅“两种及以上注射类减毒活疫苗（如麻腮风、乙脑减毒、水痘）”未同天打才须间隔 ≥28 天；灭活苗与口服轮状之间不限固定间隔。',
    '原则 ③ 推迟与撞期处理：生病推迟遵循“缺几针补几针”，已打针次全部有效无需重来；免费与自费撞期未同天打时，优先保国家免费疫苗。'
  ];

  window.BABY_VACCINES = {groups, sources, catalog, comparisons, rules};
})();
