// 🤖 جولة احتياطية كل ساعة: تفحص شواهد المسؤولين التي تعذّر فحصها لحظة رفعها — والموقع مغلق (الفحص الأساسي يتم لحظة الرفع)
import { getStore } from '@netlify/blobs';
import { evSweep, evDropFn } from '../lib/evcheck.mjs';
export default async () => { const store = getStore({ name: 'balat-exams-sync', consistency: 'strong' }); const n = await evSweep(store, evDropFn(store)); return new Response(JSON.stringify({ ok: true, n }), { headers: { 'content-type': 'application/json' } }); };
export const config = { schedule: '@hourly' };
