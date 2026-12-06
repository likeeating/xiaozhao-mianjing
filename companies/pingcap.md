# PingCAP面经：秋招春招实习社招面试真题（2 个岗位）

按岗位整理的PingCAP近期面经：每个岗位列出面试轮次、常考方向和两道示例题。完整题目在 [面经库 · PingCAP](https://mianjingku.com/gongsi/pingcap)。

## 分布式数据库与基础设施研发工程师校招面经

- 收录：2 篇面经，22 道题
- 面试轮次：一面 · 编程语言、网络与存储基础 + 编码（约 60 分钟） → 二面 · 存储引擎 / 系统设计与算法（约 60 分钟） → 三面 · 高级架构师 / 主管底层深挖（约 60 分钟） → HR 面
- 常考方向：LSM-Tree与B+树内核、Raft与Multi-Raft共识、Go并发Pipeline与GC、Docker隔离与K8s架构、对象存储系统设计
- 示例题：
  - 对比 B+ 树和 LSM-Tree 在缓存效率上的本质差异；LSM-Tree 通常需要缓存哪些内部结构，为什么？
  - 在 Raft 协议中，如果某个 Leader 向节点发送了日志条目但还没收到 ACK 回复就突然宕机了，集群后续会发生什么？如何演进实现 Multi-Raft？
- 完整面经：[PingCAP分布式数据库与基础设施研发工程师校招面经](https://mianjingku.com/mianjing/pingcap-houduan-campus)

## 后端与基础架构研发实习生实习面经

- 收录：2 篇面经，18 道题
- 面试轮次：一面 · 基础架构 / 项目深挖与算法（约 60 分钟） → 二面 · 技术主管深挖 + 手撕算法（约 60 分钟） → 三面 · HR 面（学习热情与团队匹配）
- 常考方向：操作系统与内存加载、Raft一致性与CAP、RPC全链路与IO多路复用、调度设计与算法手撕、Agent与RAG工程实践
- 示例题：
  - 结合 Raft 论文中的 Figure 8 场景，解释为什么新 Leader 不能直接提交前一任期遗留下来的日志？如果直接提交会引发什么一致性问题？
  - 一次完整的 RPC 调用从发起请求到收到响应，操作系统层面经历了哪些用户态/内核态切换、中断事件以及网络协议栈传输过程？
- 完整面经：[PingCAP后端与基础架构研发实习生实习面经](https://mianjingku.com/mianjing/pingcap-houduan-intern)

---

[← 返回全部公司](../README.md) · [在线求职工具箱](../tools.md) · [面经库官网](https://mianjingku.com)
