---
title: "Towards an improved understanding of the impact of clouds and precipitation on the representation of aerosols over the Boreal Forest in GCMs"
title_zh: "沿气团轨迹检验云和降水如何影响北方森林气溶胶"
authors: "Sini Talvinen, Paul Kim, Emanuele Tovazzi, Eemeli Holopainen, Roxana Cremer, Thomas Kühn, Harri Kokkola, Zak Kipling, David Neubauer, João C. Teixeira, Alistair Sellar, Duncan Watson-Parris, Yang Yang, Jialei Zhu, Srinath Krishnan, Annele Virtanen, Daniel G. Partridge"
date: "2025-11-03"
tags: ["paper:精读区", "query:deposition-constraints", "query:surface-exchange", "query:source-sink-coupling"]
score: 8.0
evidence: "对有同步降水的站点，先以原 CMAQ 为基线。只在诊断中加入气团累计降水暴露，把它与本站降水分组所得的浓度响应并列，再比较原方案及调整湿清除系数后的窗口累计湿沉降和降水化学误差。可追问在哪些来向或高度分类下，图 4 结果最依赖三维降水资料。"
tldr: "Talvinen 等将芬兰 SMEAR II 站的粒径谱和组分浓度与后向轨迹匹配，比较 UKESM1 和 ECHAM-SALSA 如何表示气团到站前的湿清除和云内处理，诊断同样的降水条件为何可能对应不同的颗粒浓度。"
source: "Atmospheric Chemistry and Physics"
selection_source: "codex-subscription"
summary_format: "problem-oriented"
method: "优先看图 4。按气团到站前 96 小时沿途的累计层状地面降水分箱，绘制冬夏到站粒子质量和数浓度，并将各自的零降水中位值作为归一化基准。图中同时给出每箱轨迹数，便于识别尾部样本不足。"
result: "观测和两套模式中，归一化颗粒质量均随累计降水减少，在约 10 毫米后趋缓。数浓度方面，观测和 ECHAM-SALSA 的冬季下降比夏季明显，UKESM1 没有重现同样的季节对比。作者结合尺寸分布、上升速度和活化比例讨论可能原因。"
conclusion: "地面降水是气团实际降水暴露的代理。附录 A 用 UKESM1 的三维液态降水作过对照，ECHAM-SALSA 缺少对应诊断。站点浓度随降水的条件曲线同时受到气团来源、输送、新粒子生成和云内化学影响。"
pdf: "https://acp.copernicus.org/articles/25/14449/2025/acp-25-14449-2025.pdf"
critical_assessment: "阅读者推断。图 4 把非零降水组与零降水组作比，但两组的来源和降水前粒径谱可能不同。若直接用该曲线校准湿清除，参数可能吸收源区和气象差异。可按来向、轨迹高度和季节匹配样本，比较归一化之前之后的斜率，辅以模式内湿去除分项和独立湿沉降量核验。"
differences: "论文用长时间序列的到站浓度和粒径谱诊断湿处理。稀疏月度观测适合保留原采样窗口，并让各模拟时间步的气团暴露进入同一窗口统计。年或月观测本身无法提供降水分箱后的高频去除量。"
---

[原文](https://acp.copernicus.org/articles/25/14449/2025/) · 非近期文献（按研究价值选入） · 已阅读全文

## 本文研究了什么？
Talvinen 等将芬兰 SMEAR II 站的粒径谱和组分浓度与后向轨迹匹配，比较 UKESM1 和 ECHAM-SALSA 如何表示气团到站前的湿清除和云内处理，诊断同样的降水条件为何可能对应不同的颗粒浓度。

优先看图 4。按气团到站前 96 小时沿途的累计层状地面降水分箱，绘制冬夏到站粒子质量和数浓度，并将各自的零降水中位值作为归一化基准。图中同时给出每箱轨迹数，便于识别尾部样本不足。

观测和两套模式中，归一化颗粒质量均随累计降水减少，在约 10 毫米后趋缓。数浓度方面，观测和 ECHAM-SALSA 的冬季下降比夏季明显，UKESM1 没有重现同样的季节对比。作者结合尺寸分布、上升速度和活化比例讨论可能原因。

## 有哪些局限或隐含问题？
地面降水是气团实际降水暴露的代理。附录 A 用 UKESM1 的三维液态降水作过对照，ECHAM-SALSA 缺少对应诊断。站点浓度随降水的条件曲线同时受到气团来源、输送、新粒子生成和云内化学影响。

**隐含问题分析（阅读者推断）**

阅读者推断。图 4 把非零降水组与零降水组作比，但两组的来源和降水前粒径谱可能不同。若直接用该曲线校准湿清除，参数可能吸收源区和气象差异。可按来向、轨迹高度和季节匹配样本，比较归一化之前之后的斜率，辅以模式内湿去除分项和独立湿沉降量核验。

## 对我的研究有什么用，哪里不同？
对有同步降水的站点，先以原 CMAQ 为基线。只在诊断中加入气团累计降水暴露，把它与本站降水分组所得的浓度响应并列，再比较原方案及调整湿清除系数后的窗口累计湿沉降和降水化学误差。可追问在哪些来向或高度分类下，图 4 结果最依赖三维降水资料。

**差异与迁移前提**

论文用长时间序列的到站浓度和粒径谱诊断湿处理。稀疏月度观测适合保留原采样窗口，并让各模拟时间步的气团暴露进入同一窗口统计。年或月观测本身无法提供降水分箱后的高频去除量。
