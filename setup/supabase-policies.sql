-- ============================================================
--  سياسات الصلاحيات — شغّلي الكود ده مرة واحدة في Supabase
--  (SQL Editor ← New query ← الصق ← RUN)
-- ============================================================
--  الهدف:
--   • الموقع يقدر يقرأ: services / products / settings
--   • الموقع يقدر يضيف طلبات في: project_requests (من غير ما يقرأها)
-- ============================================================

-- تفعيل الحماية
alter table if exists public.services         enable row level security;
alter table if exists public.products         enable row level security;
alter table if exists public.settings         enable row level security;
alter table if exists public.project_requests enable row level security;

-- ---------- قراءة عامة للمحتوى ----------
drop policy if exists "public read services" on public.services;
create policy "public read services"
  on public.services for select to anon using (true);

drop policy if exists "public read products" on public.products;
create policy "public read products"
  on public.products for select to anon using (true);

drop policy if exists "public read settings" on public.settings;
create policy "public read settings"
  on public.settings for select to anon using (true);

-- ---------- إضافة الطلبات فقط ----------
drop policy if exists "public insert requests" on public.project_requests;
create policy "public insert requests"
  on public.project_requests for insert to anon with check (true);

-- ============================================================
--  ملاحظة أمنية:
--  الزوار يقدروا يبعتوا طلبات بس، ومش يقدروا يقروا
--  بيانات أي عميل تاني. إنتِ بتشوفي الطلبات من لوحة
--  تحكم Supabase.
-- ============================================================
