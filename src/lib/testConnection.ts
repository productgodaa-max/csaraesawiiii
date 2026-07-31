/**
 * اختبار الاتصال بـ Supabase — يكتشف الجداول الموجودة فعلياً
 */

import { supabase, isSupabaseEnabled } from './supabase';

export interface TableInfo {
  name: string;
  columns: string[];
  rowCount: number | null;
  canRead: boolean;
  canWrite: boolean;
}

export async function testSupabaseConnection(): Promise<{
  connected: boolean;
  tables: TableInfo[];
  error?: string;
}> {
  if (!supabase || !isSupabaseEnabled) {
    return {
      connected: false,
      tables: [],
      error: 'Supabase غير متصل — تأكدي من ملف .env',
    };
  }

  const result: { connected: boolean; tables: TableInfo[]; error?: string } = {
    connected: true,
    tables: [],
  };

  // الجداول اللي بنتوقع وجودها
  const expectedTables = ['services', 'products', 'settings', 'project_requests'];

  for (const table of expectedTables) {
    const info: TableInfo = {
      name: table,
      columns: [],
      rowCount: null,
      canRead: false,
      canWrite: false,
    };

    // اختبار القراءة
    const { data, error, count } = await supabase
      .from(table)
      .select('*', { count: 'exact' })
      .limit(1);

    if (!error) {
      info.canRead = true;
      info.rowCount = count;
      if (data && data[0]) {
        info.columns = Object.keys(data[0]);
      }
    } else {
      info.canRead = false;
    }

    // اختبار الكتابة (فقط لجدول project_requests)
    if (table === 'project_requests') {
      const testPayload = {
        name: '__test__',
        phone: '200000000000',
        message: 'Connection test - safe to delete',
        request_type: 'test',
        type: 'test',
        status: 'test',
        source: 'test',
      };

      const { error: writeError } = await supabase.from(table).insert(testPayload);
      info.canWrite = !writeError;

      // لو نجحت الكتابة، نمسح صف الاختبار
      if (!writeError) {
        await supabase.from(table).delete().eq('name', '__test__');
      }
    }

    result.tables.push(info);
  }

  return result;
}

/**
 * دالة مساعدة للطباعة في Console
 * افتحي Console واكتبي: verifySupabase()
 */
export async function verifySupabase(): Promise<void> {
  console.log('%c🔍 جاري فحص الاتصال بـ Supabase...', 'font-weight:bold;font-size:14px');

  const result = await testSupabaseConnection();

  if (!result.connected) {
    console.error('❌', result.error);
    return;
  }

  console.log('%c✅ متصل بـ:', 'color:#22c55e;font-weight:bold', result.tables.length > 0 ? 'Supabase' : '—');

  const readable = result.tables.filter((t) => t.canRead);
  const writable = result.tables.filter((t) => t.canWrite);

  console.log(
    `%c📊 الجداول المكتشفة: ${readable.length}`,
    'font-weight:bold',
    readable.map((t) => t.name).join(', ') || 'لا يوجد'
  );

  console.log('%c✏️ الكتابة متاحة في:', 'font-weight:bold', writable.map((t) => t.name).join(', ') || 'لا يوجد');

  for (const table of result.tables) {
    if (table.canRead) {
      console.log(
        `%c  ${table.name}`,
        'color:#22c55e',
        `— ${table.rowCount ?? '?'} صف — الأعمدة: ${table.columns.join(', ') || 'فارغ'}`
      );
    } else {
      console.log(`%c  ${table.name}`, 'color:#ef4444', '— قراءة مرفوضة (RLS policy مفقودة)');
    }
  }

  if (readable.length < 4) {
    console.warn(
      '%c️ بعض الجداول مش قابلة للقراءة — شغّلي setup/supabase-policies.sql في SQL Editor',
      'color:#f59e0b;font-weight:bold'
    );
  } else {
    console.log('%c🎉 كل الجداول متصلة وشغالة!', 'color:#22c55e;font-weight:bold;font-size:14px');
  }
}

if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).verifySupabase = verifySupabase;
}
