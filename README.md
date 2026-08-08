# bilsem-proje

BİLSEM (Bilim ve Sanat Merkezi) öğrenci projelerini kaydetmek ve listelemek için
küçük bir tam yığın (full‑stack) başlangıç uygulaması.

- **server/** — Express + TypeScript REST API (bellek içi veri deposu)
- **client/** — Vite + React + TypeScript arayüz

## Gereksinimler

- Node.js >= 20 (bu depo Node 22 ile test edilmiştir)
- npm 10+ (npm workspaces kullanılır)

## Kurulum

```bash
npm install
```

Tek komut kök `node_modules` ve her iki çalışma alanının bağımlılıklarını kurar.

## Geliştirme

Her iki sunucuyu birlikte başlatmak için:

```bash
npm run dev
```

Ayrı ayrı:

```bash
npm run dev:server   # API  -> http://localhost:3001
npm run dev:client   # Arayüz -> http://localhost:5173
```

Vite dev sunucusu `/api` isteklerini `http://localhost:3001` adresine yönlendirir.

## API

| Yöntem | Yol              | Açıklama                         |
| ------ | ---------------- | -------------------------------- |
| GET    | `/api/health`    | Sağlık kontrolü                  |
| GET    | `/api/projects`  | Tüm projeleri listeler           |
| POST   | `/api/projects`  | Yeni proje ekler (JSON gövde)    |

`POST /api/projects` gövdesi:

```json
{ "title": "Akıllı Sulama", "student": "Ayşe Kaya", "category": "Teknoloji" }
```

`category` şu değerlerden biri olmalıdır: `Bilim`, `Sanat`, `Teknoloji`.

## Kalite kontrolleri

```bash
npm run typecheck   # her iki çalışma alanı için tsc
npm run lint        # istemci ESLint
npm run build       # sunucu (tsc) + istemci (vite build)
```
