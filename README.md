# VYR LIVE — نسخة تطوير
1. ثبّت Node.js 20 أو أحدث.
2. افتح مجلد المشروع ونفّذ npm install ثم npm start.
3. افتح http://localhost:3000. أدخل اسم حساب يبث فعلياً.
4. للاستضافة التجريبية على Render استخدم npm install للبناء و npm start للتشغيل.

الربط يستخدم مكتبة غير رسمية؛ لم يتم تثبيت الاعتماديات أو اختبار بث حقيقي هنا. قد تتغير واجهتها أو تتطلب إعدادات إضافية. قيم الهدايا تعتمد على diamondCount الذي توفره المكتبة وليست تأكيداً لرصيد العملات الفعلي. الجلسات مؤقتة في ذاكرة الخادم، ولا يوجد تسجيل دخول أو Firebase أو تخزين دائم. روابط العرض تحمل رمز قراءة خاصاً؛ لا تنشرها. لا تستخدم هذه النسخة كخدمة عامة قبل إضافة المصادقة، تحديد معدل الطلبات، التخزين الدائم، والتحقق من توافق شروط تيك توك. GitHub Pages لا يشغل الخادم. قد تتعارض تعديلات الإعدادات المتزامنة مع أحداث البث في هذه النسخة التجريبية.

## 2.0 experimental additions
Replace public/index.html and public/style.css and add public/extras.js. Other files unchanged. Local alert previews, random selection, manual voting/chat, browser TTS, preset storage, test CSV export and local control buttons. MVP and countdown reuse existing top supporter and timer. No live chat ingestion, automatic voting, real alert overlay, separate countdown, authentication, or persistent server analytics added. TikTok connector remains unverified. Browser runtime not tested.

## V3 Animated Studio
Open `/studio.html` for 16 overlay types, 10 visual themes, 7 motion modes, independent transparent browser-source URLs and rotating social accounts. Demo data is explicitly selected by default. For live data, first open the original dashboard to create a session and connect a live TikTok account, then return to Studio and disable demo. The URL includes a read-only session token; do not publish it publicly. Session data is in memory and resets on server restart. Static social/text overlays work without a server; live overlays require the Node server. Render: create Web Service from repository, npm install, npm start. No Firebase/authentication or production persistence yet. TikTok connector is unofficial and has not been tested against a real stream. Overlay settings are encoded in each URL: copy a new URL after editing. The new studio does not implement image logos, gift alerts or chat overlays; legacy demo tools remain in the dashboard.

## 17.0 — Navigation and TikTok Login Kit
Deploy the Node server over HTTPS. Register its exact callback URL ending `/auth/tiktok/callback` in the TikTok developer application and configure `TIKTOK_CLIENT_KEY`, `TIKTOK_CLIENT_SECRET`, `TIKTOK_REDIRECT_URI` as server environment variables. Never commit secrets. Open the site on the server origin for login; GitHub Pages alone cannot run OAuth. Login sessions are in memory and expire after 24 hours or server restart. Cloud design storage is not implemented. OAuth and live connection require real-world testing and approved credentials.
