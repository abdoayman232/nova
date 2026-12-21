# إعداد المزامنة (Supabase) — مرة واحدة

1. ادخل supabase.com وسجّل حساب مجاني، واعمل **New project** (اختار أي اسم وباسورد وأقرب منطقة).
2. من القايمة: **SQL Editor** ثم **New query**، الصق الكود ده واضغط **Run**:

```sql
create table nova_docs(
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  doc_key text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, doc_key)
);
alter table nova_docs enable row level security;
create policy "own rows" on nova_docs for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
```

3. **Authentication ثم Sign In / Providers ثم Email**: اقفل خيار **Confirm email** واحفظ (عشان الحساب يشتغل فورًا).
4. **Project Settings ثم API** (أو Data API): انسخ **Project URL** و**anon / publishable key**.
5. افتح الملف `config.js` وحط القيمتين:

```js
window.NOVA_CONFIG={supabaseUrl:"https://xxxx.supabase.co",supabaseKey:"eyJ..."};
```

6. ارفع `config.js` على GitHub مكان القديم (وكمان ملفات `index.html` و`sw.js` الجديدة).
7. افتح التطبيق، وتحت **Tasks** افتح **Sync between devices**، واعمل Create account. على باقي الأجهزة سجّل دخول بنفس الإيميل.

ملاحظة: الـ anon key آمن إنه يبقى ظاهر، لأن كل مستخدم مايقدرش يوصل غير لبياناته.
