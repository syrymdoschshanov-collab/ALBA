import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { BrandName, InquiryPayload, InquiryRecord } from './src/types/store.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

interface InquiriesStore {
  targetEmail: string;
  inquiries: InquiryRecord[];
  updatedAt: string;
}

const VALID_BRANDS: Array<BrandName | 'Несколько брендов'> = [
  'Caterpillar',
  'Perkins',
  'Manitou',
  'Liebherr',
  'Daewoo',
  'Komatsu',
  'JCB',
  'Несколько брендов',
];

function readInquiries(): InquiriesStore {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(INQUIRIES_FILE)) {
    const initial: InquiriesStore = {
      targetEmail: 'info@alba-kz.com',
      inquiries: [],
      updatedAt: new Date().toISOString(),
    };
    fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as InquiriesStore;
    if (!Array.isArray(parsed.inquiries)) {
      throw new Error('Invalid inquiries.json');
    }
    return parsed;
  } catch {
    const fallback: InquiriesStore = {
      targetEmail: 'info@alba-kz.com',
      inquiries: [],
      updatedAt: new Date().toISOString(),
    };
    fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(fallback, null, 2), 'utf-8');
    return fallback;
  }
}

function writeInquiries(store: InquiriesStore): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  store.updatedAt = new Date().toISOString();
  const tempPath = `${INQUIRIES_FILE}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tempPath, INQUIRIES_FILE);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '512kb' }));

  readInquiries();

  app.get('/api/health', (_req, res) => {
    const store = readInquiries();
    res.json({
      ok: true,
      storage: 'json',
      targetEmail: store.targetEmail,
      inquiriesCount: store.inquiries.length,
      updatedAt: store.updatedAt,
    });
  });

  app.post('/api/inquiries', (req, res) => {
    const body = req.body as Partial<InquiryPayload>;

    if (!body.customerName || body.customerName.trim().length < 2) {
      res.status(400).json({ error: 'Укажите ваше имя или название компании.' });
      return;
    }

    const email = (body.customerEmail || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Укажите корректный email для получения коммерческого предложения.' });
      return;
    }

    const phone = (body.customerPhone || '').trim();
    if (phone.replace(/\D/g, '').length < 10) {
      res.status(400).json({ error: 'Укажите контактный телефон (минимум 10 цифр).' });
      return;
    }

    if (!body.partDetails || body.partDetails.trim().length < 4) {
      res.status(400).json({ error: 'Опишите нужную запчасть или укажите OEM-артикул.' });
      return;
    }

    const brand =
      body.brand && VALID_BRANDS.includes(body.brand)
        ? body.brand
        : 'Несколько брендов';

    const deliveryPreference =
      body.deliveryPreference === 'air_express' ||
      body.deliveryPreference === 'auto_consolidated' ||
      body.deliveryPreference === 'standard_china'
        ? body.deliveryPreference
        : 'auto_consolidated';

    const store = readInquiries();
    const seq = 101 + store.inquiries.length;
    const record: InquiryRecord = {
      id: `RFQ-2026-${seq}`,
      createdAt: new Date().toISOString(),
      targetEmail: 'info@alba-kz.com',
      customerName: body.customerName.trim().slice(0, 120),
      customerEmail: email.slice(0, 120),
      customerPhone: phone.slice(0, 40),
      companyName: body.companyName?.trim().slice(0, 120) || undefined,
      brand,
      machineModel: body.machineModel?.trim().slice(0, 100) || undefined,
      partDetails: body.partDetails.trim().slice(0, 1200),
      deliveryPreference,
    };

    store.inquiries.unshift(record);
    writeInquiries(store);

    res.status(201).json({
      inquiry: record,
      message: 'Запрос зарегистрирован и подготовлен для отправки на info@alba-kz.com',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
