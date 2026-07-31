-- ============================================================
--  إعداد Supabase — لربط الموقع بقاعدة بيانات حقيقية
-- ============================================================
--
--  الخطوات:
--
--  1) ادخلي https://supabase.com واعملي حساب مجاني
--
--  2) اعملي مشروع جديد (New Project)
--     • اسم المشروع: sara-academy
--     • Region: اختاري الأقرب (Frankfurt مثلاً)
--     • احفظي كلمة السر في مكان آمن
--
--  3) من القائمة الجانبية اختاري: SQL Editor
--     الصقي الكود ده كله واضغطي RUN
--
--  4) بعد ما يخلص، روحي على: Settings ← API
--     وانسخي منها:
--        • Project URL        (شكله: https://xxxx.supabase.co)
--        • anon public key    (مفتاح طويل بيبدأ بـ eyJ...)
--
--  5) ابعتيلي الاتنين دول
--     (أو حطيهم في: src/config/integrations.ts)
--
-- ============================================================

-- إنشاء جدول العملاء المحتملين
create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  name        text        not null,
  phone       text        not null,
  source      text        default 'غير معروف',
  gift        text,
  status      text        default 'جديد',
  notes       text,
  created_at  timestamptz default now()
);

-- فهارس لتسريع البحث
create index if not exists leads_phone_idx      on public.leads (phone);
create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_source_idx     on public.leads (source);

-- تفعيل الحماية على مستوى الصف
alter table public.leads enable row level security;

-- السماح للموقع بإضافة عملاء جدد فقط (مش قراءة أو تعديل)
drop policy if exists "allow public insert" on public.leads;
create policy "allow public insert"
  on public.leads
  for insert
  to anon
  with check (true);

-- ملاحظة أمنية مهمة:
-- الزوار يقدروا يضيفوا بياناتهم بس، ومش يقدروا يقروا بيانات حد تاني.
-- إنتِ بتشوفي كل البيانات من لوحة تحكم Supabase أو من الـ Dashboard في الموقع.
