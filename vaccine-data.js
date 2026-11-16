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
    }
  };

  // The numbers are age milestones for browsing. Interval and school-grade
  // requirements come from the clinic and must never be derived from these rows.
  const groups = [
    {
      title: '出生至 11 月龄',
      items: [
        {
          id: 'birth', months: 0, label: '出生时',
          vaccines: ['乙肝疫苗第 1 剂', '卡介苗'],
          note: '常规乙肝首剂在出生后 24 小时内接种，卡介苗由产院评估。妈妈乙肝表面抗原阳性或结果不详时，请立即告知产院。北京市对阳性产妇所生婴儿要求在 6 小时内尽早接种乙肝疫苗并注射乙肝免疫球蛋白，具体由医护安排。',
          refs: ['national', 'hepatitis']
        },
        {id: '1m', months: 1, label: '1 月龄', vaccines: ['乙肝疫苗第 2 剂']},
        {
          id: '2m', months: 2, label: '2 月龄',
          vaccines: ['脊灰疫苗第 1 剂（灭活 IPV）', '百白破疫苗第 1 剂']
        },
        {id: '3m', months: 3, label: '3 月龄', vaccines: ['脊灰疫苗第 2 剂（灭活 IPV）']},
        {
          id: '4m', months: 4, label: '4 月龄',
          vaccines: ['脊灰疫苗第 3 剂（口服减毒活 bOPV）', '百白破疫苗第 2 剂']
        },
        {
          id: '6m', months: 6, label: '6 月龄',
          vaccines: ['乙肝疫苗第 3 剂', '百白破疫苗第 3 剂', 'A 群流脑多糖疫苗第 1 剂']
        },
        {
          id: '8m', months: 8, label: '8 月龄', vaccines: ['麻腮风疫苗第 1 剂'],
          note: '乙脑首剂的参考年龄有差别：国家 2026 年版列 8 月龄，北京市 2025 年版列 1 周岁。接近 8 月龄时，请先向北京接种门诊核实首剂时间和疫苗类型。',
          refs: ['national', 'beijing']
        },
        {id: '9m', months: 9, label: '9 月龄', vaccines: ['A 群流脑多糖疫苗第 2 剂']}
      ]
    },
    {
      title: '1 至 6 周岁',
      items: [
        {
          id: '1y', months: 12, label: '1 周岁',
          vaccines: ['乙脑减毒活疫苗首剂（北京 2025 年版所列）'],
          note: '国家 2026 年版的首剂节点为 8 月龄。若已接种过乙脑疫苗，带接种证请门诊核对剂次和后续安排。',
          refs: ['national', 'beijing']
        },
        {
          id: '18m', months: 18, label: '18 月龄',
          vaccines: ['百白破疫苗第 4 剂', '麻腮风疫苗第 2 剂', '甲肝灭活疫苗第 1 剂（北京）'],
          note: '甲肝疫苗的剂次随产品类型不同。北京程序表列的是灭活疫苗，已接种过其他甲肝疫苗时请带记录核对。',
          refs: ['beijing']
        },
        {
          id: '2y', months: 24, label: '2 周岁',
          vaccines: ['乙脑减毒活疫苗第 2 剂', '甲肝灭活疫苗第 2 剂（北京）'],
          note: '乙脑后续剂次取决于已使用的疫苗类型和间隔，按接种门诊确认的安排。',
          refs: ['national', 'beijing']
        },
        {id: '3y', months: 36, label: '3 周岁', vaccines: ['A 群 C 群流脑多糖疫苗第 1 剂']},
        {id: '4y', months: 48, label: '4 周岁', vaccines: ['脊灰疫苗第 4 剂（口服减毒活 bOPV）']},
        {
          id: '6y', months: 72, label: '6 周岁',
          vaccines: ['百白破疫苗第 5 剂', '麻腮风疫苗第 3 剂（北京）'],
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

  window.BABY_VACCINES = {groups, sources};
})();
