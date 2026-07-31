import { useEffect, useState } from 'react';
import { submitRequest, loadSettingsOnce, type RequestType } from '../lib/content';

/**
 * ============================================================
 *  الواتساب — الرقم بيتحدّث تلقائياً من جدول settings
 * ============================================================
 */

const DEFAULT_NUMBER = '201095937515';

/** الرقم الحالي (بيتحدّث بعد تحميل الإعدادات من Supabase) */
let currentNumber = DEFAULT_NUMBER;

export const WHATSAPP_NUMBER = DEFAULT_NUMBER;
export const WHATSAPP_URL = `https://wa.me/${DEFAULT_NUMBER}`;

export function getWhatsAppNumber(): string {
  return currentNumber;
}

export function getWhatsAppUrl(): string {
  return `https://wa.me/${currentNumber}`;
}

const listeners = new Set<(n: string) => void>();

/** بتتنادى مرة عند فتح الموقع لجلب الرقم الرسمي من قاعدة البيانات */
export async function syncWhatsAppNumber(): Promise<void> {
  try {
    const settings = await loadSettingsOnce();
    if (settings.whatsapp && settings.whatsapp !== currentNumber) {
      currentNumber = settings.whatsapp;
      listeners.forEach((fn) => fn(currentNumber));
    }
  } catch {
    /* يفضل الرقم الافتراضي */
  }
}

/** هوك بيرجّع رابط الواتساب الحيّ (بيتحدّث لما الإعدادات توصل) */
export function useWhatsAppUrl(): string {
  const [num, setNum] = useState(currentNumber);

  useEffect(() => {
    setNum(currentNumber);
    listeners.add(setNum);
    return () => {
      listeners.delete(setNum);
    };
  }, []);

  return `https://wa.me/${num}`;
}

/** يحدد نوع الطلب من نص الرسالة */
function inferType(message?: string): RequestType {
  const m = message || '';
  if (/حجز|حصة|احجز|تجريبي/.test(m)) return 'booking';
  if (/اشترك|أشترك|اشتري|شراء|باقة/.test(m)) return 'purchase';
  if (/هدية|دليل|كتاب/.test(m)) return 'gift';
  return 'contact';
}

/**
 * يفتح محادثة واتساب + يسجّل الطلب في project_requests.
 * التسجيل بيتم في الخلفية عشان مايأخرش فتح الواتساب.
 */
export function openWhatsApp(message?: string, options?: { type?: RequestType; name?: string; phone?: string }) {
  const type = options?.type || inferType(message);

  // تسجيل الطلب في الخلفية (من غير انتظار)
  void submitRequest({
    name: options?.name,
    phone: options?.phone,
    message: message || 'طلب تواصل من الموقع',
    type,
  });

  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  const url = `https://wa.me/${currentNumber}${text}`;

  try {
    const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
      window.location.href = url;
    }
  } catch {
    window.location.assign(url);
  }
}
