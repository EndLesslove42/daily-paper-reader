# 日报 · 2026-12-24

- 生成时间：2026-12-24T09:07:33+08:00
- 当次推荐总数：4
- 精读区：4
- 速读区：0

## 今日简报
替代模块跑得慢，先分清时间花在哪里。今天从 WRF 辐射驱动、Fortran 与 Python 接口、硬件实测选型和公平基线四个角度，设计一次能判断是否值得扩大替代范围的计时试验。

## 精读区
1. [WRF–ML 如何分别计量网络推理与回嵌后的辐射驱动耗时？](/202612/24/codex-51b79369447a-wrf-ml-v1-0-a-bridge-between-wrf-v4-3-and-machine-learning-parameterization) — 固定网格、进程数和输出频率，对原方案、CPU 轻量网络及 GPU 版本分别量纯推理、含打包传输的沉降调用和整段模拟墙钟时间。同时检查逐物种累计干沉降与浓度偏差。哪个版本真正缩短完成一个模拟日的时间？
2. [单进程运行顺畅，为什么一上多进程耦合开销就变大？](/202612/24/codex-1d429a55083c-a-fortran-python-interface-for-integrating-machine-learning-parameterizatio) — 在独立计时程序中回放同一批输入，对比纯打包、跨语言原样返回、完整推理三种路径。再固定每进程推理线程数，比较逐物种调用与合并调用的总时间和峰值内存。批量增大后，节省的是调用次数还是计算时间？
3. [NetAdapt 如何用目标设备的实测延迟选择网络宽度？](/202612/24/codex-5e32f0fdeb2c-netadapt-platform-aware-neural-network-adaptation-for-mobile-applications) — 在实际部署 CPU 上，固定线程和生产批量，对比缩窄隐藏层、减少层数和轻量全连接基线。令各方案达到同一留区误差门槛，再按回嵌延迟中位数与高分位数选型。最快结构是否随每进程网格数改变？
4. [流体机器学习的加速结论，经得住更强的数值基线吗？](/202612/24/codex-710d264048be-weak-baselines-and-reporting-biases-lead-to-overoptimism-in-machine-learnin) — 同一套输入下比较原版、优化后的原公式和代理，报告相对两条基线的整模式墙钟时间与累计沉降误差。若代理仅胜过原版，扩大替代边界后能否超过优化基线？

## 速读区
- 本次无合适推荐。

## 检索记录
不限年份检索大气模式在线耦合、CPU 与 GPU 推理、目标设备上的网络压缩及科学计算加速基线，核对近期及历史归档。两篇 GMD 阅读期刊正文，另两篇按 arXiv 首发日及原文版本记录。没有将移动设备延迟或辐射模块倍率外推为 CMAQ 整机收益。

- [检索来源 1](https://gmd.copernicus.org/articles/18/1917/2025/gmd-18-1917-2025.html)
- [检索来源 2](https://gmd.copernicus.org/articles/16/199/2023/)
- [检索来源 3](https://arxiv.org/abs/1804.03230)
- [检索来源 4](https://arxiv.org/abs/2407.07218)
- [检索来源 5](https://arxiv.org/pdf/1804.03230)
- [检索来源 6](https://arxiv.org/pdf/2407.07218)
