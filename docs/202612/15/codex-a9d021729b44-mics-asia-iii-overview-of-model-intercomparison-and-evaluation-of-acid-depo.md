---
title: "MICS-Asia III: overview of model intercomparison and evaluation of acid deposition over Asia"
title_zh: "亚洲酸沉降模式比较中，校正降水量能解释多少湿沉降偏差？"
authors: "Syuichi Itahashi, Baozhu Ge, Keiichi Sato, Joshua S. Fu, Xuemei Wang, Kazuyo Yamaji, Tatsuya Nagashima, Jie Li, Mizuo Kajino, Hong Liao, Meigen Zhang, Zhe Wang, Meng Li, Junichi Kurokawa, Gregory R. Carmichael, Zifa Wang"
date: "2020-03-04"
tags: ["paper:精读区", "query:deposition-constraints", "query:source-sink-coupling"]
score: 8.0
evidence: "先保留原模式参数，比较原始值、只按雨量调整、只改清除参数三组。按站留出，分别报告月湿沉降偏差和雨水离子浓度误差，近零模拟雨量单列。值得追问的是参数调整在雨量本就准确的月份还有多少收益？"
tldr: "MICS-Asia III 用东亚酸沉降监测网 54 个站点评价九套模式的湿沉降，覆盖 2010 全年。最值得借鉴的是把降水量偏差单独拿出来，检查各模式的湿沉降误差还有多少。"
source: "Atmospheric Chemistry and Physics"
selection_source: "codex-subscription"
summary_format: "problem-oriented"
method: "优先看第 4.3 节图 14b。用站点实测与模拟月降水量之比缩放模拟月湿沉降，再累加到全年。横轴看归一化平均偏差，纵轴看归一化平均误差，同一模式对照调整前后两个点。"
result: "氧化态氮湿沉降上，五套 WRF 驱动的 CMAQ 配置调整后相关性都提高，但 M2、M4、M6 的平均偏差改善，M1、M5 反而变差。只看相关性会漏掉这个分歧。"
conclusion: "作者指出比值调整假设误差线性关联，未区分降水类型。模拟雨量接近零时比值可能发散，事件错时使短窗口尤其不稳。"
critical_assessment: "阅读者推断：月比值保留了模式原有的降水加权化学组成。即使月雨量正确，雨是否恰逢高浓度时段仍会改变沉降。可在有逐场记录的站点按降雨时间重合度分组，检验同等月雨量偏差下残差是否仍有差异。"
differences: "论文做的是事后诊断，未反演清除参数。使用观测雨量的结果仅作条件对照，同一样品的浓度与沉降量不能算两份独立证据，也不能直接监督干沉降速度。"
---

[原文](https://acp.copernicus.org/articles/20/2667/2020/) · 非近期文献（按研究价值选入） · 已阅读全文

## 本文研究了什么？
MICS-Asia III 用东亚酸沉降监测网 54 个站点评价九套模式的湿沉降，覆盖 2010 全年。最值得借鉴的是把降水量偏差单独拿出来，检查各模式的湿沉降误差还有多少。

优先看第 4.3 节图 14b。用站点实测与模拟月降水量之比缩放模拟月湿沉降，再累加到全年。横轴看归一化平均偏差，纵轴看归一化平均误差，同一模式对照调整前后两个点。

氧化态氮湿沉降上，五套 WRF 驱动的 CMAQ 配置调整后相关性都提高，但 M2、M4、M6 的平均偏差改善，M1、M5 反而变差。只看相关性会漏掉这个分歧。

## 有哪些局限或隐含问题？
作者指出比值调整假设误差线性关联，未区分降水类型。模拟雨量接近零时比值可能发散，事件错时使短窗口尤其不稳。

**隐含问题分析（阅读者推断）**

阅读者推断：月比值保留了模式原有的降水加权化学组成。即使月雨量正确，雨是否恰逢高浓度时段仍会改变沉降。可在有逐场记录的站点按降雨时间重合度分组，检验同等月雨量偏差下残差是否仍有差异。

## 对我的研究有什么用，哪里不同？
先保留原模式参数，比较原始值、只按雨量调整、只改清除参数三组。按站留出，分别报告月湿沉降偏差和雨水离子浓度误差，近零模拟雨量单列。值得追问的是参数调整在雨量本就准确的月份还有多少收益？

**差异与迁移前提**

论文做的是事后诊断，未反演清除参数。使用观测雨量的结果仅作条件对照，同一样品的浓度与沉降量不能算两份独立证据，也不能直接监督干沉降速度。
