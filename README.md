# 秋招、春招、实习与社招面经汇总（附 MCP Server）

收录 **404 家企业**、**1473 个「公司 × 岗位 × 招聘类型」专题**、**7838 篇近期面经**、**74380 道真实面试题**，覆盖互联网科技、银行金融、央国企、快消外企、四大、制造与新能源、半导体、医药八大行业，并提供可在 Claude Desktop / Cursor / Windsurf 中直接检索面经与求职工具的 **MCP Server**。

- 在线完整检索：[面经库（mianjingku.com）](https://mianjingku.com) · [按公司查](https://mianjingku.com/gongsi) · [按岗位查](https://mianjingku.com/gangwei) · [校招专区](https://mianjingku.com/xiaozhao) · [实习专区](https://mianjingku.com/shixi) · [社招专区](https://mianjingku.com/shezhao)
- 免费求职工具箱：[47 个在线求职小工具](tools.md)（[证件照换底色](https://mianjingku.com/gongju/zhengjianzhao)、[简历模板在线编辑](https://mianjingku.com/gongju/jianli-moban)、[税后工资计算器](https://mianjingku.com/gongju) 等）
- 网页版速查目录：[GitHub Pages 在线浏览](https://likeeating.github.io/xiaozhao-mianjing/)

面经整理自网上公开分享，只保留被问到的题目和面试流程，用自己的话改写合并。内容如有侵权，请发邮件到 support@mianjingku.com，核实后会尽快删除。

## 在 Claude / Cursor 中接入面经库 MCP Server

无需申请 API Key、零第三方依赖（Node.js >= 18 开箱即用），支持在 AI 编辑器与对话客户端中按公司、岗位、考点检索面试轮次、高频方向、真实示例题与求职小工具：

```json
{
  "mcpServers": {
    "mianjingku": {
      "command": "npx",
      "args": ["-y", "github:likeeating/xiaozhao-mianjing"]
    }
  }
}
```

**提供的 MCP 工具（Tools）：**
- `search_interviews`：按公司、岗位、招聘类型（校招/实习/社招）或考点关键词检索面经轮次、高频考点与示例真题
- `get_company_interviews`：查看指定企业（如字节跳动、招商银行、国家电网、比亚迪）全部岗位面经概览
- `list_companies_by_sector`：按八大行业列出已收录企业及面经数量
- `find_career_tools`：检索简历、证件照、面试模拟、薪资与五险一金计算等在线求职工具

## 行业目录

- [互联网科技（111 家）](#互联网科技)
- [银行金融（92 家）](#银行金融)
- [央国企（37 家）](#央国企)
- [快消与消费品牌（30 家）](#快消与消费品牌)
- [四大会计师事务所（6 家）](#四大会计师事务所)
- [制造与新能源（58 家）](#制造与新能源)
- [半导体与电子（44 家）](#半导体与电子)
- [医药医疗（26 家）](#医药医疗)
- [求职工具箱（47 个工具）](tools.md)

## 互联网科技

| 公司 | 覆盖岗位（节选） | 面经 |
| --- | --- | --- |
| [字节跳动](companies/bytedance.md) | 产品经理实习、后端开发校招、数据分析社招、运营校招、运营实习、数据分析校招、运营社招、测试开发校招 等 26 个岗位 | [238 篇](https://mianjingku.com/gongsi/bytedance) |
| [腾讯](companies/tencent.md) | 产品经理实习、后台开发实习、后台开发校招、测试开发实习、产品经理校招、客户端开发校招、前端开发校招、数据分析 / 数据科学实习 等 18 个岗位 | [138 篇](https://mianjingku.com/gongsi/tencent) |
| [阿里巴巴](companies/alibaba.md) | 后端开发实习、前端开发实习、算法工程师实习、测试开发校招、后端开发校招、前端开发校招、产品经理校招、产品经理实习 等 17 个岗位 | [155 篇](https://mianjingku.com/gongsi/alibaba) |
| [美团](companies/meituan.md) | 后端开发实习、运营校招、后端开发校招、前端开发实习、前端开发校招、产品经理实习、产品经理校招、运营实习 等 17 个岗位 | [268 篇](https://mianjingku.com/gongsi/meituan) |
| [京东](companies/jd.md) | 算法工程师实习、后端开发校招、市场营销校招、市场营销实习、算法工程师校招、采销管培生校招、后端开发实习、产品经理校招 等 18 个岗位 | [111 篇](https://mianjingku.com/gongsi/jd) |
| [华为](companies/huawei.md) | 软件开发校招、测试工程师（软件 / 硬件）校招、硬件工程师校招、嵌入式软件开发校招、软件开发实习、硬件工程师实习、算法工程师校招、芯片设计 / 芯片测试校招 等 14 个岗位 | [146 篇](https://mianjingku.com/gongsi/huawei) |
| [米哈游](companies/mihoyo.md) | 游戏测试 / 测试开发校招、后端开发校招、客户端开发校招、游戏策划校招、客户端开发实习 | [37 篇](https://mianjingku.com/gongsi/mihoyo) |
| [拼多多](companies/pinduoduo.md) | 运营管培生校招、客户端研发校招、服务端研发校招、服务端研发实习生实习、产品管培生校招、算法工程师校招、前端开发校招、数据分析校招 等 11 个岗位 | [101 篇](https://mianjingku.com/gongsi/pinduoduo) |
| [百度](companies/baidu.md) | 产品经理校招、测试开发校招、测试开发实习、后端开发校招、后端开发实习生实习、前端开发校招、算法工程师校招、产品经理实习 等 10 个岗位 | [68 篇](https://mianjingku.com/gongsi/baidu) |
| [快手](companies/kuaishou.md) | 产品经理校招、产品经理实习、后端开发校招、后端开发实习、前端开发校招、数据开发校招、算法工程师校招、运营校招 等 16 个岗位 | [89 篇](https://mianjingku.com/gongsi/kuaishou) |
| [网易](companies/netease.md) | 运营实习、后端开发校招、管培生校招、游戏策划校招、测试开发 / 游戏测开校招、产品经理校招、运营校招、游戏客户端开发校招 等 16 个岗位 | [80 篇](https://mianjingku.com/gongsi/netease) |
| [小红书](companies/xiaohongshu.md) | 后端开发校招、前端开发实习、产品经理校招、运营校招、前端 / AI 全栈开发校招、算法工程师实习、后端开发实习、测试开发实习 等 10 个岗位 | [79 篇](https://mianjingku.com/gongsi/xiaohongshu) |
| [滴滴](companies/didi.md) | 测试开发实习、后端开发校招、运营实习、产品经理实习、算法工程师校招、前端开发校招、产品经理校招、前端开发实习 等 12 个岗位 | [75 篇](https://mianjingku.com/gongsi/didi) |
| [蚂蚁集团](companies/antgroup.md) | 后端开发校招、测试开发实习、测试开发校招、前端开发实习、前端开发社招、算法工程师校招、运营实习、测试开发社招 等 9 个岗位 | [39 篇](https://mianjingku.com/gongsi/antgroup) |
| [哔哩哔哩](companies/bilibili.md) | 运营校招、测试开发实习、后端开发校招、前端开发实习、测试开发校招、算法工程师校招、运营实习、客户端开发实习 等 12 个岗位 | [53 篇](https://mianjingku.com/gongsi/bilibili) |
| [携程](companies/ctrip.md) | 后端开发校招、测试开发校招、测试开发实习、前端开发校招、产品经理校招、前端开发实习、运营实习、产品经理实习 | [41 篇](https://mianjingku.com/gongsi/ctrip) |
| [小米](companies/xiaomi.md) | 后端开发校招、测试开发校招、测试开发实习、软件开发校招、硬件工程师校招、芯片设计校招、嵌入式开发校招、产品经理实习 等 12 个岗位 | [73 篇](https://mianjingku.com/gongsi/xiaomi) |
| [OPPO](companies/oppo.md) | 软件开发校招、硬件工程师校招、嵌入式开发实习、算法工程师校招、测试开发实习 | [26 篇](https://mianjingku.com/gongsi/oppo) |
| [vivo](companies/vivo.md) | 软件开发校招、嵌入式开发校招、算法工程师实习、Java 后端开发校招、硬件工程师校招、测试开发实习、嵌入式开发实习、算法工程师校招 等 10 个岗位 | [35 篇](https://mianjingku.com/gongsi/vivo) |
| [荣耀](companies/honor.md) | 软件开发校招、机械工程校招、后端开发实习、测试开发校招、算法工程师实习、产品经理校招、算法工程师校招、嵌入式开发校招 等 12 个岗位 | [77 篇](https://mianjingku.com/gongsi/honor) |
| [大疆](companies/dji.md) | 嵌入式开发校招、测试开发校招、软件开发校招、硬件工程师校招、算法工程师校招、嵌入式开发实习 | [35 篇](https://mianjingku.com/gongsi/dji) |
| [中兴](companies/zte.md) | 软件开发校招、硬件工程师校招、算法工程师校招、MKT 经理 / 客户经理（营销）校招、供应链管理工程师校招、测试开发校招、技术支持工程师校招 | [47 篇](https://mianjingku.com/gongsi/zte) |
| [微博](companies/weibo.md) | 后端开发校招、客户端开发（Android / 移动端）校招、运营校招 | [9 篇](https://mianjingku.com/gongsi/weibo) |
| [爱奇艺](companies/iqiyi.md) | 测试开发校招、前端开发实习、产品经理（含后台、数据产品）实习、后端开发（Java）社招、客户端开发（Android）实习、前端开发校招、运营实习（内容运营 / 产品运营）实习、产品经理（C 端 / 海外）校招 | [42 篇](https://mianjingku.com/gongsi/iqiyi) |
| [唯品会](companies/vipshop.md) | Java 后端开发实习、测试开发实习、算法（大模型 / NLP / 推荐）实习、后端开发（社招）社招、前端开发校招、测试开发校招、大数据开发实习实习、商务管培生校招 | [36 篇](https://mianjingku.com/gongsi/vipshop) |
| [贝壳](companies/ke.md) | 后端开发校招、产品经理校招、算法实习（大模型 / 机器学习）实习、算法工程师（多模态 / 数据算法）校招 | [26 篇](https://mianjingku.com/gongsi/ke) |
| [腾讯音乐](companies/tme.md) | 后台开发实习、客户端开发实习（Android / iOS）实习、后台开发校招、前端开发实习生实习、前端开发校招、产品经理 / 产品策划实习实习、测试开发实习实习、客户端开发（Android）校招 | [49 篇](https://mianjingku.com/gongsi/tme) |
| [知乎](companies/zhihu.md) | 后端开发校招、测试开发校招、内容运营校招、测试开发实习、产品经理校招、后端开发实习、算法工程师校招、后端开发社招 等 13 个岗位 | [60 篇](https://mianjingku.com/gongsi/zhihu) |
| [同程旅行](companies/tongcheng.md) | Java 后端开发校招、测试开发校招 | [12 篇](https://mianjingku.com/gongsi/tongcheng) |
| [虎牙](companies/huya.md) | 后端开发校招、运营实习、产品经理校招、测试开发校招、客户端开发校招、运维开发 / SRE校招、运营校招、后端开发实习 等 12 个岗位 | [67 篇](https://mianjingku.com/gongsi/huya) |
| [美图](companies/meitu.md) | 后端开发实习、测试开发实习 | [11 篇](https://mianjingku.com/gongsi/meitu) |
| [富途](companies/futu.md) | 后台开发校招、前端开发校招、产品经理实习实习、运营实习（内容运营 / 产品运营）实习、测试开发校招、产品经理校招、软件测试（社招）社招、数据分析实习实习 | [32 篇](https://mianjingku.com/gongsi/futu) |
| [金山办公](companies/kingsoft-office.md) | 服务端开发校招、前端开发校招、C++ 开发校招、软件测试校招、C++ 开发实习实习、算法工程师（视觉 / NLP）校招、运营专员（产品运营 / 会员运营）校招 | [34 篇](https://mianjingku.com/gongsi/kingsoft-office) |
| [科大讯飞](companies/iflytek.md) | 后端开发（Java / Agent）校招、产品经理校招、嵌入式软件开发校招、AI 研究算法工程师（校招）校招、大模型 / 语音算法（实习）实习 | [35 篇](https://mianjingku.com/gongsi/iflytek) |
| [商汤科技](companies/sensetime.md) | 大模型 / 多模态算法实习实习、后端开发实习（C++ / Go / Java）实习、后端 / AI 平台 / 存储开发（校招）校招、算法工程师（大模型 / 多模态）校招、测试开发（校招）校招、测试开发实习实习 | [33 篇](https://mianjingku.com/gongsi/sensetime) |
| [深信服](companies/sangfor.md) | 售前产品经理校招、测试开发校招、后端开发（Java / C++，秋招）校招、客户经理（政企销售）校招、算法工程师校招 | [23 篇](https://mianjingku.com/gongsi/sangfor) |
| [奇安信](companies/qianxin.md) | 前端开发校招、后端开发（Java / Go）校招、C++ 开发校招、前端开发实习实习、测试工程师 / 测试开发校招、后端开发实习（Java）实习 | [32 篇](https://mianjingku.com/gongsi/qianxin) |
| [三六零](companies/qihoo360.md) | 前端开发校招、测试开发校招、后端开发（服务端 / AI 应用）校招、安卓客户端开发校招、测试开发实习实习 | [29 篇](https://mianjingku.com/gongsi/qihoo360) |
| [用友](companies/yonyou.md) | Java 开发校招、Java 开发实习（含用友金融、客户化开发）实习、测试工程师校招、测试实习实习、ToB 产品经理 / 财务产品经理实习、ERP / 技术实施顾问校招 | [28 篇](https://mianjingku.com/gongsi/yonyou) |
| [金蝶](companies/kingdee.md) | 前端开发校招、软件开发（Java / AI）校招、ERP 实施顾问校招、产品经理（含财务产品）校招、后端开发（Java）社招、Java 开发实习实习 | [26 篇](https://mianjingku.com/gongsi/kingdee) |
| [同花顺](companies/ths.md) | C++ 开发校招、后端开发（Java / Go）校招、后端开发实习（Java）实习、前端开发校招、C++ 开发实习实习、产品经理校招 | [24 篇](https://mianjingku.com/gongsi/ths) |
| [东方财富](companies/eastmoney.md) | 服务端开发（Java）校招、前端开发校招、服务端开发实习实习、测试工程师校招、测试开发实习实习 | [24 篇](https://mianjingku.com/gongsi/eastmoney) |
| [得物](companies/dewu.md) | 后端开发（Java / Go）校招、测试开发校招、后端开发实习（Go / Java / Python）实习、算法实习（推荐 / 搜索 / AIGC）实习、算法工程师（大模型 / 策略 / 视觉）校招、数据分析（业务 / 风控）校招、数据分析实习（电商 / 运营数分）实习、AI 应用开发实习（前端方向）实习 | [44 篇](https://mianjingku.com/gongsi/dewu) |
| [Shopee](companies/shopee.md) | 后端开发（Java / Go）校招、后端开发实习（Java）实习、前端开发校招、数据开发 / 大数据开发校招、前端开发日常实习（客户端 / RN 方向）实习 | [21 篇](https://mianjingku.com/gongsi/shopee) |
| [SHEIN](companies/shein.md) | 后端开发（Java）校招、后端开发实习（Go）实习 | [6 篇](https://mianjingku.com/gongsi/shein) |
| [货拉拉](companies/huolala.md) | Java 后端日常实习实习、前端开发实习实习、大数据开发实习（数据开发 / 大数据平台）实习、后端开发（秋招）校招、测试开发 / 测试工程师校招、客户端开发实习（安卓 / 鸿蒙 / iOS）实习、助理客户端工程师（鸿蒙）校招、HR / 招聘实习生实习 | [39 篇](https://mianjingku.com/gongsi/huolala) |
| [满帮集团](companies/manbang.md) | 全栈 / 后端开发（Java）校招、前端开发（秋招）校招、数据开发 / 数据分析（风控）校招、测试开发 / 测试工程师（秋招）校招、算法工程师（秋招）校招、运营校招 | [30 篇](https://mianjingku.com/gongsi/manbang) |
| [BOSS 直聘](companies/bosszhipin.md) | Java 后端开发校招、前端开发校招、Java 后端开发（社招）社招、Java 后端开发实习实习 | [9 篇](https://mianjingku.com/gongsi/bosszhipin) |
| [去哪儿旅行](companies/qunar.md) | AI 应用开发 / 后端开发（Java）校招、测试开发 / AI 测试开发校招、产品经理（秋招）校招 | [8 篇](https://mianjingku.com/gongsi/qunar) |
| [作业帮](companies/zuoyebang.md) | 后端研发校招、内容运营 / 跨境电商运营 / 综合运营实习、前端 / 全栈开发校招、产品经理（C端 / B端 / AI 产品）实习、数据开发 / 大数据研发校招 | [18 篇](https://mianjingku.com/gongsi/zuoyebang) |
| [莉莉丝游戏](companies/lilith.md) | 游戏服务器 / 中台后端开发实习（Golang）实习、前端开发实习实习、测试开发 / 游戏测试 / 大数据测试实习实习、测试开发 / 游戏测试（校招）校招、平台运维实习实习、游戏策划（战斗策划 / 系统与综合策划）校招、游戏客户端 / 引擎开发实习实习 | [25 篇](https://mianjingku.com/gongsi/lilith) |
| [鹰角网络](companies/hypergryph.md) | 游戏测试 / 测试开发（校招）校招、后端开发（校招）校招、游戏客户端开发实习实习、UE 客户端 / 引擎工具开发（校招）校招 | [11 篇](https://mianjingku.com/gongsi/hypergryph) |
| [智谱](companies/zhipu.md) | 后端 / AI 应用开发实习实习、大模型算法 / AI Infra 实习实习、前端开发实习实习、大模型算法 / AI Infra（校招）校招、AI 产品实习（含 Agent 产品）实习 | [19 篇](https://mianjingku.com/gongsi/zhipu) |
| [MiniMax](companies/minimax.md) | 后端 / 服务端开发（校招）校招、测试开发 / Agent 评测（校招）校招、前端开发（校招）校招、大模型算法（校招）校招、测试开发实习实习、后端 / AI 应用开发（实习）实习、前端开发实习（含 AI 应用）实习、算法实习（大模型 / 推荐）实习 | [31 篇](https://mianjingku.com/gongsi/minimax) |
| [Momenta](companies/momenta.md) | 后端开发实习实习、前端 / 全栈开发实习实习、嵌入式软件开发（校招）校招、自动驾驶算法（定位 / 预测规划，校招）校招 | [23 篇](https://mianjingku.com/gongsi/momenta) |
| [小马智行](companies/pony.md) | 自动驾驶测试 / 测试开发（校招）校招、嵌入式软件（校招）校招、测试实习实习、后端 / C++ 开发（校招）校招、算法实习（大模型 / 感知 / AI Infra）实习、自动驾驶算法（感知 / 规划控制，校招）校招、软件开发 / C++ 实习实习 | [23 篇](https://mianjingku.com/gongsi/pony) |
| [叠纸游戏](companies/papergames.md) | 游戏测试 / 测试开发（校招）校招、游戏策划（系统策划，校招）校招、游戏客户端开发（校招）校招、前端开发实习实习、游戏运营校招 | [18 篇](https://mianjingku.com/gongsi/papergames) |
| [心动网络](companies/xd.md) | 后端开发实习（含 TapTap）实习、前端开发实习实习、测试开发（含 TapTap，校招）校招、数据开发实习（TapTap）实习、系统策划（校招）校招 | [12 篇](https://mianjingku.com/gongsi/xd) |
| [三七互娱](companies/37games.md) | 广告投放 / 广告优化师 / 创意策划（校招）校招、游戏运营（国内 / 海外，校招）校招、前端开发（校招）校招、前端开发实习实习、系统策划实习实习、游戏策划（系统 / 数值，校招）校招、后端 / AI 应用平台开发（校招）校招、后端开发实习实习 等 9 个岗位 | [31 篇](https://mianjingku.com/gongsi/37games) |
| [文远知行](companies/weride.md) | 测试开发 / 自动驾驶测试（校招）校招、后端 / C++ 开发（校招）校招、后端 / C++ 系统集成（社招）社招、前端 / 全栈开发（实习）实习、自动驾驶算法（SLAM / 视觉 / CV，实习）实习、自动驾驶算法（感知 / 规划，校招）校招、C++ 开发 / 自驾 Infra（实习）实习 | [26 篇](https://mianjingku.com/gongsi/weride) |
| [库洛游戏](companies/kuro.md) | 游戏服务端开发（校招）校招、游戏客户端开发（校招）校招、游戏测试 / QA（实习）实习、游戏策划（系统策划 / 数值策划 / 技术策划）校招、前端开发（校招）校招、游戏测试（校招）校招 | [18 篇](https://mianjingku.com/gongsi/kuro) |
| [微软](companies/microsoft.md) | 软件开发（SDE / 研究院实习）实习、软件开发工程师（SDE）校招、产品经理实习（Program Manager）实习、算法 / 研究实习（NLP、亚洲研究院）实习、产品经理（Program Manager）校招、前端开发校招、前端开发（社招）社招、前端开发实习实习 | [58 篇](https://mianjingku.com/gongsi/microsoft) |
| [亚马逊](companies/amazon.md) | 软件开发实习（SDE Intern）实习、解决方案架构师 / 项目经理实习（AWS）实习、全球开店客户经理（Account Manager）校招、软件开发工程师（SDE）校招、数据中心运维 / 技术支持实习（AWS）实习 | [17 篇](https://mianjingku.com/gongsi/amazon) |
| [58同城](companies/58tongcheng.md) | 后端开发校招、前端开发校招、产品经理校招、产品经理实习 | [14 篇](https://mianjingku.com/gongsi/58tongcheng) |
| [Soul](companies/soul.md) | 算法工程师实习、后端开发实习、后端开发校招、算法工程师校招 | [11 篇](https://mianjingku.com/gongsi/soul) |
| [汽车之家](companies/autohome.md) | 后端开发校招、前端开发校招 | [6 篇](https://mianjingku.com/gongsi/autohome) |
| [拓竹科技](companies/bambulab.md) | 嵌入式开发校招、算法工程师校招 | [7 篇](https://mianjingku.com/gongsi/bambulab) |
| [猿辅导](companies/yuanfudao.md) | 客户端开发实习（Android / C++）实习、后端开发 / AI 应用研发校招、后端开发实习（Java）实习、客户端开发（Android）校招、测试实习实习、辅导老师（中小学各学科）校招、客户端开发（Android）社招、前端开发校招 等 9 个岗位 | [23 篇](https://mianjingku.com/gongsi/yuanfudao) |
| [陌陌](companies/momo.md) | 后端开发校招、产品经理校招、后端开发实习、前端开发校招 | [10 篇](https://mianjingku.com/gongsi/momo) |
| [安克创新](companies/anker.md) | 跨境电商与独立站运营（全球电商操盘手 / 海外运营）校招、市场营销与品牌管理（海外营销 / Brand Manager）校招、后端开发实习、前端开发校招、硬件工程师校招 | [13 篇](https://mianjingku.com/gongsi/anker) |
| [SAP](companies/sap.md) | 软件开发工程师（Java / 全栈）校招、软件研发实习（VT / iXp 项目）实习 | [6 篇](https://mianjingku.com/gongsi/sap) |
| [搜狐](companies/sohu.md) | 后端开发实习、前端开发实习、运营实习、测试开发实习、运维开发实习 | [13 篇](https://mianjingku.com/gongsi/sohu) |
| [欢聚集团](companies/huanju.md) | 测试开发实习、后端开发实习、后端开发校招、前端开发实习、数据分析实习、数据开发校招 | [15 篇](https://mianjingku.com/gongsi/huanju) |
| [斗鱼](companies/douyu.md) | 前端开发校招、运营校招、运营实习、后端开发校招 | [11 篇](https://mianjingku.com/gongsi/douyu) |
| [喜马拉雅](companies/ximalaya.md) | 后端开发实习、运营校招、后端开发校招、前端开发校招、前端开发实习、运营实习 | [18 篇](https://mianjingku.com/gongsi/ximalaya) |
| [涂鸦智能](companies/tuya.md) | 后端开发校招、嵌入式开发校招 | [13 篇](https://mianjingku.com/gongsi/tuya) |
| [有赞](companies/youzan.md) | 后端开发实习、前端开发校招、前端开发实习 | [8 篇](https://mianjingku.com/gongsi/youzan) |
| [高途](companies/gaotu.md) | 后端开发校招、前端开发校招、用户 / 新媒体 / 产品运营实习生实习、二讲 / 辅导老师（各学部学科）校招、后端开发实习、数据分析师校招、运营岗校招 | [20 篇](https://mianjingku.com/gongsi/gaotu) |
| [阅文集团](companies/yuewen.md) | 后端开发实习、测试开发实习、运营实习、后端开发校招、客户端开发实习、数据分析实习 | [16 篇](https://mianjingku.com/gongsi/yuewen) |
| [好未来](companies/tal.md) | 测试开发校招、测试开发实习实习、后端开发（Java / Go）校招、前端开发校招、前端开发实习实习、产品经理实习、学科策略运营 / 市场与产品运营实习、后端开发实习（Java / C++）实习 | [36 篇](https://mianjingku.com/gongsi/tal) |
| [完美世界](companies/perfectworld.md) | 游戏服务端 / Java 后端开发（校招）校招、游戏测试工程师（校招）校招、游戏客户端开发（C++ / UE，校招）校招、前端开发实习实习、游戏客户端开发实习实习、数据分析师（校招）校招、游戏策划（系统 / 技术 / 剧情 / 文案，校招）校招、前端开发（校招）校招 等 14 个岗位 | [54 篇](https://mianjingku.com/gongsi/perfectworld) |
| [巨人网络](companies/giant.md) | 游戏测试 / 测试开发（校招）校招、游戏策划（校招）校招、游戏服务器 / C++ 开发（校招）校招、游戏客户端开发（校招）校招 | [19 篇](https://mianjingku.com/gongsi/giant) |
| [西山居](companies/seasun.md) | 游戏客户端开发实习（含 SEED / 技术训练营）实习、测试开发 / 游戏测试（校招）校招、游戏开发 / 客户端 / 引擎（校招）校招、测试开发实习实习、游戏策划（系统 / 数值，校招）校招、Go 后端 / 运维开发实习实习 | [25 篇](https://mianjingku.com/gongsi/seasun) |
| [4399](companies/4399.md) | 后端 / 游戏开发（校招）校招、系统测试 / 游戏测试（校招）校招、游戏客户端开发（校招）校招、测试 / 游戏测试实习实习、前端开发（校招）校招、后端 / 游戏服务器实习实习、游戏交互与视觉设计（UE 交互 / 视觉设计）校招 | [49 篇](https://mianjingku.com/gongsi/4399) |
| [PayPal](companies/paypal.md) | 软件开发暑期实习（后端 / SE）实习、数据分析实习（风控方向）实习、算法工程师 / Data Scientist校招 | [6 篇](https://mianjingku.com/gongsi/paypal) |
| [Garena](companies/garena.md) | 游戏策划管培生（春招）校招 | [2 篇](https://mianjingku.com/gongsi/garena) |
| [IBM](companies/ibm.md) | 软件开发 / 技术咨询顾问校招 | [2 篇](https://mianjingku.com/gongsi/ibm) |
| [思科](companies/cisco.md) | 软件开发实习（前端 / 后端）实习 | [2 篇](https://mianjingku.com/gongsi/cisco) |
| [月之暗面](companies/moonshot.md) | 大模型算法 / AI Infra（校招）校招、后端 / Agent 应用开发实习实习 | [4 篇](https://mianjingku.com/gongsi/moonshot) |
| [阶跃星辰](companies/stepfun.md) | 大模型算法 / AI Infra / 评测实习实习、后端 / AIGC 研发 / 开发者关系实习实习、大数据 / 大模型数据基础设施实习实习 | [14 篇](https://mianjingku.com/gongsi/stepfun) |
| [百川智能](companies/baichuan.md) | Java 后端 / AI 应用开发实习实习、大模型算法实习（含医疗大模型）实习、前端开发（校招）校招 | [9 篇](https://mianjingku.com/gongsi/baichuan) |
| [旷视科技](companies/megvii.md) | 视觉 / 感知 / 推理优化算法实习实习、算法工程师（大模型 / SLAM / 感知融合 / 规控，校招）校招、后端 / C++ 开发实习（含自动驾驶）实习、前端开发实习实习、软件开发 / 自动驾驶部署优化（校招）校招、产品经理实习实习 | [28 篇](https://mianjingku.com/gongsi/megvii) |
| [游族网络](companies/yoozoo.md) | 游戏后端 / 服务器开发实习（Java / Go / C++）实习、游戏后端 / 服务器开发（校招）校招、Unity 游戏客户端开发（校招）校招、Unity 游戏客户端实习实习、游戏策划实习实习 | [33 篇](https://mianjingku.com/gongsi/yoozoo) |
| [Keep](companies/keep.md) | 产品经理校招、AI 产品实习实习、Java 后端开发校招 | [7 篇](https://mianjingku.com/gongsi/keep) |
| [新东方](companies/xdf.md) | 教师与助教实习生实习、社群运营 / 运营培训生校招 | [4 篇](https://mianjingku.com/gongsi/xdf) |
| [粉笔](companies/fenbi.md) | 内容 / 新媒体运营实习生实习 | [2 篇](https://mianjingku.com/gongsi/fenbi) |
| [酷家乐](companies/kujiale.md) | 后端开发校招、前端开发校招 | [6 篇](https://mianjingku.com/gongsi/kujiale) |
| [广联达](companies/glodon.md) | 测试开发校招、产品经理（建筑数字化 / 工程造价软件）校招、财务岗校招、解决方案销售工程师校招、Java 后端开发校招 | [12 篇](https://mianjingku.com/gongsi/glodon) |
| [帆软软件](companies/fanruan.md) | 后端开发校招、前端开发校招、产品经理校招、项目实施工程师 / 售前顾问校招 | [10 篇](https://mianjingku.com/gongsi/fanruan) |
| [中望软件](companies/zwsoft.md) | C++ 工业软件研发工程师（CAD / ZW3D）校招 | [3 篇](https://mianjingku.com/gongsi/zwsoft) |
| [泛微网络](companies/weaver.md) | OA 软件实施工程师校招、商务 / B2B 销售岗校招 | [5 篇](https://mianjingku.com/gongsi/weaver) |
| [税友集团](companies/servyou.md) | 财税研究顾问 / 税务业务研究岗校招 | [2 篇](https://mianjingku.com/gongsi/servyou) |
| [易点云](companies/edianyun.md) | Java 后端开发工程师校招 | [3 篇](https://mianjingku.com/gongsi/edianyun) |
| [鼎捷数智](companies/digiwin.md) | ERP 实施顾问校招 | [2 篇](https://mianjingku.com/gongsi/digiwin) |
| [北森](companies/beisen.md) | 软件交付经理 / 客户成功经理校招 | [2 篇](https://mianjingku.com/gongsi/beisen) |
| [安恒信息](companies/dbappsecurity.md) | 前端开发实习生实习、Java 后端 / AI 应用开发实习生实习 | [5 篇](https://mianjingku.com/gongsi/dbappsecurity) |
| [多益网络](companies/duoyi.md) | 游戏服务端 / 后端软件工程师校招 | [3 篇](https://mianjingku.com/gongsi/duoyi) |
| [恒生电子](companies/hundsun.md) | Java 后端开发校招、交付 / 维护实施工程师校招 | [5 篇](https://mianjingku.com/gongsi/hundsun) |
| [PingCAP](companies/pingcap.md) | 分布式数据库与基础设施研发工程师校招、后端与基础架构研发实习生实习 | [4 篇](https://mianjingku.com/gongsi/pingcap) |
| [波克城市](companies/pook.md) | 游戏视频设计师（创意广告 / PV）校招、运维 / 运维开发工程师校招 | [4 篇](https://mianjingku.com/gongsi/pook) |
| [微盟](companies/weimob.md) | 前端开发工程师校招 | [3 篇](https://mianjingku.com/gongsi/weimob) |

## 银行金融

| 公司 | 覆盖岗位（节选） | 面经 |
| --- | --- | --- |
| [工商银行](companies/icbc.md) | 金融科技岗（软件开发中心 / 分行科技菁英）校招、客户经理 / 综合营销岗（分行校招）校招、金融科技岗（软件开发中心暑期实习）实习 | [37 篇](https://mianjingku.com/gongsi/icbc) |
| [农业银行](companies/abc.md) | 金融科技岗（研发中心 / 数据中心 / 分行信息科技岗）校招、综合业务岗 / 柜员（分行校招）校招、金融科技岗（研发中心暑期实习）实习 | [30 篇](https://mianjingku.com/gongsi/abc) |
| [中国银行](companies/boc.md) | 金融科技岗（软件中心 / 分行信息科技岗）校招、金融科技岗（软件中心 / 信息科技运营中心 / 总行信息科技管培暑期实习）实习、营业网点业务岗 / 综合服务岗 / 分行管培（分行校招）校招 | [37 篇](https://mianjingku.com/gongsi/boc) |
| [建设银行](companies/ccb.md) | 综合岗 / 柜员 / 管培（分行校招）校招、金融科技岗（分行科技岗 / 直属机构）校招、金融科技岗（分行暑期实习）实习 | [25 篇](https://mianjingku.com/gongsi/ccb) |
| [交通银行](companies/bocom.md) | 金融科技岗（软件开发中心）校招、分行储备生 / 客户经理 / 营运岗（含管培）校招、测试岗（软件开发中心测试方向）校招 | [47 篇](https://mianjingku.com/gongsi/bocom) |
| [邮储银行](companies/psbc.md) | 金融科技岗（软件研发中心 / 数据中心）校招、金融科技岗（软件研发中心 / 总行暑期实习）实习、综合岗 / 柜员（分行校招，含 U 培生）校招 | [26 篇](https://mianjingku.com/gongsi/psbc) |
| [招商银行](companies/cmb.md) | 金融科技岗（招银网络科技 / 分行金融科技）校招、分行 · 综合岗校招、金融科技岗（信用卡中心软开 / 分行科技实习）实习、管培生（含分行定向培养生）校招、数据开发 / 数据研发（招银网络科技）校招、产品经理（FinTech 训练营产品赛道 / 信用卡中心产品）实习、数据分析（信用卡中心 / FinTech 训练营数据赛道）实习 | [81 篇](https://mianjingku.com/gongsi/cmb) |
| [兴业银行](companies/cib.md) | 金融科技岗（兴业数金 / 总行与信用卡中心科技岗）校招、管培生（含 FinTech 管培生）校招、前端开发（兴业数金）校招、金融科技实习（总行 / 兴业数金）实习、测试开发（兴业数金软件测试）校招 | [51 篇](https://mianjingku.com/gongsi/cib) |
| [中信证券](companies/citic-sec.md) | 投行（IBD / 投行委）校招、培训生 / 管培生 / 财富管理销售（分支机构）校招、研究部 / 研究所行业研究（校招）校招 | [13 篇](https://mianjingku.com/gongsi/citic-sec) |
| [中国平安](companies/pingan.md) | 后端开发（平安科技 / 产险 / 健康险 / 金服 / 壹账通 / 银行等）校招、前端开发（平安产险、平安金服、寿险 / 金管家、平安科技等）校招、后端 / 全栈开发（平安寿险、产险科技、平安证券，社招）社招、测试开发（平安科技、平安产险科技管培生、平安寿险等）校招、前端开发实习（平安科技、平安证券、平安资管等）实习、数据分析 / 数据应用岗（平安产险科技中心、分公司数据管培生）校招、算法工程师（产险科技中心 / 寿险 / 普惠等）校招、后端开发实习（平安产险、平安科技）实习 等 16 个岗位 | [101 篇](https://mianjingku.com/gongsi/pingan) |
| [中信银行](companies/citic-bank.md) | 金融科技岗校招、综合岗（分行 / 信用卡中心）校招、管培生（总行 / 分行）校招 | [32 篇](https://mianjingku.com/gongsi/citic-bank) |
| [浦发银行](companies/spdb.md) | 信息科技岗校招、综合岗校招、科技岗（AI 开发 / Java 开发 / 测试）社招 | [18 篇](https://mianjingku.com/gongsi/spdb) |
| [民生银行](companies/cmbc.md) | 金融科技岗（分行 / 信用卡中心 / 民生科技）校招、综合岗校招 | [33 篇](https://mianjingku.com/gongsi/cmbc) |
| [平安银行](companies/pingan-bank.md) | 分行综合岗 / 管培生 / 信用卡中心校招、金融科技岗（后端 / 数据开发）校招、科技岗（AI 开发 / Java 开发，社招）社招、前端开发校招 | [26 篇](https://mianjingku.com/gongsi/pingan-bank) |
| [光大银行](companies/ceb.md) | 金融科技岗校招、分行综合岗（柜员 / 客服 / 市场营销）校招、管培生（总行 / 分行）校招、金融科技岗（总行 / 分行暑期实习）实习 | [20 篇](https://mianjingku.com/gongsi/ceb) |
| [中金公司](companies/cicc.md) | Web 前端实习（中金财富）实习 | [2 篇](https://mianjingku.com/gongsi/cicc) |
| [华泰证券](companies/htsc.md) | 金融科技 / 软件开发（FinTech，C++、Java、前端与云网方向）校招、金融科技实习（FinTech 星战营 / AI 应用开发）实习 | [17 篇](https://mianjingku.com/gongsi/htsc) |
| [中国人寿](companies/china-life.md) | 科技岗 / 软件开发（研发中心、分公司科技岗）校招、综合岗（管培 / 内勤 / 金融岗 / 风控）校招、科技类实习生（养老险 AI 金融科技 / 资管系统开发 / 财险软开）实习、财务岗 / 财务管理岗（省分与地市分公司）校招 | [20 篇](https://mianjingku.com/gongsi/china-life) |
| [国泰君安](companies/gtja.md) | 金融科技 / 系统开发校招、研究所行研 / 投研实习实习 | [8 篇](https://mianjingku.com/gongsi/gtja) |
| [招商证券](companies/cmsc.md) | 财富顾问 / 财富管理岗校招、行业研究（研究所 / 资管）实习 | [6 篇](https://mianjingku.com/gongsi/cmsc) |
| [广发证券](companies/gf-sec.md) | 金融科技 / 后端开发校招、投行业务岗（股权、债券）校招、金融科技实习（前端 / 移动端开发）实习 | [10 篇](https://mianjingku.com/gongsi/gf-sec) |
| [中信建投](companies/csc.md) | 投行（股权承做等）实习、行业研究（研究所 / 投研实习）实习、财富管理 / 理财规划师（营业部）校招 | [12 篇](https://mianjingku.com/gongsi/csc) |
| [中国人保](companies/picc.md) | 信息科技岗（人保科技 / 财险寿险科技岗）校招、综合岗（财险总部与省市分公司 / 人保健康 / 财务）校招、信息科技实习生（开发 / 大数据）实习 | [23 篇](https://mianjingku.com/gongsi/picc) |
| [中国太保](companies/cpic.md) | 管培生（寿险总部 / 省分公司 / 产险分公司）校招、科技岗 / 数据分析（太平洋寿险科技赋能中心、分公司等）校招 | [9 篇](https://mianjingku.com/gongsi/cpic) |
| [宁波银行](companies/nbcb.md) | 金融科技岗（含总行金融科技定向生）校招、金融科技部暑期实习（开发 / 前端 / 算法）实习、管培生 / 分行培训生校招 | [31 篇](https://mianjingku.com/gongsi/nbcb) |
| [南京银行](companies/njcb.md) | 金融科技岗（总行信息技术部等）校招 | [14 篇](https://mianjingku.com/gongsi/njcb) |
| [江苏银行](companies/jsbc.md) | 综合岗 / 管培岗（含分行）校招、金融科技岗（总行金融科技培养生 / 分行科技岗）校招 | [13 篇](https://mianjingku.com/gongsi/jsbc) |
| [北京银行](companies/bob.md) | 综合岗（总行 / 信用卡中心 / 分行营销运营 / 管培）校招、总行信息科技岗（含数字化转型专项）校招 | [14 篇](https://mianjingku.com/gongsi/bob) |
| [上海银行](companies/bosc.md) | 总行金融科技岗（应用开发等）校招、数据分析岗（数据分析与应用工程师等）校招、总行科技 / 数据分析实习生实习 | [27 篇](https://mianjingku.com/gongsi/bosc) |
| [华夏银行](companies/hxb.md) | 信息科技岗（总行信科管培 / 分行经办）校招、管培生（总行 / 分行业务与数统方向）校招、分行综合岗（经办岗 / 客户经理）校招 | [12 篇](https://mianjingku.com/gongsi/hxb) |
| [浙商银行](companies/czbank.md) | 金融科技岗（总行科技部 / 易企银）校招 | [15 篇](https://mianjingku.com/gongsi/czbank) |
| [国家开发银行](companies/cdb.md) | 综合岗（信贷管理 / 授信评审等业务岗，总行与分行）校招 | [2 篇](https://mianjingku.com/gongsi/cdb) |
| [中国进出口银行](companies/eximbank.md) | 综合岗（经济金融 / 财务会计 / 法律 / 综合管理等，总行与分行）校招 | [6 篇](https://mianjingku.com/gongsi/eximbank) |
| [中国农业发展银行](companies/adbc.md) | 综合岗（信贷 / 财会 / 法律 / 综合管理等，总行与省分行）校招、金融科技岗（软件开发 / 信息科技 / 信息安全）校招 | [17 篇](https://mianjingku.com/gongsi/adbc) |
| [广发银行](companies/cgb.md) | 金融科技岗（研发中心 / 总行金融科技）校招、数据分析 / 商业分析（信用卡中心）校招、职能类实习（市场部 / 信用卡中心人力资源）实习、综合岗（分行综合 / 零售）校招 | [17 篇](https://mianjingku.com/gongsi/cgb) |
| [恒丰银行](companies/hfbank.md) | 金融科技岗（总行科技类）校招、综合岗（分行综合业务 / 柜员 / 营销）校招、管培生（综合管培）校招 | [9 篇](https://mianjingku.com/gongsi/hfbank) |
| [渤海银行](companies/cbhb.md) | 金融科技岗（总行信息科技部培训生）校招、管培生（总行 / 分行）校招、数据分析（总行信息科技部）校招、分行见习培训生校招 | [35 篇](https://mianjingku.com/gongsi/cbhb) |
| [杭州银行](companies/hzbank.md) | 总行信息技术部 / 金融科技岗（软件研发、数据研发等）校招、管培生（支行）、业务管理及金融岗校招、科技方向暑期实习（Java 开发 / 理财子公司科技岗）实习 | [26 篇](https://mianjingku.com/gongsi/hzbank) |
| [微众银行](companies/webank.md) | Java 后端开发实习生（暑期实习）实习、产品经理 / 产品运营实习生实习、后端研发（Java / C++）校招、财富储备生 / 理财生（财富管理方向）校招、风险合规类（风险策略数据分析 / 合规 / IT 数字化审计，校招）校招、前端开发（校招）校招、前端开发实习生（暑期实习）实习、测试 / 测试开发（社招）社招 等 10 个岗位 | [38 篇](https://mianjingku.com/gongsi/webank) |
| [徽商银行](companies/hsbank.md) | 总行金融科技 / 系统开发岗校招、分行综合岗 / 柜员校招 | [6 篇](https://mianjingku.com/gongsi/hsbank) |
| [网商银行](companies/mybank.md) | Java 后端 / 应用开发实习生（暑期实习 / 实习提前批）实习、测试开发实习生（暑期实习）实习、产品 / 产品运营实习生（暑期实习）实习、前端开发实习生（暑期实习）实习 | [17 篇](https://mianjingku.com/gongsi/mybank) |
| [长沙银行](companies/csbank.md) | IT 校招生（金融产品研发 / 数据分析）校招、分支行校招生 / 管培生校招 | [5 篇](https://mianjingku.com/gongsi/csbank) |
| [上海农商银行](companies/srcb.md) | Fintech 培训生（软件开发 / 数字产品等方向）校招、综合 / 经济金融岗校招 | [8 篇](https://mianjingku.com/gongsi/srcb) |
| [广州农商银行](companies/grcb.md) | IT 生 / IT 定向培训生校招 | [3 篇](https://mianjingku.com/gongsi/grcb) |
| [深圳农商银行](companies/szrcb.md) | 信息科技 · 应用开发方向校招、专业储备岗 / 柜面操作岗校招、研发产品经理（信息技术部）校招 | [17 篇](https://mianjingku.com/gongsi/szrcb) |
| [重庆农商银行](companies/cqrcb.md) | 科技信息岗 / 软件开发（暑期实习）实习 | [3 篇](https://mianjingku.com/gongsi/cqrcb) |
| [北京农商银行](companies/bjrcb.md) | 综合岗（青苗计划 / 菁英计划等）校招、金融科技岗（总行科技）校招 | [5 篇](https://mianjingku.com/gongsi/bjrcb) |
| [顺德农商银行](companies/sdrcb.md) | 信息科技岗 / 科技岗（春招）校招 | [2 篇](https://mianjingku.com/gongsi/sdrcb) |
| [珠海农商银行](companies/zhrcb.md) | 金融科技岗（校招）校招 | [2 篇](https://mianjingku.com/gongsi/zhrcb) |
| [浙江农商联合银行（浙江农信）](companies/zjrcu.md) | 信息科技岗 / Java 开发（校招）校招 | [5 篇](https://mianjingku.com/gongsi/zjrcu) |
| [泰隆银行](companies/tlbank.md) | IT 菁英人才（Java 后端 / 前端 / 测试 / AI 应用开发）校招、IT 方向暑期实习（超级实习生）实习、客户经理 / 营销方向培训生（菁鲤计划）校招 | [25 篇](https://mianjingku.com/gongsi/tlbank) |
| [天津银行](companies/tjbank.md) | 综合岗 / 总行管培生（校招）校招、总行信息科技岗（校招）校招 | [4 篇](https://mianjingku.com/gongsi/tjbank) |
| [东莞银行](companies/dgbank.md) | 金融业务培训生 / 培训生（校招）校招 | [3 篇](https://mianjingku.com/gongsi/dgbank) |
| [厦门银行](companies/xmbank.md) | 科技岗 / Java 后端（校招）校招 | [2 篇](https://mianjingku.com/gongsi/xmbank) |
| [苏商银行（原苏宁银行）](companies/sushang-bank.md) | 金融科技岗 / Java 开发（校招）校招 | [3 篇](https://mianjingku.com/gongsi/sushang-bank) |
| [苏州银行](companies/suzhou-bank.md) | 信息科技 / 金融科技岗校招 | [3 篇](https://mianjingku.com/gongsi/suzhou-bank) |
| [广州银行](companies/gzbank.md) | 总行运维岗 / 信用卡中心 Java 开发校招 | [3 篇](https://mianjingku.com/gongsi/gzbank) |
| [泰康保险](companies/taikang.md) | 软件开发 / 信息技术岗（泰康资产、泰康人寿总部及分公司）校招、后端开发实习（泰康在线）实习 | [5 篇](https://mianjingku.com/gongsi/taikang) |
| [众安保险](companies/zhongan.md) | 后端开发暑期实习 / 日常实习 / 实习转正实习、Java 后端 / 全栈开发（车险、保险中台、开发平台等）校招、测试开发 / 软件测试实习（众安保险、众安信科）实习、前端开发（技术研发中心等）校招、前端开发实习（暑期实习 / 众安信科）实习、产品经理 / 产品运营 / 需求分析（校招）校招、产品经理 / 产品运营实习实习、数据开发 / 数仓实习实习 等 9 个岗位 | [68 篇](https://mianjingku.com/gongsi/zhongan) |
| [国信证券](companies/guosen.md) | 投行（股权承做、储备投行顾问）校招 | [3 篇](https://mianjingku.com/gongsi/guosen) |
| [申万宏源](companies/swhy.md) | 投行业务岗（股权、债券承做）校招、风险管理 / 合规岗校招、行业研究实习生（研究所各组 / 行研训练营）实习 | [7 篇](https://mianjingku.com/gongsi/swhy) |
| [中国银河证券](companies/chinastock.md) | 分支机构客户经理 / 综合岗校招、投行校招 | [4 篇](https://mianjingku.com/gongsi/chinastock) |
| [海通证券](companies/htsec.md) | 投行 / 债券承做实习生实习、投行 / 债券融资校招、行业研究 / 卖方分析师校招 | [8 篇](https://mianjingku.com/gongsi/htsec) |
| [易方达基金](companies/efund.md) | 互联网渠道运营实习生实习、行业研究 / 投研支持校招 | [4 篇](https://mianjingku.com/gongsi/efund) |
| [南方基金](companies/nffund.md) | 系统研发 / 平台研发 / AI 应用开发（信息技术）校招、系统研发暑期实习（信息技术）实习 | [17 篇](https://mianjingku.com/gongsi/nffund) |
| [建信金科](companies/ccb-fintech.md) | 软件开发工程师（Java 后端 / 各事业群研发）校招、前端开发工程师校招、数据分析 / 数据建模分析师校招、测试开发 / 研发岗（测试方向）校招、产品经理 / 需求分析校招 | [42 篇](https://mianjingku.com/gongsi/ccb-fintech) |
| [工银科技](companies/icbc-tech.md) | 软件研发（科技菁英）校招 | [2 篇](https://mianjingku.com/gongsi/icbc-tech) |
| [中银金科](companies/boc-fintech.md) | 信息科技岗（软件开发 / 前端）校招、信息科技岗暑期实习实习、经营职能岗校招 | [22 篇](https://mianjingku.com/gongsi/boc-fintech) |
| [交银金科](companies/bocom-fintech.md) | 科技岗（软件开发 / AI 算法）校招 | [2 篇](https://mianjingku.com/gongsi/bocom-fintech) |
| [中国太平](companies/cntaiping.md) | 综合管理 / 核保 / 市场营销（太平集团、人寿、财险）校招、信息技术 / 软件开发（太平金科、太平财险省分公司）校招 | [5 篇](https://mianjingku.com/gongsi/cntaiping) |
| [厦门国际银行](companies/xib.md) | 青年银行家 / 市场营销（对公客户经理方向，校招）校招 | [2 篇](https://mianjingku.com/gongsi/xib) |
| [中原银行](companies/zybank.md) | 金融科技岗（软件开发 / 测试，校招）校招、科技岗暑期实习（总行科技 / 前端 / C++）实习、AI 面试（校招，岗位通用）校招 | [10 篇](https://mianjingku.com/gongsi/zybank) |
| [九江银行](companies/jjccb.md) | 金融科技岗（校招）校招 | [2 篇](https://mianjingku.com/gongsi/jjccb) |
| [中欧基金](companies/zofund.md) | 系统开发 / Java 后端（校招）校招 | [2 篇](https://mianjingku.com/gongsi/zofund) |
| [中信期货](companies/citic-futures.md) | 分公司管培 / 中后台综合岗（校招）校招 | [3 篇](https://mianjingku.com/gongsi/citic-futures) |
| [新网银行](companies/xwbank.md) | 金融科技岗（Java 开发，校招）校招 | [2 篇](https://mianjingku.com/gongsi/xwbank) |
| [度小满](companies/duxiaoman.md) | 后端开发校招、数据开发校招、测试开发校招、测试开发实习、风控校招、后端开发实习、算法工程师校招、运营校招 | [29 篇](https://mianjingku.com/gongsi/duxiaoman) |
| [招联金融](companies/zhaolian.md) | 后端开发校招、后端开发实习、前端开发校招、风险管理 / 风控策略岗校招、测试开发校招、产品经理校招、前端开发实习、数据开发校招 | [27 篇](https://mianjingku.com/gongsi/zhaolian) |
| [信也科技](companies/xinye.md) | 后端开发校招、前端开发校招、运营校招、后端开发实习、前端开发实习 | [16 篇](https://mianjingku.com/gongsi/xinye) |
| [汇丰科技](companies/hsbc-tech.md) | 软件开发实习（Engineer / 后端 / 运维）实习、软件开发（Engineer / 后端开发）校招 | [16 篇](https://mianjingku.com/gongsi/hsbc-tech) |
| [汇丰银行](companies/hsbc.md) | 综合岗（客户经理 / 客户拓展 / 业务岗）校招 | [4 篇](https://mianjingku.com/gongsi/hsbc) |
| [摩根士丹利](companies/morgan-stanley.md) | 技术岗实习（Technology Summer Analyst / 信息技术部）实习 | [10 篇](https://mianjingku.com/gongsi/morgan-stanley) |
| [花旗金融信息服务](companies/citi-fis.md) | 软件开发（Java 后端 / 前端 / 应用开发）校招、软件开发实习（含 ICG 后端 / Java）实习 | [22 篇](https://mianjingku.com/gongsi/citi-fis) |
| [渣打银行](companies/standard-chartered.md) | 管培生（国际管培生 / 业务培训生项目）校招 | [4 篇](https://mianjingku.com/gongsi/standard-chartered) |
| [瑞银](companies/ubs.md) | 金融科技 / 技术岗实习（含金融科技学徒）实习 | [2 篇](https://mianjingku.com/gongsi/ubs) |
| [马上消费金融](companies/mashang.md) | 后端开发校招 | [2 篇](https://mianjingku.com/gongsi/mashang) |
| [奇富科技](companies/qifu.md) | 算法工程师实习 | [2 篇](https://mianjingku.com/gongsi/qifu) |
| [浙商证券](companies/zszq.md) | 行业研究 / 卖方分析师校招 | [3 篇](https://mianjingku.com/gongsi/zszq) |
| [东吴证券](companies/dwzq.md) | 数据分析 / 业务研究实习生实习 | [2 篇](https://mianjingku.com/gongsi/dwzq) |
| [天风证券](companies/tfzq.md) | 行业研究 / 卖方研究员校招 | [2 篇](https://mianjingku.com/gongsi/tfzq) |
| [万得（Wind）](companies/wind.md) | 后端开发校招、前端开发校招 | [5 篇](https://mianjingku.com/gongsi/wind) |
| [兴业证券](companies/xyzq.md) | 行业研究 / 衍生品投研实习生实习 | [2 篇](https://mianjingku.com/gongsi/xyzq) |

## 央国企

| 公司 | 覆盖岗位（节选） | 面经 |
| --- | --- | --- |
| [国家电网](companies/sgcc.md) | 软件开发 / 计算机类（南瑞、信产等直属单位）校招、信息通信校招、电气工程校招、财务校招、嵌入式开发（南瑞等直属单位）校招、硬件研发（FPGA / 嵌入式，南瑞等直属单位）校招 | [41 篇](https://mianjingku.com/gongsi/sgcc) |
| [南方电网](companies/csg.md) | 信息通信校招、综合管理类（人力资源 / 经营管理 / 财经）校招、电气工程（含供电局、储能公司面谈）校招 | [40 篇](https://mianjingku.com/gongsi/csg) |
| [中国移动](companies/china-mobile.md) | 软件开发校招、综合岗（省市 / 区县公司，含 AI 面试）校招、市场营销校招、暑期实习（省市公司，技术与综合类）实习、算法 / AI 开发（研究院、专业公司、省公司）校招、信息通信（网络运营 / 网络安全 / 无线通信）校招 | [60 篇](https://mianjingku.com/gongsi/china-mobile) |
| [中国电信](companies/china-telecom.md) | 软件开发校招、云网 / 网络运维 / 网络安全校招、测试开发（天翼云）校招、产品经理 / 售前技术支持（省公司 / 天翼云）校招、技术类实习（后端 / 数据 / 大模型算法）实习、算法工程师（AI / 大数据）校招、硬件工程师（天翼云等）校招 | [64 篇](https://mianjingku.com/gongsi/china-telecom) |
| [中国石化](companies/sinopec.md) | 工程管理校招、软件开发 / 信息技术岗（含石化盈科）校招 | [15 篇](https://mianjingku.com/gongsi/sinopec) |
| [中国建筑](companies/cscec.md) | 工程管理校招、综合管理岗（行政 / 人力 / 法务 / 投资等职能岗）校招、工程管理实习（中建国际等）实习、软件开发 / 算法（中建电商等科技子公司）校招 | [19 篇](https://mianjingku.com/gongsi/cscec) |
| [中国烟草](companies/tobacco.md) | 财务校招、综合 / 技术岗（上海烟草、安徽中烟等）校招 | [7 篇](https://mianjingku.com/gongsi/tobacco) |
| [中国中铁](companies/crec.md) | 软件开发（中铁下属子公司）校招、研发工程师校招 | [4 篇](https://mianjingku.com/gongsi/crec) |
| [中国电建](companies/powerchina.md) | 工程技术与管理校招 | [5 篇](https://mianjingku.com/gongsi/powerchina) |
| [中国联通](companies/china-unicom.md) | 软件开发校招、综合岗（省市分公司，含管培生、客户经理、市场、解决方案）校招、运营（数据运营 / 政企运营 / 网络数字运营 / 供应链运营）校招、产品经理（省分公司 / 联通数科）校招、算法工程师（AI 算法 / 数据建模）校招、软件开发实习（Java / 前端）实习、数据分析（大数据分析 / 数据类岗位）校招、信息通信（网络优化 / 承载网维护 / 信息安全）校招 等 9 个岗位 | [74 篇](https://mianjingku.com/gongsi/china-unicom) |
| [中国航天科技](companies/casc.md) | 研发工程师校招、软件开发 / 软件测试（九院、五院等下属单位）校招 | [15 篇](https://mianjingku.com/gongsi/casc) |
| [中国航天科工](companies/casic.md) | 软件开发（前端 / Java / IT 岗，二院、三江等院所）校招、研发工程师（结构 / 硬件 / 控制与总体 / 嵌入式，各院所）校招 | [13 篇](https://mianjingku.com/gongsi/casic) |
| [中国兵器工业](companies/norinco.md) | 研发工程师（研究所嵌入式 / 结构与热仿真）校招 | [2 篇](https://mianjingku.com/gongsi/norinco) |
| [中国航空工业](companies/avic.md) | 研发工程师校招 | [14 篇](https://mianjingku.com/gongsi/avic) |
| [中国石油](companies/cnpc.md) | 工程技术与管理校招、财务岗（含销售公司财务）校招 | [7 篇](https://mianjingku.com/gongsi/cnpc) |
| [国家能源集团](companies/chn-energy.md) | 信息技术岗（软件 / 数据 / 运维）校招、财务岗校招、电气工程（含机电类）校招 | [8 篇](https://mianjingku.com/gongsi/chn-energy) |
| [中国铁建](companies/crcc.md) | 研发 / 技术岗（铁建重工等，含材料、软件、信息安全方向）校招、工程技术岗（机电工程师、物资设备等）校招、机械工程（铁建重工机械工程师）校招 | [7 篇](https://mianjingku.com/gongsi/crcc) |
| [中国交建](companies/cccc.md) | 软件开发 / 信息化校招 | [2 篇](https://mianjingku.com/gongsi/cccc) |
| [中国中冶](companies/mcc.md) | 后端开发校招、研发 / 技术岗（中冶赛迪、中冶南方等设计院：工艺、自动化、算法）校招 | [9 篇](https://mianjingku.com/gongsi/mcc) |
| [中国能建](companies/ceec.md) | 机械设计 / 机械工程师校招 | [2 篇](https://mianjingku.com/gongsi/ceec) |
| [中国广核](companies/cgn.md) | 计算机类（数字化 / 信息技术）校招、机械 / 结构类技术岗校招、技术类统招（未分专业）校招、电气 / 自动化类技术岗校招、财务岗校招 | [28 篇](https://mianjingku.com/gongsi/cgn) |
| [中国华电](companies/huadian.md) | 软件开发 / 测试（含国电南自、电科院）校招、嵌入式开发（国电南自）校招、硬件工程师（国电南自）校招 | [9 篇](https://mianjingku.com/gongsi/huadian) |
| [国家电投](companies/spic.md) | 机械类技术岗（核电运维 / 核电设计院）校招 | [2 篇](https://mianjingku.com/gongsi/spic) |
| [中核集团](companies/cnnc.md) | 机械 / 材料类技术岗校招、软件开发 / 信息安全校招、电气 / 自动化等核电统招岗校招 | [16 篇](https://mianjingku.com/gongsi/cnnc) |
| [中远海运](companies/cosco.md) | 综合管理 / 轮岗岗位校招 | [2 篇](https://mianjingku.com/gongsi/cosco) |
| [中国中车](companies/crrc.md) | 研发工程师（电机 / 电气 / 硬件 / 嵌入式 / 软件）校招、机械工程师校招 | [19 篇](https://mianjingku.com/gongsi/crrc) |
| [中国宝武](companies/baowu.md) | 软件开发 / 信息化校招 | [3 篇](https://mianjingku.com/gongsi/baowu) |
| [中国船舶](companies/cssc.md) | 硬件工程师（含 FPGA）校招、嵌入式 / 软件开发校招、机械 / 结构设计校招 | [19 篇](https://mianjingku.com/gongsi/cssc) |
| [华润集团](companies/cr.md) | 管培生 / 营销与职能（华润置地、万象生活、华润万家）校招、金融科技岗（华润银行）校招 | [13 篇](https://mianjingku.com/gongsi/cr) |
| [中国海油](companies/cnooc.md) | 综合管理 / 审计等职能岗校招 | [2 篇](https://mianjingku.com/gongsi/cnooc) |
| [三峡集团](companies/ctg.md) | 职能岗（人力资源 / 审计 / 会计等）校招 | [2 篇](https://mianjingku.com/gongsi/ctg) |
| [中国电科](companies/cetc.md) | 软件开发（C / C++ / Java / 前端，含 28 所、金仓等）校招、硬件工程师（含电源 / 射频 / FPGA / 模拟芯片）校招、研发工程师（雷达 / 信号 / 算法）校招、机械 / 结构 / 工艺工程师校招、嵌入式开发实习生实习 | [33 篇](https://mianjingku.com/gongsi/cetc) |
| [中国航发](companies/aecc.md) | 机械 / 工艺类校招 | [3 篇](https://mianjingku.com/gongsi/aecc) |
| [中国邮政](companies/chinapost.md) | 综合岗（金融业务 / 物流 / 分公司）校招、信息技术 / 计算机及应用校招 | [5 篇](https://mianjingku.com/gongsi/chinapost) |
| [招商局集团](companies/cmhk.md) | 管培生 / 职能与技术岗（招商蛇口）校招 | [10 篇](https://mianjingku.com/gongsi/cmhk) |
| [保利发展](companies/poly.md) | 财务（地产总部及下属物业财务岗）校招 | [2 篇](https://mianjingku.com/gongsi/poly) |
| [国电南瑞（南瑞继保）](companies/nari.md) | 电气工程（电气 / 继电保护项目工程师）校招 | [2 篇](https://mianjingku.com/gongsi/nari) |

## 快消与消费品牌

| 公司 | 覆盖岗位（节选） | 面经 |
| --- | --- | --- |
| [宝洁](companies/pg.md) | 产品供应部（供应链管理）校招、财务与会计（FA）校招、客户生意发展（CBD）校招、市场部（品牌管理）校招、管培生校招、人力资源（HRM）校招、IT 部（IT Manager）校招、产品供应部（供应链管理）实习 等 9 个岗位 | [94 篇](https://mianjingku.com/gongsi/pg) |
| [联合利华](companies/unilever.md) | 客户发展部（销售管培）校招、管培生（UFLP）校招、市场部实习生（品牌 Marketing）实习、财务（校招）校招 | [24 篇](https://mianjingku.com/gongsi/unilever) |
| [欧莱雅](companies/loreal.md) | 管培生（MT，含零售 / 数字营销 / 运营供应链方向）校招、市场营销（Marketing）实习、电商运营（含欧莱雅百库）校招、市场营销（Marketing，校招）校招、供应链暑期实习（生产 / 采购 / 物流等）实习、研发（R&I 研发管培生）校招 | [23 篇](https://mianjingku.com/gongsi/loreal) |
| [雀巢](companies/nestle.md) | 管培生与校招（销售 / 市场 / IT / 徐福记电商等）校招、市场营销实习生实习、销售实习生（日常 / 暑期）实习 | [16 篇](https://mianjingku.com/gongsi/nestle) |
| [玛氏](companies/mars.md) | 管培生校招、销售（雏鹰计划）校招 | [6 篇](https://mianjingku.com/gongsi/mars) |
| [百事](companies/pepsico.md) | 管培生校招 | [2 篇](https://mianjingku.com/gongsi/pepsico) |
| [亿滋](companies/mondelez.md) | 管培生校招 | [7 篇](https://mianjingku.com/gongsi/mondelez) |
| [伊利](companies/yili.md) | 市场培训生（品牌营销）校招、电商管培生（电商运营）校招、销售培训生 / 销售校招 | [13 篇](https://mianjingku.com/gongsi/yili) |
| [蒙牛](companies/mengniu.md) | 财务管培生校招、销售管培生校招、市场管培生校招 | [20 篇](https://mianjingku.com/gongsi/mengniu) |
| [农夫山泉](companies/nongfu.md) | 销售管培生（含养生堂方向）校招、市场专员校招 | [12 篇](https://mianjingku.com/gongsi/nongfu) |
| [海天味业](companies/haitian.md) | 信息智能类（软件开发 / 算法与数据）校招、业务类校招（电商运营 / 采购 / 物流 / 供应链等）校招 | [6 篇](https://mianjingku.com/gongsi/haitian) |
| [安踏](companies/anta.md) | 商品运营 / 商品管理（含斐乐）校招、零售 / 电商管培生校招、供应链（采购 / 物流）校招、财务与财务管培生校招 | [14 篇](https://mianjingku.com/gongsi/anta) |
| [泡泡玛特](companies/popmart.md) | 游戏客户端开发（Unity）校招 | [2 篇](https://mianjingku.com/gongsi/popmart) |
| [瑞幸咖啡](companies/luckin.md) | 前端开发校招、Java 后端开发校招、运营管培生 / 储备店长校招、测试开发（厦门）校招 | [23 篇](https://mianjingku.com/gongsi/luckin) |
| [百威亚太](companies/budweiser.md) | 销售管培生（红星计划）校招 | [7 篇](https://mianjingku.com/gongsi/budweiser) |
| [可口可乐](companies/cocacola.md) | 管培生（校招）校招、市场部 / 市场管培生校招、销售 / 业务代表（校招）校招 | [6 篇](https://mianjingku.com/gongsi/cocacola) |
| [达能](companies/danone.md) | 管培生校招、销售 / 销售管培生校招 | [7 篇](https://mianjingku.com/gongsi/danone) |
| [元气森林](companies/genki.md) | 产品经理（营销产品 / 供应链产品）校招、后端开发实习生（Java）实习、品牌营销 / 用户运营实习生实习 | [7 篇](https://mianjingku.com/gongsi/genki) |
| [名创优品](companies/miniso.md) | 管培生（黑马工程 / 创优生）校招、数据平台工程师 / 数据开发校招 | [9 篇](https://mianjingku.com/gongsi/miniso) |
| [强生消费品](companies/jnj-consumer.md) | 消费品商业管理培训生（市场 / 销售方向）校招 | [4 篇](https://mianjingku.com/gongsi/jnj-consumer) |
| [百胜中国](companies/yumchina.md) | 开发实习生（Java / AI 应用 / 数据开发）实习、管培生（运营 / 物流）校招、软件开发（Java 后端）校招 | [7 篇](https://mianjingku.com/gongsi/yumchina) |
| [立白](companies/liby.md) | 市场 / 品牌管理 / 营销策划校招、电商运营校招、销售管培生 / 海外销售校招、财务 / 会计校招、管培生（综合 / 市场部）校招、软件开发（Java）校招 | [16 篇](https://mianjingku.com/gongsi/liby) |
| [蓝月亮](companies/bluemoon.md) | 市场 / 传播策划校招、人力资源校招、销售管培生 / 销售储备干部校招、IT 技术 / 数据岗校招 | [12 篇](https://mianjingku.com/gongsi/bluemoon) |
| [麦当劳中国](companies/mcdonalds.md) | 测试开发实习生实习、前端开发校招、IT 暑期实习（Java 开发）实习 | [6 篇](https://mianjingku.com/gongsi/mcdonalds) |
| [珀莱雅](companies/proya.md) | 市场营销与达人推广（品牌产品营销 / KOL 达人运营）校招 | [3 篇](https://mianjingku.com/gongsi/proya) |
| [洽洽食品](companies/qiaqia.md) | 信息技术与信息管理岗（IT / 产品需求）校招 | [2 篇](https://mianjingku.com/gongsi/qiaqia) |
| [三只松鼠](companies/3squirrels.md) | 电商运营管培生（含新媒体与品牌运营）校招、分销与零售管培生校招 | [5 篇](https://mianjingku.com/gongsi/3squirrels) |
| [贝泰妮（薇诺娜）](companies/botanee.md) | 市场营销与销售管培生校招 | [2 篇](https://mianjingku.com/gongsi/botanee) |
| [波司登](companies/bosideng.md) | 服装设计师校招 | [2 篇](https://mianjingku.com/gongsi/bosideng) |
| [良品铺子](companies/bestore.md) | 门店储备区域管理（零售管培生）校招、电商运营校招 | [5 篇](https://mianjingku.com/gongsi/bestore) |

## 四大会计师事务所

| 公司 | 覆盖岗位（节选） | 面经 |
| --- | --- | --- |
| [德勤](companies/deloitte.md) | 审计校招、咨询（管理 / 财务 / 风险咨询）校招、咨询实习生（风险 / 企业咨询 / 科技与转型）实习、税务与商务咨询（Tax）校招、软件开发（前端 / Java 后端）校招、审计实习生（含审计数据分析）实习 | [62 篇](https://mianjingku.com/gongsi/deloitte) |
| [普华永道](companies/pwc.md) | 审计校招、审计实习生（暑期 / 寒假）实习、税务校招 | [31 篇](https://mianjingku.com/gongsi/pwc) |
| [安永](companies/ey.md) | 审计校招、审计 / 财务实习生（寒假 / 暑期）实习、咨询（科技 / 可持续发展 / 战略咨询）校招 | [36 篇](https://mianjingku.com/gongsi/ey) |
| [毕马威](companies/kpmg.md) | 审计校招、财务咨询实习生（交易咨询 / 估值与建模）实习、审计实习生实习、税务校招、咨询校招 | [39 篇](https://mianjingku.com/gongsi/kpmg) |
| [贝恩](companies/bain.md) | 咨询实习（PTA 兼职助理）实习 | [2 篇](https://mianjingku.com/gongsi/bain) |
| [汉得信息](companies/hand.md) | IT 咨询顾问（财务 / HR / 数字化营销 / 产品等方向）校招 | [6 篇](https://mianjingku.com/gongsi/hand) |

## 制造与新能源

| 公司 | 覆盖岗位（节选） | 面经 |
| --- | --- | --- |
| [比亚迪](companies/byd.md) | 研发工程师校招、软件开发（Java / C++ / 前端 / 安卓等）校招、测试开发 / 测评工程师校招 | [38 篇](https://mianjingku.com/gongsi/byd) |
| [宁德时代](companies/catl.md) | 研发工程师校招、软件开发校招、软件开发实习（Java 后端 / 平台开发）实习、材料与电芯工艺（材料研发 / 电芯开发 / 材料应用）校招 | [29 篇](https://mianjingku.com/gongsi/catl) |
| [美的](companies/midea.md) | 软件开发（Java 后端 / 前端，含库卡等子公司）校招、研发工程师校招、结构开发 / 设备管理等工程类实习（暑期实习“美少年”）实习、软件开发实习（后端 / 电控软件 / 空调软开 / 大模型应用）实习、管培生（营销方向为主）校招、财务（财务管理 / 制造成本管理）校招、供应链（采购 / 供应链管理 / 工业工程）校招、机械工程（机械结构 / 固体仿真技术）校招 等 10 个岗位 | [45 篇](https://mianjingku.com/gongsi/midea) |
| [海尔](companies/haier.md) | 研发工程师（含 GEDP、MEDP、智领生）校招、市场营销 / 营销管理 / 市场服务管理（海尔智家）校招、软件开发（Java 后端 / Agent，含卡奥斯、海尔消费金融等）校招、嵌入式软件 / 硬件开发（海尔智家）校招、电商运营（海尔智家国内电商）校招、财务（财务管理 / 会计）校招、机械工程（机械结构开发 / 制冷设备结构）校招 | [62 篇](https://mianjingku.com/gongsi/haier) |
| [理想汽车](companies/li-auto.md) | 软件开发校招、嵌入式软件（平台软件 / 单片机 / 自研芯片）校招、嵌入式软件开发实习（电机控制 / 底层驱动）实习、软件开发实习（前端 / Java 后端）实习、算法工程师（深度学习 / 模型部署优化）校招 | [20 篇](https://mianjingku.com/gongsi/li-auto) |
| [蔚来](companies/nio.md) | 研发工程师（硬件 / 机械 / 整车 / 数据驱动算法）校招、嵌入式软件开发校招、软件开发（全栈 / 客户端 / 数据开发 / 测试）校招、软件开发实习（全栈 / 前端 / 后端 / 大模型工具链）实习、测试开发实习（软件测试 / 测开 / 测试运维）实习 | [33 篇](https://mianjingku.com/gongsi/nio) |
| [小鹏汽车](companies/xpeng.md) | 软件开发校招、测试开发（自动驾驶测试 / 软件测试 / 机器人测试）校招、嵌入式软件（培训生 / 车载 MCU / Linux 驱动）校招、算法工程师（大模型 / NLP / 端侧 Agent）校招、软件开发实习（全栈 / Agent 开发 / AI Infra / Java）实习、机械工程（电机 / 电驱结构、机器人结构、工艺）校招、算法实习（大模型 / 自动驾驶感知 / 机器人控制）实习、产品经理（产品培训生 / 数字化产品）校招 等 10 个岗位 | [83 篇](https://mianjingku.com/gongsi/xpeng) |
| [吉利](companies/geely.md) | 软件开发（Java 后端 / 智能驾驶软件 / 测试开发 / 大数据）校招、研发工程师（整车 / 新能源）校招、嵌入式软件开发（MCU / 汽车电子，含极氪）校招 | [13 篇](https://mianjingku.com/gongsi/geely) |
| [格力电器](companies/gree.md) | 电控软件设计校招、结构设计校招、电气工程（电控硬件设计 / 电源与控制电路）校招、硬件工程师（电控硬件）校招 | [19 篇](https://mianjingku.com/gongsi/gree) |
| [三一重工](companies/sany.md) | 机械工程师校招、软件工程师（Java 方向）校招 | [18 篇](https://mianjingku.com/gongsi/sany) |
| [长城汽车](companies/gwm.md) | 软件开发校招、机械工程师（工艺 / 发动机）校招 | [5 篇](https://mianjingku.com/gongsi/gwm) |
| [上汽集团](companies/saic.md) | 研发工程师（整车 / 底盘 / 硬件 / 嵌入式）校招、研发类暑期实习（上汽通用五菱 / 上汽通用）实习、采购与供应链（采购 / 商务储备生 / 供应商管理）校招 | [22 篇](https://mianjingku.com/gongsi/saic) |
| [广汽集团](companies/gac.md) | 校招储备生（广汽丰田 · 不定岗）校招 | [8 篇](https://mianjingku.com/gongsi/gac) |
| [长安汽车](companies/changan.md) | 机械 / 车辆工程（工艺、仿真、热管理、三电与动力电池等）校招、软件开发（含嵌入式软件）校招、技术研发类（本部综合面 / 课题面，含信息安全、智驾安全等）校招、硬件工程师（电路 / 控制器 / 驱动）校招 | [32 篇](https://mianjingku.com/gongsi/changan) |
| [东风汽车](companies/dongfeng.md) | 整车 / 车身 / 底盘 / 制造技术校招、嵌入式 / 智驾软件（岚图）校招、软件开发 / 软件测试 / 数字化 / 技术信息校招、研发岗（人才计划 / 岚图）校招、品牌传播 / 新媒体运营（岚图）校招、数据分析 / 运营分析（岚图）校招、用户体验产品 / 智能座舱用户研究（岚图）校招 | [32 篇](https://mianjingku.com/gongsi/dongfeng) |
| [中国一汽](companies/faw.md) | 研发岗（电气 / 软件 / 算法）校招、机械 / 工艺工程师校招 | [12 篇](https://mianjingku.com/gongsi/faw) |
| [零跑汽车](companies/leapmotor.md) | 机械工程（结构 / 电控结构 / NVH 性能）校招、算法工程师（智驾预测 / 规控与控制 / 感知）校招、嵌入式软件开发（MCU / 驱动 / AUTOSAR / 电驱软件）校招、软件开发（C++ / 数据开发 / 测试）校招、算法实习（控制算法 / 大模型 / 标定算法）实习、硬件工程师（电源 / 电控硬件 / 硬件测试）校招 | [30 篇](https://mianjingku.com/gongsi/leapmotor) |
| [赛力斯](companies/seres.md) | 研发工程师（嵌入式 / 硬件 / 智驾与整车测试 / 车灯设计 / 机器人）校招、机械工程（车身 / 底盘 / 总装装备 / CAE）校招、产品经理（汽车生态 / 车载产品 / 智驾产品）校招 | [16 篇](https://mianjingku.com/gongsi/seres) |
| [汇川技术](companies/inovance.md) | 软件开发（Java 后端 / IT 开发 / 全栈 / AI 应用）校招、嵌入式开发（嵌入式软件 / 联合动力 / 嵌入式 Linux）校招、硬件工程师（硬件开发 / 硬件测试 / 联合动力）校招、机械工程（结构设计 / 结构仿真）校招、质量管理（质量 / 可靠性工程师）校招、测试开发（软件测试 / 接口自动化）校招、电气工程（电气设计 / 电机控制算法）校招、软件开发实习（AI 全栈 / Web 后端，可转正）实习 等 9 个岗位 | [34 篇](https://mianjingku.com/gongsi/inovance) |
| [博世](companies/bosch.md) | 嵌入式 / 车载 C++ 软件实习（含 XC 智能驾驶与控制、AUTOSAR）实习、嵌入式软件开发（含电机控制软件）校招、机械工程（机械设计 / 生产工程师）校招、软件开发（C++ / 智驾软件 / 中间件）校招、软件开发实习（Java 后端 / 功能安全 AI 开发 / 车载网络安全）实习、研发工程师（自动化工程师）校招 | [19 篇](https://mianjingku.com/gongsi/bosch) |
| [奇瑞汽车](companies/chery.md) | 机械工程（结构 / 汽车设计）校招、软件开发（车载测试 / 嵌入式实时系统）校招、研发工程师（融合定位 / 机器人控制 / 悬架开发）校招 | [9 篇](https://mianjingku.com/gongsi/chery) |
| [特斯拉](companies/tesla.md) | 软件开发实习（后端 / C++ / Python / 嵌入式）实习、软件开发工程师（后端 / C++ / .NET）校招、特斯拉顾问（门店销售，校招实习转正）校招、物流系统工程师校招 | [13 篇](https://mianjingku.com/gongsi/tesla) |
| [徐工集团](companies/xcmg.md) | 机械工程（结构设计 / 仿真 / 工艺 / 农机研发）校招、软件开发（Java / 前端 / 嵌入式软件）校招 | [11 篇](https://mianjingku.com/gongsi/xcmg) |
| [潍柴动力](companies/weichai.md) | 机械类（发动机产品设计 / 仿真 / 测试 / 液压）校招、硬件开发校招、软件开发校招 | [13 篇](https://mianjingku.com/gongsi/weichai) |
| [联合汽车电子](companies/uaes.md) | 嵌入式软件开发校招、硬件开发校招 | [8 篇](https://mianjingku.com/gongsi/uaes) |
| [大陆集团](companies/continental.md) | 机械设计工程师社招 | [2 篇](https://mianjingku.com/gongsi/continental) |
| [万华化学](companies/wanhua.md) | 化工设备工程师校招、化工研发与技术（助理研发 / 化学研发）校招、软件开发（IT 工程师）校招 | [8 篇](https://mianjingku.com/gongsi/wanhua) |
| [阳光电源](companies/sungrow.md) | 电气工程（电力电子硬件 / 电源研发）校招、机械工程（结构设计 / 热设计工程师）校招、嵌入式开发（嵌入式 / 电力电子软件工程师）校招、硬件工程师（电力电子硬件方向）校招 | [10 篇](https://mianjingku.com/gongsi/sungrow) |
| [远景能源](companies/envision.md) | 电气工程（电气控制 / 产线设备自动化）校招、机械工程（机械结构 / 结构与仿真工程师）校招 | [5 篇](https://mianjingku.com/gongsi/envision) |
| [隆基绿能](companies/longi.md) | 材料与工艺（材料 / 光伏电池工程师）校招、电气工程（清洁能源电气 / 机电工程师）校招 | [4 篇](https://mianjingku.com/gongsi/longi) |
| [公牛集团](companies/bull.md) | 研发工程师（结构设计 / 电子硬件研发）校招 | [2 篇](https://mianjingku.com/gongsi/bull) |
| [施耐德电气](companies/schneider.md) | 机械工程（低压电器 / 电机结构机械设计）校招、电气工程（电力电子硬件 / 电气工程师）校招 | [7 篇](https://mianjingku.com/gongsi/schneider) |
| [中联重科](companies/zoomlion.md) | 机械工程（机械结构 / CAE 仿真工程师）校招 | [3 篇](https://mianjingku.com/gongsi/zoomlion) |
| [龙湖集团](companies/longfor.md) | 工程管理（仕官生工程 / 成本招采 / 品控管理）校招 | [3 篇](https://mianjingku.com/gongsi/longfor) |
| [金发科技](companies/kingfa.md) | 化工与高分子研发（合成 / 改性研发）校招 | [4 篇](https://mianjingku.com/gongsi/kingfa) |
| [容百科技](companies/ronbay.md) | 化工与正极合成研发（前驱体 / 正极材料 / 固态电解质合成）校招 | [2 篇](https://mianjingku.com/gongsi/ronbay) |
| [经纬恒润](companies/hirain.md) | 测试开发（软件测试 / 硬件测试 / 仿真测试）校招、嵌入式开发（汽车电子嵌入式软件）校招、软件开发（Java / 后端开发工程师）校招、嵌入式开发（嵌入式软件实习生）实习、质量管理（汽车电子 / 高端装备质量管理）校招、质量管理（质量管理实习生）实习 | [15 篇](https://mianjingku.com/gongsi/hirain) |
| [亿纬锂能](companies/eve.md) | 材料与工艺（电芯研发 / 电芯材料开发）校招 | [3 篇](https://mianjingku.com/gongsi/eve) |
| [国轩高科](companies/gotion.md) | 材料与工艺（电池工艺 / 电池研发）校招 | [3 篇](https://mianjingku.com/gongsi/gotion) |
| [欣旺达](companies/sunwoda.md) | 材料与工艺（工艺工程 / 电芯开发）校招、嵌入式开发（嵌入式软件工程师）校招、硬件工程师（电源 / BMS 硬件）校招、机械与结构工程（结构工程师 / 设备工程师）校招、软件开发（Java 后端 / 数据开发）校招 | [14 篇](https://mianjingku.com/gongsi/sunwoda) |
| [宁德新能源（ATL）](companies/atl.md) | 材料与工艺（材料工程师 / 电芯材料研发）校招 | [2 篇](https://mianjingku.com/gongsi/atl) |
| [陶氏化学](companies/dow.md) | 供应链管理（综合供应链管培生 / 采购与供应链）校招、软件开发（信息技术 / 数字化 I/S 实习生）实习 | [4 篇](https://mianjingku.com/gongsi/dow) |
| [特变电工](companies/tbea.md) | 机械工程（机械设计 / 工艺工程师）校招 | [2 篇](https://mianjingku.com/gongsi/tbea) |
| [先导智能](companies/lead-intelligent.md) | 电气工程（电气 / 自动化设计工程师）校招 | [2 篇](https://mianjingku.com/gongsi/lead-intelligent) |
| [德赛西威](companies/desaysv.md) | 机械工程（机械结构 / 产品结构工程师）校招 | [2 篇](https://mianjingku.com/gongsi/desaysv) |
| [ABB](companies/abb.md) | 硬件工程师校招 | [2 篇](https://mianjingku.com/gongsi/abb) |
| [德邦快递](companies/deppon.md) | 海豚计划 / 运营管培生校招 | [3 篇](https://mianjingku.com/gongsi/deppon) |
| [方太](companies/fotile.md) | 市场营销 / 销售岗校招 | [2 篇](https://mianjingku.com/gongsi/fotile) |
| [大族激光](companies/hanslaser.md) | 机械工程（机械设计工程师）校招 | [2 篇](https://mianjingku.com/gongsi/hanslaser) |
| [禾赛科技](companies/hesai.md) | 嵌入式开发（嵌入式软件工程师）校招、嵌入式开发（MCU 嵌入式软件实习生）实习 | [5 篇](https://mianjingku.com/gongsi/hesai) |
| [霍尼韦尔](companies/honeywell.md) | 电气工程（电气工程师）校招 | [2 篇](https://mianjingku.com/gongsi/honeywell) |
| [老板电器](companies/robam.md) | 模具设计与机械工程校招 | [2 篇](https://mianjingku.com/gongsi/robam) |
| [速腾聚创](companies/robosense.md) | 机械工程（机械结构 / 力学仿真工程师）校招 | [4 篇](https://mianjingku.com/gongsi/robosense) |
| [顺丰](companies/sf-express.md) | 供应链解决方案与运营管培生校招 | [3 篇](https://mianjingku.com/gongsi/sf-express) |
| [西门子](companies/siemens.md) | 机械工程（机械设计 / 机械结构工程师）校招、硬件工程师（硬件 / 电路设计方向）校招 | [6 篇](https://mianjingku.com/gongsi/siemens) |
| [中控技术](companies/supcon.md) | 软件开发（C++ / Java 后端 / 自动化软件开发）校招 | [2 篇](https://mianjingku.com/gongsi/supcon) |
| [蜂巢能源](companies/svolt.md) | 机械与结构工程（模组设计 / 热设计工程师）校招 | [2 篇](https://mianjingku.com/gongsi/svolt) |
| [法雷奥](companies/valeo.md) | 嵌入式开发（汽车电子嵌入式软件）校招 | [2 篇](https://mianjingku.com/gongsi/valeo) |

## 半导体与电子

| 公司 | 覆盖岗位（节选） | 面经 |
| --- | --- | --- |
| [中芯国际](companies/smic.md) | 工艺 / 器件 / 设备工程师校招、材料与工艺（工艺工程 PE / 工艺整合 PIE）校招、软件开发校招 | [14 篇](https://mianjingku.com/gongsi/smic) |
| [豪威集团](companies/omnivision.md) | 数字 IC 设计 / 验证校招 | [3 篇](https://mianjingku.com/gongsi/omnivision) |
| [兆易创新](companies/gigadevice.md) | 嵌入式软件校招、IC 设计 / 验证校招 | [14 篇](https://mianjingku.com/gongsi/gigadevice) |
| [汇顶科技](companies/goodix.md) | 数字 / 模拟 IC 设计与验证校招、嵌入式软件校招、硬件工程师校招、算法工程师校招 | [16 篇](https://mianjingku.com/gongsi/goodix) |
| [京东方](companies/boe.md) | 研发 / 产品开发研究员校招、电路设计 / 开发研究员校招、面板工艺与整合（新产品新工艺整合 / 设备与产品工艺）校招、软件开发校招 | [25 篇](https://mianjingku.com/gongsi/boe) |
| [TCL](companies/tcl.md) | C++ / 安卓 / 嵌入式软件开发校招、Java 后端校招、材料与工艺（华星光电面板工艺 / 材料非电子类研发）校招、软件开发实习、硬件工程师校招 | [22 篇](https://mianjingku.com/gongsi/tcl) |
| [立讯精密](companies/luxshare.md) | 硬件 / FPGA / 嵌入式开发校招、后端 / IT 开发校招 | [8 篇](https://mianjingku.com/gongsi/luxshare) |
| [歌尔股份](companies/goertek.md) | 结构研发 / 机械工程师校招、硬件开发校招、软件开发（Android / IT）校招、算法工程师校招 | [18 篇](https://mianjingku.com/gongsi/goertek) |
| [舜宇光学](companies/sunny.md) | 结构设计工程师校招、电子设计工程师校招 | [7 篇](https://mianjingku.com/gongsi/sunny) |
| [联想](companies/lenovo.md) | 测试开发校招、嵌入式 / BIOS 开发校招、后端开发校招、前端开发校招、软件开发实习、算法工程师校招、测试开发实习、后端开发实习 等 9 个岗位 | [45 篇](https://mianjingku.com/gongsi/lenovo) |
| [海康威视](companies/hikvision.md) | Java 后端开发实习、嵌入式软件校招、测试开发校招、嵌入式开发实习、软件开发校招、算法工程师校招、Java 后端开发校招、测试开发实习 等 10 个岗位 | [65 篇](https://mianjingku.com/gongsi/hikvision) |
| [大华股份](companies/dahua.md) | 测试开发校招、前端开发校招、嵌入式软件校招、Java 开发校招、软件开发校招、算法工程师校招、大数据开发校招 | [58 篇](https://mianjingku.com/gongsi/dahua) |
| [地平线](companies/horizon.md) | 自动驾驶算法（感知 / SLAM / 规控，校招）校招、嵌入式软件校招、软件开发 / 编译器 / 评测（暑期实习）实习、应用软件 / 中间件 / 仿真开发（校招）校招 | [21 篇](https://mianjingku.com/gongsi/horizon) |
| [寒武纪](companies/cambricon.md) | 系统软件 / AI 软件开发校招、软件开发（C++ / 驱动）实习、数字 IC 设计 / DFT校招、嵌入式开发校招、芯片设计实习 | [24 篇](https://mianjingku.com/gongsi/cambricon) |
| [海光信息](companies/hygon.md) | 芯片设计校招、软件开发校招、芯片设计实习 | [9 篇](https://mianjingku.com/gongsi/hygon) |
| [长鑫存储](companies/cxmt.md) | 研发工程师校招、材料与工艺（工艺工程 PE / 工艺整合 PIE）校招、芯片设计校招、软件开发校招、软件开发实习 | [21 篇](https://mianjingku.com/gongsi/cxmt) |
| [华勤技术](companies/huaqin.md) | 测试开发校招、硬件工程师校招、嵌入式开发校招、结构工程师校招、嵌入式开发实习、软件测试实习、IT / 数据开发校招 | [21 篇](https://mianjingku.com/gongsi/huaqin) |
| [长江存储](companies/ymtc.md) | 研发工程师校招、工艺与器件材料工程（量测 / 刻蚀制程 / 工艺整合 PIE / 器件可靠性）校招、硬件工程师校招 | [16 篇](https://mianjingku.com/gongsi/ymtc) |
| [紫光展锐](companies/unisoc.md) | 测试开发校招、软件开发校招、芯片设计校招、嵌入式开发校招、硬件工程师校招 | [20 篇](https://mianjingku.com/gongsi/unisoc) |
| [闻泰科技](companies/wingtech.md) | 软件开发校招、硬件工程师校招 | [6 篇](https://mianjingku.com/gongsi/wingtech) |
| [英伟达](companies/nvidia.md) | 软件开发实习（自动驾驶 / AI Infra / 图形等）实习、测试开发 / QA 实习实习、大模型 / AI 开发实习（LLM、CUDA）实习、软件开发工程师（系统 / C++）校招、芯片设计 / 验证 / 硬件工程师校招 | [16 篇](https://mianjingku.com/gongsi/nvidia) |
| [英特尔](companies/intel.md) | 软件工程师（FLEX / 系统软件 / 编译器等）校招、软件开发实习（含 AI 软件）实习 | [9 篇](https://mianjingku.com/gongsi/intel) |
| [高通](companies/qualcomm.md) | 嵌入式软件实习（内核 / 驱动 / Wi-Fi）实习、软件开发实习（端侧 AI / Linux / 机器人）实习、数字 IC / FPGA 实习（设计 / 验证）实习、通信 / 射频研发工程师校招 | [11 篇](https://mianjingku.com/gongsi/qualcomm) |
| [AMD](companies/amd.md) | 软件工程师（性能建模 / 图形开发）校招、软件开发实习（AI 编译器 / Agent 工具）实习 | [4 篇](https://mianjingku.com/gongsi/amd) |
| [联发科](companies/mediatek.md) | 嵌入式 / 通用软件开发工程师校招、嵌入式软件实习实习、数字 IC 设计 / FPGA 工程师校招 | [17 篇](https://mianjingku.com/gongsi/mediatek) |
| [德州仪器](companies/ti.md) | FAE 现场应用工程师 / 硬件校招、技术销售工程师（TSE）校招、技术销售工程师（TSE）暑期实习实习、FAE 现场应用工程师（实习 / 春季）实习 | [11 篇](https://mianjingku.com/gongsi/ti) |
| [恩智浦](companies/nxp.md) | 嵌入式 / 硬件应用（含实习转正）校招 | [2 篇](https://mianjingku.com/gongsi/nxp) |
| [影石创新](companies/insta360.md) | 硬件工程师（硬件开发 / 硬件测试）校招、结构与工艺工程师（机械结构 / 光学结构 / 工艺）校招、软件测试 / 测开实习生实习 | [7 篇](https://mianjingku.com/gongsi/insta360) |
| [追觅科技](companies/dreame.md) | 结构工程师（机械结构设计）校招、硬件工程师校招 | [8 篇](https://mianjingku.com/gongsi/dreame) |
| [石头科技](companies/roborock.md) | 机械结构设计工程师校招 | [4 篇](https://mianjingku.com/gongsi/roborock) |
| [传音控股](companies/transsion.md) | 海外工具 / C 端产品经理校招、硬件工程师（电源硬件 / 手机基带硬件）校招 | [6 篇](https://mianjingku.com/gongsi/transsion) |
| [韶音科技](companies/shokz.md) | 海外市场营销与渠道销售（全球营销管培 / 营销岗）校招、机械结构工程师校招、嵌入式软件工程师校招、测试开发工程师校招 | [13 篇](https://mianjingku.com/gongsi/shokz) |
| [九号公司](companies/ninebot.md) | 海外营销与营销管培生校招 | [2 篇](https://mianjingku.com/gongsi/ninebot) |
| [极米科技](companies/xgimi.md) | 产品运营校招 | [2 篇](https://mianjingku.com/gongsi/xgimi) |
| [优维尔](companies/uwell.md) | 工业设计师（ID 设计）校招 | [2 篇](https://mianjingku.com/gongsi/uwell) |
| [云鲸智能](companies/narwal.md) | 嵌入式软件开发工程师校招 | [2 篇](https://mianjingku.com/gongsi/narwal) |
| [视源股份（CVTE）](companies/cvte.md) | 国内/渠道销售岗校招、测试开发 / 系统测试实习生实习、嵌入式软件工程师校招、应用软件开发工程师校招、测试开发工程师校招 | [15 篇](https://mianjingku.com/gongsi/cvte) |
| [新华三](companies/h3c.md) | 软件开发工程师（C/C++）校招、售前与技术支持工程师校招 | [5 篇](https://mianjingku.com/gongsi/h3c) |
| [九阳](companies/joyoung.md) | 产品推广与销售岗校招、电商运营岗校招 | [4 篇](https://mianjingku.com/gongsi/joyoung) |
| [摩尔线程](companies/mthreads.md) | 系统软件开发工程师（C/C++ / GPU 驱动）校招 | [3 篇](https://mianjingku.com/gongsi/mthreads) |
| [锐捷网络](companies/ruijie.md) | 客户经理 / 销售经理 / 售前工程师校招、软件开发工程师（C/C++ / 嵌入式软件）校招 | [5 篇](https://mianjingku.com/gongsi/ruijie) |
| [添可](companies/tineco.md) | 嵌入式软件工程师校招、人力资源实习生（校招与数据分析）实习 | [4 篇](https://mianjingku.com/gongsi/tineco) |
| [普联技术（TP-Link）](companies/tplink.md) | 嵌入式软件开发工程师校招 | [3 篇](https://mianjingku.com/gongsi/tplink) |
| [超聚变](companies/xfusion.md) | 硬件开发工程师（单板硬件 / 电源方向）校招、政企销售经理（ToB 销售）校招 | [5 篇](https://mianjingku.com/gongsi/xfusion) |

## 医药医疗

| 公司 | 覆盖岗位（节选） | 面经 |
| --- | --- | --- |
| [迈瑞医疗](companies/mindray.md) | 软件开发（C++ 为主，也招 Java）校招、机械开发工程师（结构设计，含精密制造、气路结构）校招、硬件工程师（模拟 / 电源 / 信号链 / 射频 EMC）校招、测试工程师（软件测试）校招、算法工程师（医学信号 / 图像 / 三维重建）校招、嵌入式开发（MCU / FreeRTOS / 系统控制）校招、销售工程师 / 技术支持工程师（营销体系）校招、供应链（采购 / 制造与产品维护）校招 等 10 个岗位 | [81 篇](https://mianjingku.com/gongsi/mindray) |
| [恒瑞医药](companies/hengrui.md) | 医药销售（营销管培 / 医学信息沟通专员）校招、医药市场与准入（产品专员 / 市场准入）校招 | [5 篇](https://mianjingku.com/gongsi/hengrui) |
| [药明康德](companies/wuxi-apptec.md) | 医药研发（化学合成 / 药理 / 蛋白）校招 | [5 篇](https://mianjingku.com/gongsi/wuxi-apptec) |
| [百济神州](companies/beigene.md) | 临床运营（临床协调助理）校招 | [2 篇](https://mianjingku.com/gongsi/beigene) |
| [联影医疗](companies/united-imaging.md) | 软件开发（Java / C++ / 后端，含 CT 事业部、基础架构、联影智能等）校招、硬件工程师（电子硬件 / 高速电路 / 电源与电机驱动 / FPGA）校招、测试开发 / 软件测试（含联影智能）校招、机械工程师（结构 / 传动 / 系统方案）校招、嵌入式软件开发（嵌入式 Linux / 驱动 / MCU 裸机）校招、算法工程师（图像算法 / 物理算法 / 深度学习）校招、前端开发（含武汉、上海基地）校招、产品经理（研发部 / 医疗设备产品线）校招 等 9 个岗位 | [85 篇](https://mianjingku.com/gongsi/united-imaging) |
| [微创医疗](companies/microport.md) | 机械工程师 / 机械设计（手术机器人方向）校招、医药研发（研发管培生 / 药械注册）校招 | [4 篇](https://mianjingku.com/gongsi/microport) |
| [英科医疗](companies/intco.md) | 销售（国内销售 / 国际销售）校招 | [2 篇](https://mianjingku.com/gongsi/intco) |
| [齐鲁制药](companies/qilu-pharma.md) | 医药研发与制药技术（生物研发 / 研发技术定岗）校招 | [2 篇](https://mianjingku.com/gongsi/qilu-pharma) |
| [正大天晴](companies/cttq.md) | 临床研究与医学事务（临床研究 / 医学专员 / 临床医学专员）校招 | [3 篇](https://mianjingku.com/gongsi/cttq) |
| [康龙化成](companies/pharmaron.md) | 医药研发与注册（有机合成 / 药物分析 / 生物研究 / 药品注册）校招 | [4 篇](https://mianjingku.com/gongsi/pharmaron) |
| [凯莱英](companies/asymchem.md) | 医药研发与临床（药物分析 / 药品研发 / 研发管培 / CRA）校招 | [3 篇](https://mianjingku.com/gongsi/asymchem) |
| [信达生物](companies/innovent.md) | 临床运营与数据管理（CRA / 临床数据管理 DM）校招 | [3 篇](https://mianjingku.com/gongsi/innovent) |
| [华大基因](companies/bgi.md) | 医药研发与生命科学（生物信息 / 医疗器械专员）校招 | [2 篇](https://mianjingku.com/gongsi/bgi) |
| [鱼跃医疗](companies/yuwell.md) | 机械与结构工程（结构工程师）校招 | [2 篇](https://mianjingku.com/gongsi/yuwell) |
| [万孚生物](companies/wondfo.md) | 质量控制（QC 工程师）校招 | [2 篇](https://mianjingku.com/gongsi/wondfo) |
| [金斯瑞生物科技](companies/genscript.md) | 生物研发与分析（研发技术 / 生物分析）校招 | [2 篇](https://mianjingku.com/gongsi/genscript) |
| [上海医药](companies/sph.md) | 药品质量管理与检验（QA 质量管理 / QC 质量检验）校招 | [2 篇](https://mianjingku.com/gongsi/sph) |
| [扬子江药业](companies/yangzijiang.md) | 药品质量管理（QA 质量保证 / 质量储备岗）校招 | [2 篇](https://mianjingku.com/gongsi/yangzijiang) |
| [开立医疗](companies/sonoscape.md) | 机械与结构工程（机械结构工程师 / 内窥镜与超声）校招、硬件工程师（硬件 / 电源硬件）校招、软件开发（C++ 软件工程师）校招 | [10 篇](https://mianjingku.com/gongsi/sonoscape) |
| [阿斯利康](companies/astrazeneca.md) | 医药销售与商业管培（医药代表 / 市场营销管培生）校招 | [3 篇](https://mianjingku.com/gongsi/astrazeneca) |
| [GE医疗](companies/ge-healthcare.md) | 供应链（供应链实习 / OMLP 运营管理培训生）实习 | [2 篇](https://mianjingku.com/gongsi/ge-healthcare) |
| [强生医疗](companies/jnj-medtech.md) | 供应链（供应链计划 / 业务计划管培生）校招、销售（医疗器械销售 / 销售管培生）校招 | [4 篇](https://mianjingku.com/gongsi/jnj-medtech) |
| [美敦力](companies/medtronic.md) | 医药研发（研发管培生 / RA 医疗器械注册）校招 | [2 篇](https://mianjingku.com/gongsi/medtronic) |
| [辉瑞](companies/pfizer.md) | 管培生（商业 / 销售管培生）校招 | [2 篇](https://mianjingku.com/gongsi/pfizer) |
| [飞利浦医疗](companies/philips-healthcare.md) | 市场营销（医疗市场管培生 / 市场准入与战略）校招 | [2 篇](https://mianjingku.com/gongsi/philips-healthcare) |
| [西门子医疗](companies/siemens-healthineers.md) | 软件开发（AI 软件 / 机器人软件开发实习生）实习 | [2 篇](https://mianjingku.com/gongsi/siemens-healthineers) |

## 按岗位与招聘类型检索

- 按岗位看各公司面经：[面经库 · 岗位大全](https://mianjingku.com/gangwei)
- 春招 / 秋招 / 备战指南：[面经库 · 求职博客](https://mianjingku.com/blog)
- 在线求职小工具索引：[全部 47 个求职工具](tools.md) · [面经库工具箱](https://mianjingku.com/gongju)
