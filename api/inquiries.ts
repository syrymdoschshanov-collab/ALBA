import fs from 'node:fs';
import path from 'node:path';
import type { BrandName, InquiryPayload, InquiryRecord } from '../src/types/store.ts';

interface VercelReq {
  method?: string;
  body?: unknown;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (body: unknown) => void;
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

export default function handler(req: VercelReq, res: VercelRes): void {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}) as Partial<InquiryPayload>;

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
    body.brand && VALID_BRANDS.includes(body.brand) ? body.brand : 'Несколько брендов';

  const deliveryPreference =
    body.deliveryPreference === 'air_express' ||
    body.deliveryPreference === 'auto_consolidated' ||
    body.deliveryPreference === 'standard_china'
      ? body.deliveryPreference
      : 'auto_consolidated';

  const record: InquiryRecord = {
    id: `RFQ-2026-${Math.floor(100 + Math.random() * 899)}`,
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

  try {
    const tmpFile = path.join('/tmp', 'alba_inquiries.json');
    const existing = fs.existsSync(tmpFile)
      ? (JSON.parse(fs.readFileSync(tmpFile, 'utf-8')) as InquiryRecord[])
      : [];
    existing.unshift(record);
    fs.writeFileSync(tmpFile, JSON.stringify(existing.slice(0, 100), null, 2), 'utf-8');
  } catch {
    // Ignore ephemeral tmp write failures
  }

  res.status(201).json({
    inquiry: record,
    message: 'Запрос зарегистрирован и подготовлен для отправки на info@alba-kz.com',
  });
}
