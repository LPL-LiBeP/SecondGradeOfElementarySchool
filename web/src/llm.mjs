// 大模型 API 配置（本机 SQLite）与连通性探测；一期不出题/批改
import { getDb } from './db.mjs';

/**
 * 读取用户 LLM 配置（apiKey 默认脱敏）。
 */
export function getLlmSettings(userId, { revealKey = false } = {}) {
  const row = getDb()
    .prepare(
      `SELECT base_url, model, api_key, updated_at FROM llm_settings WHERE user_id = ?`
    )
    .get(userId);
  if (!row) {
    return {
      baseUrl: '',
      model: '',
      apiKey: '',
      apiKeySet: false,
      updatedAt: null,
    };
  }
  return {
    baseUrl: row.base_url || '',
    model: row.model || '',
    apiKey: revealKey ? row.api_key || '' : '',
    apiKeySet: Boolean(row.api_key),
    updatedAt: row.updated_at,
  };
}

/**
 * 保存 LLM 配置。apiKey 传空字符串且 keepKey 时保留原值。
 */
export function saveLlmSettings(userId, { baseUrl, model, apiKey, keepKey = false }) {
  const db = getDb();
  const existing = db
    .prepare(`SELECT api_key FROM llm_settings WHERE user_id = ?`)
    .get(userId);
  let key = String(apiKey ?? '');
  if (keepKey || key === '') {
    key = existing?.api_key || key;
  }
  const updatedAt = new Date().toISOString();
  db.prepare(
    `INSERT INTO llm_settings (user_id, base_url, model, api_key, updated_at)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET
       base_url = excluded.base_url,
       model = excluded.model,
       api_key = excluded.api_key,
       updated_at = excluded.updated_at`
  ).run(userId, String(baseUrl || '').trim(), String(model || '').trim(), key, updatedAt);
  return getLlmSettings(userId);
}

/**
 * 连通性探测：请求 OpenAI 兼容 /models 或最小 chat completions。
 */
export async function testLlmConnection(userId) {
  const cfg = getLlmSettings(userId, { revealKey: true });
  if (!cfg.baseUrl) {
    return { ok: false, message: '未配置 Base URL' };
  }
  if (!cfg.apiKey) {
    return { ok: false, message: '未配置 API Key' };
  }

  const base = cfg.baseUrl.replace(/\/+$/, '');
  const headers = {
    Authorization: `Bearer ${cfg.apiKey}`,
    'Content-Type': 'application/json',
  };

  // 优先 models 列表（多数兼容网关支持）
  try {
    const modelsUrl = `${base}/models`;
    const res = await fetch(modelsUrl, { method: 'GET', headers, signal: AbortSignal.timeout(15000) });
    if (res.ok) {
      return { ok: true, message: `连通成功（GET ${modelsUrl} → ${res.status}）` };
    }
    // 部分网关无 /models，继续尝试 chat
    if (res.status !== 404) {
      const text = await res.text().catch(() => '');
      return {
        ok: false,
        message: `GET /models 失败：HTTP ${res.status} ${text.slice(0, 200)}`,
      };
    }
  } catch (e) {
    // 网络错误时仍尝试 chat
    if (!cfg.model) {
      return { ok: false, message: `请求失败：${e.message}` };
    }
  }

  if (!cfg.model) {
    return { ok: false, message: '未配置 model，且 /models 不可用' };
  }

  try {
    const chatUrl = `${base}/chat/completions`;
    const res = await fetch(chatUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: cfg.model,
        messages: [{ role: 'user', content: 'ping' }],
        max_tokens: 1,
      }),
      signal: AbortSignal.timeout(20000),
    });
    if (res.ok) {
      return { ok: true, message: `连通成功（POST chat/completions → ${res.status}）` };
    }
    const text = await res.text().catch(() => '');
    return {
      ok: false,
      message: `chat/completions 失败：HTTP ${res.status} ${text.slice(0, 200)}`,
    };
  } catch (e) {
    return { ok: false, message: `请求失败：${e.message}` };
  }
}
