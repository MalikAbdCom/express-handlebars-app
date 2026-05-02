# Express Handlebars App

Project starter sederhana menggunakan Express.js dan Handlebars.

Contoh yang tersedia:

- Shared layout utama `main.hbs`
- Partial `header`, `footer`, `post-card`, dan `user-card`
- Route statis dan route async yang mengambil data dari JSONPlaceholder
- Struktur sederhana `controllers` dan `services`
- Search, pagination, dan halaman 404

## Menjalankan project

```bash
npm install
npm run dev
```

Server akan jalan di `http://localhost:3000`.

## Routes

- `/`
- `/posts`
- `/users`
- `/users/:id`
- `/about`

Contoh query:

- `/posts?q=qui&page=2`
- `/users?q=Leanne`
