import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * ============================================================
 *  عميل Supabase — يتصل بمشروعك الحالي
 * ============================================================
 *  البيانات بتتقرأ من .env:
 *    VITE_SUPABASE_URL
 *    VITE_SUPABASE_ANON_KEY
 * ============================================================
 */

const url = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const anonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

export const isSupabaseEnabled = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = isSupabaseEnabled
  ? createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
  : null;

/* ============================================================
 *  أدوات مساعدة للتعامل مع أي شكل للجداول
 * ============================================================ */

export type Row = Record<string, unknown>;

/** يجيب أول قيمة موجودة من مجموعة أسماء أعمدة محتملة */
export function pick<T = string>(row: Row, keys: string[], fallback?: T): T | undefined {
  for (const k of keys) {
    const v = row[k];
    if (v !== undefined && v !== null && v !== '') return v as T;
  }
  return fallback;
}

/** يحوّل أي قيمة لمصفوفة نصوص (يدعم array / JSON / أسطر / فواصل) */
export function toList(value: unknown): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value.map((v) => String(v)).filter(Boolean);

  if (typeof value === 'object') {
    return Object.values(value as Row).map((v) => String(v)).filter(Boolean);
  }

  const s = String(value).trim();
  if (!s) return [];

  if (s.startsWith('[')) {
    try {
      const parsed = JSON.parse(s);
      if (Array.isArray(parsed)) return parsed.map((v) => String(v)).filter(Boolean);
    } catch {
      /* مش JSON */
    }
  }

  const sep = s.includes('\n') ? '\n' : s.includes('|') ? '|' : s.includes('،') ? '،' : ',';
  return s
    .split(sep)
    .map((x) => x.replace(/^[-•*✅]\s*/, '').trim())
    .filter(Boolean);
}

/** يحوّل لرقم منطقي (true/false) */
export function toBool(value: unknown): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value === 1;
  const s = String(value ?? '').toLowerCase().trim();
  return s === 'true' || s === '1' || s === 'yes' || s === 'نعم';
}

/* ============================================================
 *  قراءة آمنة — لو الجدول مش موجود أو محمي، بيرجّع []
 * ============================================================ */

export async function safeSelect(
  table: string,
  opts: { orderBy?: string[]; onlyActive?: boolean } = {}
): Promise<Row[]> {
  if (!supabase) return [];

  try {
    let query = supabase.from(table).select('*');

    // ترتيب حسب أول عمود متاح
    for (const col of opts.orderBy || []) {
      query = query.order(col, { ascending: true, nullsFirst: false });
      break;
    }

    const { data, error } = await query;

    if (error) {
      console.warn(`[Supabase] تعذّر قراءة جدول "${table}":`, error.message);
      return [];
    }

    let rows = (data || []) as Row[];

    // استبعاد الصفوف غير المفعّلة لو فيه عمود is_active / active / published
    if (opts.onlyActive) {
      rows = rows.filter((r) => {
        const flag = pick(r, ['is_active', 'active', 'published', 'is_published', 'visible']);
        return flag === undefined ? true : toBool(flag);
      });
    }

    // ترتيب يدوي احتياطي
    rows.sort((a, b) => {
      const oa = Number(pick(a, ['sort_order', 'order', 'position', 'display_order'], 999));
      const ob = Number(pick(b, ['sort_order', 'order', 'position', 'display_order'], 999));
      return oa - ob;
    });

    return rows;
  } catch (err) {
    console.warn(`[Supabase] خطأ في الاتصال بجدول "${table}":`, err);
    return [];
  }
}

/* ============================================================
 *  إدخال مرن — بيتكيّف تلقائياً مع أعمدة الجدول الموجودة
 * ============================================================
 *  لو عمود مش موجود، Supabase بيرجّع رسالة فيها اسمه،
 *  فبنشيله ونعيد المحاولة — لحد ما ينجح الإدخال.
 * ============================================================ */

/* ============================================================
 *  أداة تشخيص — افتحي Console واكتبي:  checkSupabase()
 * ============================================================ */

export async function checkSupabase(): Promise<void> {
  if (!supabase) {
    console.error('❌ Supabase مش متصل — تأكدي من ملف .env');
    return;
  }

  console.log('%c🔗 فحص الاتصال بـ Supabase', 'font-weight:bold;font-size:14px');
  console.log('المشروع:', url);

  const missingRead: string[] = [];

  for (const table of ['services', 'products', 'settings', 'project_requests']) {
    const { data, error, count } = await supabase
      .from(table)
      .select('*', { count: 'exact' })
      .limit(1);

    if (error) {
      console.error(`❌ قراءة "${table}": ${error.message}`);
      missingRead.push(table);
    } else {
      console.log(
        `✅ قراءة "${table}" — عدد الصفوف: ${count ?? 0}`,
        data?.[0] ? { الأعمدة: Object.keys(data[0]) } : '(الجدول فاضي)'
      );
    }
  }

  // اختبار الكتابة
  const wrote = await safeInsert('project_requests', {
    name: '__اختبار الاتصال__',
    phone: '200000000000',
    message: 'صف اختبار — امسحيه',
    type: 'اختبار',
    request_type: 'اختبار',
    status: 'جديد',
    source: 'اختبار',
    created_at: new Date().toISOString(),
  });

  if (wrote) {
    console.log('✅ الكتابة في "project_requests" شغالة — امسحي صف "__اختبار الاتصال__".');
  } else {
    console.error('❌ الكتابة في "project_requests" مرفوضة — محتاجة policy للإضافة.');
  }

  if (missingRead.length || !wrote) {
    console.warn(
      '%c⚠️ شغّلي الـ SQL ده في Supabase (SQL Editor):',
      'font-weight:bold'
    );
    console.log(
      [
        ...missingRead.map(
          (t) =>
            `create policy "public read ${t}" on public.${t} for select to anon using (true);`
        ),
        !wrote
          ? `create policy "public insert requests" on public.project_requests for insert to anon with check (true);`
          : '',
      ]
        .filter(Boolean)
        .join('\n')
    );
  } else {
    console.log('%c🎉 كل حاجة شغالة تمام', 'color:#cbba2b;font-weight:bold');
  }
}

if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).checkSupabase = checkSupabase;
}

/** كاش لأعمدة كل جدول — بيتجاب مرة واحدة من مواصفات PostgREST */
const schemaCache = new Map<string, Set<string> | null>();
let schemaPromise: Promise<void> | null = null;

async function loadSchema(): Promise<void> {
  if (schemaPromise) return schemaPromise;

  schemaPromise = (async () => {
    try {
      const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/?apikey=${anonKey}`, {
        headers: { apikey: anonKey, Accept: 'application/openapi+json' },
      });
      if (!res.ok) return;

      const spec = (await res.json()) as {
        definitions?: Record<string, { properties?: Record<string, unknown> }>;
      };

      for (const [name, def] of Object.entries(spec.definitions || {})) {
        const props = def?.properties ? Object.keys(def.properties) : [];
        if (props.length) schemaCache.set(name, new Set(props));
      }
    } catch {
      /* هنعتمد على المحاولات المتكررة */
    }
  })();

  return schemaPromise;
}

export async function safeInsert(table: string, payload: Row): Promise<boolean> {
  if (!supabase) return false;

  const body: Row = { ...payload };

  // نشيل أي قيم فاضية
  for (const k of Object.keys(body)) {
    if (body[k] === undefined || body[k] === null || body[k] === '') delete body[k];
  }

  // نفلتر على الأعمدة الموجودة فعلاً لو عرفنا الـ schema
  await loadSchema();
  const cols = schemaCache.get(table);
  if (cols && cols.size) {
    for (const k of Object.keys(body)) {
      if (!cols.has(k)) delete body[k];
    }
  }

  if (!Object.keys(body).length) {
    console.warn(`[Supabase] مفيش أعمدة متطابقة للإدخال في "${table}"`);
    return false;
  }

  // محاولات متتالية: كل مرة نشيل العمود اللي السيرفر بيقول إنه مش موجود
  for (let attempt = 0; attempt < 25; attempt++) {
    const { error } = await supabase.from(table).insert(body);

    if (!error) return true;

    const msg = `${error.message} ${error.details ?? ''} ${error.hint ?? ''}`;

    const missing =
      msg.match(/Could not find the '([^']+)' column/i)?.[1] ||
      msg.match(/column "([^"]+)" of relation/i)?.[1] ||
      msg.match(/'([^']+)' column of '[^']+'/i)?.[1];

    if (missing && missing in body) {
      delete body[missing];
      // نحدّث الكاش عشان المرات الجاية
      if (cols) cols.delete(missing);
      if (!Object.keys(body).length) break;
      continue;
    }

    console.warn(`[Supabase] فشل الإدخال في "${table}": ${error.message}`);
    return false;
  }

  return false;
}
