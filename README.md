# 🍔 Бүргер AI

**[Монгол](#монгол) · [English](#english)**

**🌐 Сайт / Live site:** https://burger-ai-rho.vercel.app

## Монгол

React + TypeScript + Firebase ашигласан, монгол, англи хэлтэй бүргер захиалгын MVP веб апп.

[![Бүргер AI нүүр хуудас](docs/home.png)](https://burger-ai-rho.vercel.app)

### Боломжууд

- Имэйл, нууц үгээр бүртгүүлэх, нэвтрэх
- 18 орцоос өөрийн бүргерээ бүтээх
- Сагс: тоо өөрчлөх, хасах, хоослох
- Хүргэлтийн мэдээлэл бөглөж захиалах
- Өөрийн захиалгууд, тэдгээрийн төлөвийг харах
- Админ: бүх захиалгыг харж, төлөвийг ахиулах
  (Хүлээгдэж байна → Баталгаажсан → Бэлтгэж байна → Бэлэн болсон → Хүргэгдсэн)
- **MN / EN** товчоор хэл солих. Сонголт хөтчид хадгалагдана

### Дэлгэцийн зургууд

**Бүргер бүтээх:** орцоо сонгоход үнэ шууд бодогдоно.

![Бүргер бүтээх хуудас](docs/builder.png)

**Сагс:** тоо ширхгээ өөрчилж, захиалга руу шилжинэ.

![Сагс](docs/cart.png)

**Миний захиалгууд:** захиалга бүрийн төлөв, хүргэлтийн мэдээлэл.

![Миний захиалгууд](docs/orders.png)

**Админ:** бүх захиалгыг харж, төлөвийг ахиулна.

![Захиалгын удирдлага](docs/admin.png)

**Утсан дээр:**

<img src="docs/mobile.png" alt="Утасны дэлгэц" width="280">

### Firebase тохиргоо

1. [Firebase Console](https://console.firebase.google.com/) дээр төсөл үүсгээд **Web app** нэмнэ.
2. **Authentication → Sign-in method** дээр **Email/Password**-г идэвхжүүлнэ.
3. **Firestore Database → Create database** дарна.
4. **Firestore Database → Rules** дээр [firestore.rules](firestore.rules)-ийн агуулгыг хуулж **Publish** дарна.
5. `.env.example`-ийг `.env` нэрээр хуулж, **Project settings → Your apps** доторх утгуудаар бөглөнө.

### Ажиллуулах

```bash
npm install
npm start
```

http://localhost:3000 хаягаар нээгдэнэ. `.env` өөрчилбөл `npm start`-ийг дахин ажиллуулна.

| Команд | Үүрэг |
| --- | --- |
| `npm test` | Тест ажиллуулах |
| `npm run build` | Production хувилбар бэлтгэх |

### Байршуулалт (Vercel)

`master` салбар руу push хийх бүрт Vercel сайтыг автоматаар шинэчилнэ.
`.env` доторх 6 хувьсагч Vercel-ийн **Settings → Environment Variables** хэсэгт байх ёстой.

### Админ эрх өгөх

1. Апп дээр энгийн хэрэглэгчээр бүртгүүлнэ.
2. **Firestore Database → users** доторх өөрийн бичлэгийн `role` талбарыг `customer`-оос `admin` болгоно (бүгд жижиг үсгээр, `Admin` гэвэл ажиллахгүй).
3. Цэсэнд **Админ** холбоос шууд гарч ирнэ.

Аппын кодоос `role`-ийг өөрчлөх боломжгүй, rules үүнийг хориглодог.

### Орчуулга

Бүх орчуулга [src/i18n.tsx](src/i18n.tsx) дотор байна. Шинэ текстийг `t('Монгол текст')` гэж бичээд
англи орчуулгыг нь тэнд нэмнэ. Орчуулга дутуу бол TypeScript алдаа заана.

Үнэ төгрөгөөр хадгалагдана. Англи хэл дээр `USD_RATE` тогтмол ханшаар (1$ = 3,450₮) доллараар харагдана.

### Мэдэж байх зүйл

Захиалгын үнийг хөтөч дээр тооцдог. Онлайн төлбөр холбохоосоо өмнө үнийг сервер талд
(жишээ нь Cloud Functions) дахин тооцдог болгох хэрэгтэй.

---

## English

A burger ordering MVP web app built with React, TypeScript and Firebase. The interface is available in Mongolian and English.

[![Burger AI home page](docs/home.png)](https://burger-ai-rho.vercel.app)

### Features

- Sign up and log in with email and password
- Build your own burger from 18 ingredients
- Cart: change quantities, remove items, clear everything
- Checkout with delivery details
- View your own orders and their status
- Admin: see all orders and move each one to its next status
  (Pending → Confirmed → Preparing → Ready → Delivered)
- Switch languages with the **MN / EN** buttons; the choice is remembered in the browser

### Screenshots

**Burger builder:** the price updates as you pick ingredients.

![Burger builder page](docs/builder-en.png)

**Cart:** adjust quantities and continue to checkout.

![Cart page](docs/cart.png)

**My orders:** the status and delivery details of each order.

![My orders page](docs/orders.png)

**Admin:** see all orders and update their status.

![Order management page](docs/admin.png)

**On a phone:**

<img src="docs/mobile.png" alt="Home page on a phone" width="280">

### Firebase setup

1. Create a project in the [Firebase Console](https://console.firebase.google.com/) and add a **Web app**.
2. Enable **Email/Password** under **Authentication → Sign-in method**.
3. Click **Firestore Database → Create database**.
4. Paste the contents of [firestore.rules](firestore.rules) under **Firestore Database → Rules** and click **Publish**.
5. Copy `.env.example` to `.env` and fill it in with the values from **Project settings → Your apps**.

### Run locally

```bash
npm install
npm start
```

The app opens at http://localhost:3000. Restart `npm start` after changing `.env`.

| Command | Purpose |
| --- | --- |
| `npm test` | Run the tests |
| `npm run build` | Create a production build |

### Deployment (Vercel)

Every push to the `master` branch updates the site automatically.
The 6 variables from `.env` must also be set in Vercel under **Settings → Environment Variables**.

### Making a user an admin

1. Sign up in the app as a regular user.
2. In **Firestore Database → users**, change the `role` field of your record from `customer` to `admin` (all lowercase; `Admin` will not work).
3. The **Admin** link appears in the menu right away.

The `role` cannot be changed from the app itself; the security rules forbid it.

### Translations

All translations are in [src/i18n.tsx](src/i18n.tsx). Write new text as `t('Mongolian text')` and add its English
version there. TypeScript reports an error if a translation is missing.

Prices are stored in Mongolian tugrik (₮). The English version shows them in dollars at a fixed rate, `USD_RATE` ($1 = 3,450₮).

### Good to know

Order totals are calculated in the browser. Before adding online payments, recalculate them on the server
(for example, with Cloud Functions).
