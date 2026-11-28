# ذخيرة طالب العلم — النسخة 4.1

## لماذا كانت المكتبة تظهر فارغة؟
في آيباد وآيفون لا يتشارك Safari واختصار الشاشة الرئيسية الذاكرة نفسها، وقد يمسح Safari بيانات المواقع. لذلك:
1. **أول فتح فارغ يُملأ تلقائياً** من الملف المنشور `library-import.json` (عدّله ليكون مكتبتك الأساسية).
2. **المزامنة السحابية (اختيارية):** تجعل أي إضافة أو تعديل أو حذف أو ترتيب جديد يظهر في كل الواجهات تلقائياً.

## إعداد المزامنة (مرة واحدة)
شغّل هذا في Supabase ← SQL Editor (في مشروعك نفسه المستخدم لدفتر إنجازي):
```sql
create table if not exists library_data(
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz default now());
alter table library_data enable row level security;
create policy "own data" on library_data for all
  using (auth.uid()=user_id) with check (auth.uid()=user_id);
```
ثم في الإعدادات ← «المزامنة السحابية»: الرابط والمفتاح العام والبريد وكلمة المرور (نفس حساب دفتر إنجازي)، مرة واحدة في Safari ومرة في الاختصار.

## ملاحظات
- الدمج يعتمد وقت آخر تعديل لكل كتاب، والمحذوف لا يعود.
- عند تعديل أي ملف ارفع معه `sw.js` وغيّر رقم الإصدار فيه ليصل التحديث للأجهزة (رُفع الآن إلى v7).
