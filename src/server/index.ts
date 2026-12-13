import http from 'node:http';
import { StudioDatabase } from './db.ts';

const PORT = Number(process.env.PORT ?? 3001);
const db = new StudioDatabase(process.env.VDS_DB_PATH ?? 'studio.db');

function sendJson(res: http.ServerResponse, status: number, payload: unknown): void {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

async function readBody(req: http.IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(chunk as Buffer);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  const url = (req.url ?? '/').split('?')[0];

  try {
    if (req.method === 'GET' && url === '/api/tables') {
      return sendJson(res, 200, { tables: db.listTables() });
    }
    if (req.method === 'POST' && url === '/api/tables') {
      const body = await readBody(req);
      const created = db.createTable(body as Parameters<StudioDatabase['createTable']>[0]);
      return sendJson(res, 201, { table: created });
    }
    if (req.method === 'GET' && url === '/api/relations') {
      return sendJson(res, 200, { relations: db.listRelations() });
    }
    if (req.method === 'POST' && url === '/api/relations') {
      const body = await readBody(req);
      const created = db.createRelation(body as Parameters<StudioDatabase['createRelation']>[0]);
      return sendJson(res, 201, { relation: created });
    }
    if (url.startsWith('/api/tables/') && url.endsWith('/rows')) {
      const tableName = url.slice('/api/tables/'.length, -'/rows'.length);
      if (req.method === 'GET') {
        return sendJson(res, 200, { rows: db.listRows(tableName) });
      }
      if (req.method === 'POST') {
        const body = await readBody(req);
        const row = db.insertRow(tableName, body);
        return sendJson(res, 201, { row });
      }
    }
    if (req.method === 'GET' && url === '/api/export-spec') {
      return sendJson(res, 200, { markdown: db.exportProgrammerSpec() });
    }
    sendJson(res, 404, { error: 'Ruta no encontrada' });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    sendJson(res, 400, { error: message });
  }
});

server.listen(PORT, () => {
  console.log(`Visual Data Studio API listening on http://localhost:${PORT}`);
});
