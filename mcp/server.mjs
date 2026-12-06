#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA = JSON.parse(readFileSync(join(__dirname, 'data.json'), 'utf8'));

const SERVER_INFO = {
  name: 'mianjingku-mcp',
  version: '1.1.0',
};

const TOOLS = [
  {
    name: 'search_interviews',
    description:
      '按公司名称、岗位名称、招聘类型（校招/实习/社招）或技术/业务考点检索中国名企真实面经（返回面试轮次、高频考点、示例真题与面经库完整原文链接）。Search Chinese tech, finance, SOE & FMCG job interview rounds and real sample questions.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: '关键词，例如 "字节跳动 后端"、"银行 金融科技"、"Redis"、"无领导小组"、"产品经理 实习"',
        },
        hireType: {
          type: 'string',
          enum: ['campus', 'intern', 'social'],
          description: '可选筛选：campus（校招）、intern（实习）、social（社招）',
        },
        limit: {
          type: 'number',
          description: '返回条数上限（默认 8，最大 20）',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_company_interviews',
    description:
      '查询指定企业的全部在招岗位面试流程、高频考察方向与示例真题（支持中文公司名或英文 slug，如 "字节跳动"、"bytedance"、"招商银行"、"华为"）。Get all interview roles and rounds for a specific company.',
    inputSchema: {
      type: 'object',
      properties: {
        company: {
          type: 'string',
          description: '企业名称或英文标识，如 "阿里巴巴"、"alibaba"、"腾讯"、"国家电网"',
        },
      },
      required: ['company'],
    },
  },
  {
    name: 'list_companies_by_sector',
    description:
      '按行业列出面经库已收录的企业及面经数量（internet 互联网科技、finance 银行金融、soe 央国企、fmcg 快消、audit 四大、manufacturing 制造与新能源、electronics 半导体、healthcare 医药）。',
    inputSchema: {
      type: 'object',
      properties: {
        sector: {
          type: 'string',
          enum: [
            'internet',
            'finance',
            'soe',
            'fmcg',
            'audit',
            'manufacturing',
            'electronics',
            'healthcare',
          ],
          description: '行业分类标识（不填则返回全部八大行业概览）',
        },
      },
    },
  },
  {
    name: 'find_career_tools',
    description:
      '检索面经库在线求职小工具（如证件照换底色、简历模板编辑、税后工资与五险一金计算器、面试自我介绍生成、STAR 经历整理、行测速算等）。Find online career & interview preparation tools.',
    inputSchema: {
      type: 'object',
      properties: {
        keyword: {
          type: 'string',
          description: '工具用途关键词，如 "证件照"、"简历"、"工资"、"自我介绍"（留空返回分类总览）',
        },
      },
    },
  },
];

function scoreCombo(company, roleItem, tokens) {
  const hay = [
    company.name,
    company.slug,
    company.sectorLabel,
    roleItem.role,
    roleItem.hireLabel,
    ...roleItem.tags,
    ...roleItem.samples,
  ]
    .join(' ')
    .toLowerCase();
  let score = 0;
  for (const tk of tokens) {
    if (!tk) continue;
    if (company.name.toLowerCase().includes(tk) || company.slug.toLowerCase() === tk) score += 8;
    if (roleItem.role.toLowerCase().includes(tk)) score += 6;
    if (roleItem.hireLabel.includes(tk)) score += 4;
    if (hay.includes(tk)) score += 2;
  }
  return score;
}

function handleToolCall(name, args = {}) {
  if (name === 'search_interviews') {
    const raw = String(args.query || '').trim().toLowerCase();
    const tokens = raw.split(/[\s,，、/]+/).filter(Boolean);
    const limit = Math.min(Math.max(Number(args.limit) || 8, 1), 20);
    const matches = [];
    for (const c of DATA.companies) {
      for (const r of c.roles) {
        if (args.hireType && r.hireType !== args.hireType) continue;
        const s = tokens.length ? scoreCombo(c, r, tokens) : r.posts;
        if (s > 0) matches.push({ company: c, role: r, score: s });
      }
    }
    matches.sort((a, b) => b.score - a.score || b.role.posts - a.role.posts);
    const top = matches.slice(0, limit);
    if (!top.length) {
      return `未找到与「${args.query}」直接匹配的岗位面经。可前往面经库全站检索：${DATA.site}/mianjing`;
    }
    const lines = [
      `共匹配到 ${matches.length} 个岗位面经专题（展示前 ${top.length} 个）：`,
      '',
    ];
    for (const { company, role } of top) {
      lines.push(
        `### ${company.name} · ${role.role}（${role.hireLabel}）`,
        `- 收录规模：${role.posts} 篇面经 / ${role.questions} 道真题`,
        `- 面试轮次：${role.rounds.join(' → ')}`,
        `- 高频考点：${role.tags.join('、')}`,
        `- 示例真题：`,
        ...role.samples.map((q) => `  - ${q}`),
        `- 完整面经原文：${role.url}`,
        ''
      );
    }
    lines.push(`更多企业与岗位真题：${DATA.site}`);
    return lines.join('\n');
  }

  if (name === 'get_company_interviews') {
    const q = String(args.company || '').trim().toLowerCase();
    const company =
      DATA.companies.find(
        (c) => c.slug.toLowerCase() === q || c.name.toLowerCase() === q
      ) ||
      DATA.companies.find(
        (c) => c.name.toLowerCase().includes(q) || c.slug.toLowerCase().includes(q)
      );
    if (!company) {
      return `暂未匹配到企业「${args.company}」。可查看全部 ${DATA.stats.companies} 家收录企业：${DATA.site}/gongsi`;
    }
    const lines = [
      `# ${company.name}（${company.sectorLabel}）面经总览`,
      `共收录 ${company.roles.length} 个岗位专题、${company.posts} 篇真实面经。公司主页：${company.url}`,
      '',
    ];
    for (const r of company.roles) {
      lines.push(
        `## ${r.role}（${r.hireLabel}）— ${r.posts} 篇 / ${r.questions} 题`,
        `- 轮次：${r.rounds.join(' → ')}`,
        `- 常考：${r.tags.join('、')}`,
        ...r.samples.map((s) => `- 示例题：${s}`),
        `- 详情：${r.url}`,
        ''
      );
    }
    return lines.join('\n');
  }

  if (name === 'list_companies_by_sector') {
    if (!args.sector) {
      const summary = DATA.sectors.map((s) => {
        const list = DATA.companies.filter((c) => c.sector === s.id);
        const sample = list.slice(0, 8).map((c) => c.name).join('、');
        return `- **${s.label}**（${list.length} 家）：${sample}${list.length > 8 ? ' 等' : ''}`;
      });
      return [
        `面经库共收录 ${DATA.stats.companies} 家企业、${DATA.stats.combos} 个岗位专题、${DATA.stats.posts} 篇面经（${DATA.stats.questions} 道题）：`,
        '',
        ...summary,
        '',
        `按公司浏览全部：${DATA.site}/gongsi`,
      ].join('\n');
    }
    const list = DATA.companies.filter((c) => c.sector === args.sector);
    const label = DATA.sectors.find((s) => s.id === args.sector)?.label || args.sector;
    return [
      `# ${label}（共 ${list.length} 家企业）`,
      '',
      ...list.map((c) => `- ${c.name}（${c.roles.length} 个岗位，${c.posts} 篇面经）：${c.url}`),
    ].join('\n');
  }

  if (name === 'find_career_tools') {
    const kw = String(args.keyword || '').trim().toLowerCase();
    const list = kw
      ? DATA.tools.filter(
          (t) =>
            t.name.toLowerCase().includes(kw) ||
            t.short.toLowerCase().includes(kw) ||
            t.group.toLowerCase().includes(kw) ||
            t.slug.includes(kw)
        )
      : DATA.tools;
    const shown = list.slice(0, 25);
    return [
      `面经库求职工具箱（匹配 ${list.length} 个，总计 ${DATA.tools.length} 个在线工具）：`,
      '',
      ...shown.map((t) => `- **${t.name}**（${t.group}）：${t.short} → ${t.url}`),
      '',
      `全部在线求职工具：${DATA.site}/gongju`,
    ].join('\n');
  }

  throw new Error(`Unknown tool: ${name}`);
}

let useContentLength = false;
process.stdout.on('error', () => process.exit(0));

function send(msg) {
  const json = JSON.stringify(msg);
  if (useContentLength) {
    process.stdout.write(`Content-Length: ${Buffer.byteLength(json, 'utf8')}\r\n\r\n${json}`);
  } else {
    process.stdout.write(`${json}\n`);
  }
}

function handleMessage(msg) {
  if (!msg || typeof msg !== 'object') return;
  const { id, method, params } = msg;

  if (method === 'initialize') {
    const requested = params?.protocolVersion || '2024-11-05';
    send({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: requested,
        capabilities: { tools: {} },
        serverInfo: SERVER_INFO,
      },
    });
    return;
  }

  if (method === 'notifications/initialized' || method?.startsWith('notifications/')) {
    return;
  }

  if (method === 'ping') {
    send({ jsonrpc: '2.0', id, result: {} });
    return;
  }

  if (method === 'tools/list') {
    send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
    return;
  }

  if (method === 'tools/call') {
    try {
      const text = handleToolCall(params?.name, params?.arguments || {});
      send({
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text }],
        },
      });
    } catch (err) {
      send({
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text: String(err?.message || err) }],
          isError: true,
        },
      });
    }
    return;
  }

  if (id !== undefined) {
    send({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    });
  }
}

let buffer = Buffer.alloc(0);
process.stdin.on('data', (chunk) => {
  buffer = Buffer.concat([buffer, chunk]);
  while (buffer.length > 0) {
    const headerMatch = buffer.toString('utf8', 0, Math.min(buffer.length, 64)).match(/^Content-Length:\s*(\d+)\r?\n\r?\n/i);
    if (headerMatch) {
      useContentLength = true;
      const headerByteLen = Buffer.byteLength(headerMatch[0], 'utf8');
      const bodyByteLen = Number(headerMatch[1]);
      if (buffer.length < headerByteLen + bodyByteLen) break;
      const raw = buffer.subarray(headerByteLen, headerByteLen + bodyByteLen).toString('utf8');
      buffer = buffer.subarray(headerByteLen + bodyByteLen);
      try {
        handleMessage(JSON.parse(raw));
      } catch {}
      continue;
    }
    const nl = buffer.indexOf(0x0a);
    if (nl === -1) break;
    const line = buffer.subarray(0, nl).toString('utf8').trim();
    buffer = buffer.subarray(nl + 1);
    if (!line) continue;
    try {
      handleMessage(JSON.parse(line));
    } catch {}
  }
});
