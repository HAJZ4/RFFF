# متجر إلكتروني متكامل - هيكل المشروع الكامل

## معلومات المشروع
- **اسم المشروع**: ecommerce-store (متجري الإلكتروني)
- **المسار**: /home/ubuntu/ecommerce-store
- **الإصدار**: baf76584
- **الميزات**: قاعدة بيانات، خادم، نظام مستخدمين

## هيكل المشروع الكامل

```
ecommerce-store/
├── client/                           # واجهة المستخدم (React + Tailwind)
│   ├── src/
│   │   ├── pages/                   # صفحات التطبيق
│   │   │   ├── Dashboard.tsx        # لوحة التحكم الرئيسية
│   │   │   ├── Reports.tsx          # صفحة التقارير المتقدمة
│   │   │   ├── Products.tsx         # إدارة المنتجات
│   │   │   ├── Categories.tsx       # إدارة الأقسام
│   │   │   ├── Orders.tsx           # إدارة الطلبات
│   │   │   ├── Store.tsx            # الصفحة الرئيسية للمتجر
│   │   │   ├── ProductDetail.tsx    # تفاصيل المنتج
│   │   │   ├── Cart.tsx             # سلة التسوق
│   │   │   ├── Checkout.tsx         # إتمام الطلب
│   │   │   ├── Home.tsx             # الصفحة الرئيسية
│   │   │   ├── NotFound.tsx         # صفحة 404
│   │   │   └── ComponentShowcase.tsx # عرض المكونات
│   │   ├── components/              # مكونات قابلة لإعادة الاستخدام
│   │   │   ├── DashboardLayout.tsx  # تخطيط لوحة التحكم
│   │   │   ├── DashboardLayoutSkeleton.tsx # تحميل الهيكل العظمي
│   │   │   ├── AIChatBox.tsx        # صندوق الدردشة الذكية
│   │   │   ├── Map.tsx              # خريطة Google
│   │   │   ├── ErrorBoundary.tsx    # معالج الأخطاء
│   │   │   ├── ManusDialog.tsx      # حوار Manus
│   │   │   └── ui/                  # مكونات واجهة المستخدم (shadcn)
│   │   │       ├── button.tsx
│   │   │       ├── card.tsx
│   │   │       ├── dialog.tsx
│   │   │       ├── input.tsx
│   │   │       ├── select.tsx
│   │   │       ├── table.tsx
│   │   │       ├── tabs.tsx
│   │   │       ├── form.tsx
│   │   │       └── ... (50+ مكون)
│   │   ├── lib/                     # مكتبات ودوال مساعدة
│   │   │   ├── trpc.ts              # عميل tRPC
│   │   │   └── utils.ts             # دوال مساعدة
│   │   ├── _core/                   # ملفات النظام الأساسية
│   │   │   └── hooks/
│   │   │       └── useAuth.ts       # خطاف المصادقة
│   │   ├── contexts/                # سياقات React
│   │   │   └── ThemeContext.tsx     # سياق المظهر
│   │   ├── hooks/                   # خطافات مخصصة
│   │   │   ├── useComposition.ts
│   │   │   ├── useMobile.tsx
│   │   │   └── usePersistFn.ts
│   │   ├── App.tsx                  # المكون الرئيسي
│   │   ├── main.tsx                 # نقطة الدخول
│   │   ├── index.css                # الأنماط العامة
│   │   └── const.ts                 # الثوابت
│   ├── public/                      # الملفات الثابتة
│   └── index.html                   # ملف HTML الرئيسي
│
├── server/                          # الخادم الخلفي (Express + tRPC)
│   ├── routers.ts                   # إجراءات tRPC الرئيسية
│   ├── db.ts                        # دوال قاعدة البيانات الأساسية
│   ├── db-advanced.ts               # دوال قاعدة البيانات المتقدمة
│   ├── storage.ts                   # إدارة التخزين (S3)
│   ├── auth.logout.test.ts          # اختبارات تسجيل الخروج
│   ├── store.test.ts                # اختبارات المتجر (12 اختبار)
│   └── _core/                       # ملفات النظام الأساسية
│       ├── index.ts                 # نقطة الدخول للخادم
│       ├── context.ts               # سياق tRPC
│       ├── trpc.ts                  # إعدادات tRPC
│       ├── oauth.ts                 # مصادقة OAuth
│       ├── notification.ts          # نظام الإشعارات
│       ├── llm.ts                   # تكامل LLM
│       ├── voiceTranscription.ts    # تحويل الصوت إلى نص
│       ├── imageGeneration.ts       # توليد الصور
│       ├── map.ts                   # تكامل خرائط Google
│       ├── dataApi.ts               # واجهة بيانات Manus
│       ├── cookies.ts               # إدارة ملفات تعريف الارتباط
│       ├── env.ts                   # متغيرات البيئة
│       ├── sdk.ts                   # SDK الداخلي
│       ├── vite.ts                  # إعدادات Vite
│       ├── systemRouter.ts          # موجه النظام
│       └── types/
│           ├── cookie.d.ts
│           └── manusTypes.ts
│
├── drizzle/                         # إدارة قاعدة البيانات
│   ├── schema.ts                    # تعريف الجداول والأنواع (13 جدول)
│   ├── relations.ts                 # العلاقات بين الجداول
│   ├── migrations/                  # ملفات الهجرة
│   │   ├── 0000_*_initial.sql
│   │   ├── 0001_*_add_orders.sql
│   │   └── 0002_*_add_advanced.sql
│   └── meta/                        # بيانات وصفية
│
├── shared/                          # ملفات مشتركة بين العميل والخادم
│   ├── const.ts                     # الثوابت المشتركة
│   ├── types.ts                     # الأنواع المشتركة
│   └── _core/
│       └── errors.ts                # معالجة الأخطاء
│
├── ملفات التكوين الرئيسية:
│   ├── package.json                 # إدارة الحزم والبرامج النصية
│   ├── tsconfig.json                # إعدادات TypeScript
│   ├── vite.config.ts               # إعدادات Vite
│   ├── vitest.config.ts             # إعدادات Vitest
│   ├── drizzle.config.ts            # إعدادات Drizzle ORM
│   ├── components.json              # إعدادات shadcn/ui
│   ├── tailwind.config.ts           # إعدادات Tailwind CSS
│   ├── postcss.config.js            # إعدادات PostCSS
│   └── prettier.config.js           # إعدادات Prettier
│
└── ملفات المشروع:
    ├── todo.md                      # قائمة المهام والميزات
    ├── PROJECT_STRUCTURE.md         # هذا الملف
    ├── README.md                    # ملف التوثيق الأساسي
    └── .env.example                 # مثال على متغيرات البيئة
```

## جداول قاعدة البيانات (13 جدول)

### الجداول الأساسية:
1. **users** - بيانات المستخدمين والمسؤولين
   - id, openId, name, email, role, createdAt, updatedAt

2. **categories** - أقسام المنتجات
   - id, name, description, createdAt, updatedAt

3. **products** - المنتجات مع الأسعار والكميات
   - id, name, description, price, quantity, categoryId, imageUrl, createdAt, updatedAt

4. **orders** - الطلبات من العملاء
   - id, customerName, customerPhone, customerAddress, totalAmount, status, createdAt, updatedAt

5. **orderItems** - عناصر الطلبات
   - id, orderId, productId, productName, productPrice, quantity, subtotal, createdAt

### الجداول المتقدمة:
6. **employees** - بيانات الموظفين
   - id, name, email, phone, position, department, salary, hireDate, status, createdAt, updatedAt

7. **roles** - الأدوار والصلاحيات
   - id, name, description, permissions, createdAt, updatedAt

8. **messages** - الرسائل الداخلية
   - id, senderId, recipientId, subject, content, isRead, createdAt

9. **notifications** - الإشعارات
   - id, userId, title, content, type, isRead, createdAt

10. **activityLogs** - سجل النشاط والتدقيق
    - id, userId, action, entityType, entityId, details, ipAddress, createdAt

11. **documents** - الوثائق والملفات
    - id, title, description, fileUrl, fileKey, departmentId, uploadedBy, createdAt, updatedAt

12. **departments** - الأقسام الداخلية
    - id, name, description, managerId, createdAt, updatedAt

13. **reports** - التقارير المحفوظة
    - id, title, type, period, data, generatedBy, createdAt

## الإجراءات الرئيسية (tRPC Routers)

### auth
- `me` - الحصول على بيانات المستخدم الحالي
- `logout` - تسجيل الخروج

### categories
- `list` - قائمة جميع الأقسام
- `getById` - الحصول على قسم محدد
- `create` - إنشاء قسم جديد (إدارة فقط)
- `update` - تحديث قسم (إدارة فقط)
- `delete` - حذف قسم (إدارة فقط)

### products
- `list` - قائمة جميع المنتجات
- `getById` - الحصول على منتج محدد
- `getByCategory` - المنتجات حسب القسم
- `search` - البحث عن منتجات
- `create` - إنشاء منتج جديد (إدارة فقط)
- `update` - تحديث منتج (إدارة فقط)
- `delete` - حذف منتج (إدارة فقط)

### orders
- `list` - قائمة جميع الطلبات (إدارة فقط)
- `getById` - الحصول على طلب محدد (إدارة فقط)
- `create` - إنشاء طلب جديد (عام)
- `updateStatus` - تحديث حالة الطلب (إدارة فقط)

### stats
- `getStoreStats` - إحصائيات المتجر (إدارة فقط)
- `getTopProducts` - المنتجات الأكثر مبيعاً (إدارة فقط)

### reports
- `getDailyReport` - تقرير المبيعات اليومي (إدارة فقط)
- `getWeeklyReport` - تقرير المبيعات الأسبوعي (إدارة فقط)
- `getMonthlyReport` - تقرير المبيعات الشهري (إدارة فقط)
- `getTopProducts` - أكثر المنتجات مبيعاً (إدارة فقط)
- `getInventoryStatus` - حالة المخزون (إدارة فقط)

## الميزات الرئيسية

### واجهة المتجر للعملاء:
✓ عرض المنتجات حسب الأقسام
✓ البحث والتصفية المتقدمة
✓ سلة التسوق
✓ إتمام الطلب بدون تسجيل دخول
✓ عرض علامة "نفذت الكمية" للمنتجات غير المتوفرة
✓ تفاصيل كاملة للمنتج مع الصور

### لوحة التحكم الإدارية:
✓ لوحة معلومات شاملة مع إحصائيات
✓ إدارة المنتجات والأقسام مع رفع الصور
✓ إدارة الطلبات وتحديث الحالة
✓ تقارير متقدمة (يومية، أسبوعية، شهرية)
✓ رسوم بيانية تفصيلية (Recharts)
✓ إدارة المخزون مع تنبيهات
✓ إشعارات تلقائية للطلبات الجديدة
✓ قائمة تنقل سهلة الاستخدام

## التقنيات المستخدمة

### Frontend:
- React 19 - مكتبة واجهة المستخدم
- TypeScript - لغة البرمجة
- Tailwind CSS 4 - تنسيق الأنماط
- Shadcn/ui - مكونات واجهة المستخدم
- Recharts - رسوم بيانية
- Wouter - التوجيه
- tRPC Client - اتصال بالخادم
- Framer Motion - الرسوم المتحركة
- React Hook Form - إدارة النماذج
- Zod - التحقق من البيانات

### Backend:
- Express 4 - خادم الويب
- tRPC 11 - RPC آمن من حيث النوع
- TypeScript - لغة البرمجة
- Drizzle ORM - إدارة قاعدة البيانات
- MySQL/TiDB - قاعدة البيانات
- Jose - توقيع JWT
- AWS SDK - تخزين S3

### الاختبارات:
- Vitest - إطار الاختبار
- 13 اختبار ناجح (100%)

## البرامج النصية المهمة

```bash
# التطوير
pnpm dev              # تشغيل خادم التطوير

# قاعدة البيانات
pnpm db:push          # تطبيق تغييرات قاعدة البيانات
pnpm db:generate      # توليد ملفات الهجرة
pnpm db:migrate       # تطبيق الهجرات

# الاختبارات
pnpm test             # تشغيل الاختبارات

# البناء والإنتاج
pnpm build            # بناء للإنتاج
pnpm start            # تشغيل الإنتاج

# التنسيق
pnpm format           # تنسيق الكود
pnpm check            # التحقق من TypeScript
```

## المسارات المهمة

### المسارات العامة:
- `/` - الصفحة الرئيسية للمتجر
- `/store` - صفحة المتجر
- `/product/:id` - تفاصيل المنتج
- `/cart` - سلة التسوق
- `/checkout` - إتمام الطلب

### مسارات الإدارة:
- `/admin` - لوحة التحكم الرئيسية
- `/admin/dashboard` - لوحة التحكم
- `/admin/categories` - إدارة الأقسام
- `/admin/products` - إدارة المنتجات
- `/admin/orders` - إدارة الطلبات
- `/admin/reports` - التقارير المتقدمة

## متغيرات البيئة المهمة

```env
# قاعدة البيانات
DATABASE_URL=mysql://user:password@host/database

# المصادقة
JWT_SECRET=your-secret-key
VITE_APP_ID=app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im

# Manus APIs
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=api-key
VITE_FRONTEND_FORGE_API_KEY=frontend-key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im

# المالك
OWNER_NAME=owner-name
OWNER_OPEN_ID=owner-id

# التحليلات
VITE_ANALYTICS_ENDPOINT=analytics-url
VITE_ANALYTICS_WEBSITE_ID=website-id
```

## الخطوات التالية الموصى بها

1. **نظام الموظفين والأدوار** - إدارة الموظفين وتعيين الصلاحيات والأدوار
2. **نظام الرسائل والإشعارات** - تطوير نظام تواصل داخلي شامل
3. **إدارة الوثائق** - نظام لرفع وتنظيم الملفات والوثائق
4. **بوابات الدفع** - دمج أنظمة الدفع الإلكترونية (مدى، فيزا، إلخ)
5. **تقارير قابلة للتنزيل** - تصدير التقارير بصيغة PDF و Excel
6. **نظام التقييمات** - السماح للعملاء بتقييم المنتجات

## ملاحظات مهمة

- جميع الملفات مكتوبة بـ TypeScript لضمان السلامة من حيث النوع
- يتم استخدام Tailwind CSS 4 مع OKLCH للألوان الأنيقة
- جميع الاختبارات تعمل بنجاح (13 اختبار)
- الموقع يدعم اللغة العربية بشكل كامل
- التصميم أنيق ومثالي مع واجهة احترافية

---

**آخر تحديث**: 2025-12-28
**الإصدار**: baf76584
**حالة المشروع**: جاهز للإنتاج ✓
