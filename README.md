# 🍔 Бүргер AI

React + TypeScript + Firebase ашигласан монгол хэлтэй бүргер захиалгын MVP веб апп.

**🌐 Сайт:** https://burger-ai-rho.vercel.app

## Боломжууд

- Имэйл, нууц үгээр бүртгүүлэх, нэвтрэх
- 18 орцоос өөрийн бүргерээ бүтээх
- Сагс: тоо өөрчлөх, хасах, хоослох
- Хүргэлтийн мэдээлэл бөглөж захиалах
- Өөрийн захиалгууд, тэдгээрийн төлөвийг харах
- Админ: бүх захиалгыг харж, төлөвийг ахиулах
  (Хүлээгдэж байна → Баталгаажсан → Бэлтгэж байна → Бэлэн болсон → Хүргэгдсэн)

## Firebase тохиргоо

1. [Firebase Console](https://console.firebase.google.com/) дээр төсөл үүсгээд **Web app** нэмнэ.
2. **Authentication → Sign-in method** дээр **Email/Password**-г идэвхжүүлнэ.
3. **Firestore Database → Create database** дарна.
4. **Firestore Database → Rules** дээр [firestore.rules](firestore.rules)-ийн агуулгыг хуулж **Publish** дарна.
5. `.env.example`-ийг `.env` нэрээр хуулж, **Project settings → Your apps** доторх утгуудаар бөглөнө.

## Ажиллуулах

```bash
npm install
npm start
```

http://localhost:3000 хаягаар нээгдэнэ. `.env` өөрчилбөл `npm start`-ийг дахин ажиллуулна.

| Команд | Үүрэг |
| --- | --- |
| `npm test` | Тест ажиллуулах |
| `npm run build` | Production хувилбар бэлтгэх |

## Байршуулалт (Vercel)

`.env` доторх 6 хувьсагчийг Vercel-ийн **Settings → Environment Variables** хэсэгт нэмээд:

```bash
vercel deploy --prod
```

## Админ эрх өгөх

1. Апп дээр энгийн хэрэглэгчээр бүртгүүлнэ.
2. **Firestore Database → users** доторх өөрийн бичлэгийн `role` талбарыг `customer`-оос `admin` болгоно (бүгд жижиг үсгээр, `Admin` гэвэл ажиллахгүй).
3. Цэсэнд **Админ** холбоос шууд гарч ирнэ.

Аппын кодоос `role`-ийг өөрчлөх боломжгүй, rules үүнийг хориглодог.

## Мэдэж байх зүйл

Захиалгын үнийг хөтөч дээр тооцдог. Онлайн төлбөр холбохоосоо өмнө үнийг сервер талд
(жишээ нь Cloud Functions) дахин тооцдог болгох хэрэгтэй.
