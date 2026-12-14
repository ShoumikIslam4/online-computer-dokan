# Print, Online Computer Dokan, Rangpur (Phase 1)

Computer dokaner service online order neyar website. Customer phone theke order dibe, file upload korbe, bKash/Nagad/Rocket/Bank e payment kore Transaction ID dibe. Tumi admin panel theke order dekhe kaj kore status "Ready" kore diba.

**Ja ja ache:**
- Masthead UI: warm paper background, charcoal text, ekta deep green accent (order button, dam, active menu), Noto Serif Bengali heading + Hind Siliguri body, nijer SVG logo (kagojer sheet-e P), upore thin info strip + boro majhkhane Print wordmark + menu row, full width photo hero-te majhkhane search, category accordion-e service ar dam, boro number shoho popular ranking card, mobile-e floating pill dock, instant search (Bangla/English/Banglish), website-e dhokar somoy logo animation shoho loading/splash page (session-e ekbar)
- Home page, dokaner nam, kholar somoy, sob service dam shoho, Call/WhatsApp button (number Settings e bosale)
- Database connect na thakleo home/order page e default 25 service dam shoho dekha jay; order tokhon friendly message diye bondho thake, database connect kore redeploy dilei order chalu
- 6 category service: Print, Photo & Design, Typing & Office, Online Form, Ticket & Bill, Computer Service
- Order form, nam, mobile, service, poriman, file upload (PDF/chobi/Word/Excel/PowerPoint, sorbochcho 8MB), pickup/delivery, bKash/Nagad/Rocket/Bank/Cash payment, Transaction ID
- Order tracking, order code + mobile number diye status (Pending → Kaj Cholche → Ready → Delivery Done)
- Admin panel, dashboard (ajker/masher income, pending order), orders, payment confirm, status change, file download, service er dam bodlano, settings, customer list
- Customer er OTP/PIN kokhonoi neya hoy na
- Bangla ⇄ English language, header ar Settings (`/settings`) theke bodlano jay, choice phone-e mone thake; service-er nam/description-o dui bhashay
- Print cost calculator, page × copy × (sada-kalo/rongin/photocopy) hisab kore sei hisabei order; favourite service (♥) ar recently-viewed shortcut phone-e joma thake; share button
- Free tools (`/tools`), passport chobi maker (4 copy print sheet), chobi resize/compress, CV builder (print/PDF), QR code maker, chobi theke PDF, print calculator. Sob phone-ei hoy, file upload hoy na
- PWA manifest, phone-er home screen e app hishebe bosano jay
- Test: `npm test` (default catalogue, mobile validation, total hisab, tools/search helper)

**Mone rekho:** Seed e deya dam gula sadharon default dam. Admin panel → Services theke nijer elakar dam onujayi bodle nio. bKash/Nagad/Rocket number ar bank details (bank er nam, account nam, account number, branch) Admin → Settings e bosate hobe, na hole customer ke "payment set kora hoyni" dekhabe. Dokaner nam default "Print", thikana "Rangpur", Settings theke bodlano jay.

Customer er upload kora file database e thake, public na, sudhu admin login kore download kora jay. Phase 2 te file Cloudinary/S3 te neya uchit.

## Local e chalano

```bash
npm install
cp .env.example .env   # .env te DATABASE_URL, ADMIN_PASSWORD, SESSION_SECRET bosao
npx prisma db push
npm run db:seed
npm run dev
```

Browser e `http://localhost:3000` kholo. Admin panel: `http://localhost:3000/admin` (password = `.env` er `ADMIN_PASSWORD`).

Database lagbe PostgreSQL, free te Neon (neon.tech) ba Supabase theke ekta baniye connection string ta `DATABASE_URL` e bosao.

## GitHub e tola

Muse er GitHub integration diye notun repo banano jay na (403 error ashe), tai repo ta tomakei banate hobe:

1. github.com e giye notun **private** repo banao, nam dao `online-computer-dokan` (README/gitignore kichu add koro na, ekdom khali repo)
2. Tarpor terminal e:

```bash
cd online-computer-dokan
git init
git add .
git commit -m "Online Computer Dokan Phase 1"
git branch -M main
git remote add origin https://github.com/ShoumikIslam4/online-computer-dokan.git
git push -u origin main
```

## Vercel e deploy

1. vercel.com e giye **Add New → Project**, GitHub repo `online-computer-dokan` import koro
2. **Environment Variables** e 3 ta bosao:
   - `DATABASE_URL`, Neon/Supabase er PostgreSQL connection string
   - `ADMIN_PASSWORD`, admin panel er password (shokto password dao)
   - `SESSION_SECRET`, lomba random lekha
3. **Deploy** chap dao
4. Database table + default service **build er somoy auto** baniye nibe (`scripts/db-setup.mjs`). Vercel e Storage theke Neon database connect korle (prefix shoho env naam asleo cholbe) sudhu **Redeploy** dilei hobe, alada kore `prisma db push` / seed chalate hobe na.

5. Website khule `/admin` e login kore **Settings** e dokaner nam, phone/WhatsApp, thikana, bKash/Nagad/Rocket number ar bank details bosao, ar **Services** e dam gula thik kore nao.

Bas, customer der link ta diye dao. Order ashle admin panel e dekhte parba.

## Tech

Next.js + TypeScript + Tailwind CSS, Prisma + PostgreSQL. Vercel e deploy korar jonno banano.
