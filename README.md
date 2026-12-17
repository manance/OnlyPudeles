# OnlyPudeles
 
Tīmekļa lietotne pudeļu apskatei. Lietotne ir izveidota ar **React Router** (framework režīmā, ar servera puses renderēšanu) un datus saņem no Laravel API.
 
Lietotne ir **tikai lasīšanas režīmā**: var apskatīt pudeļu sarakstu un atvērt vienas pudeles lapu. Pudeles pievieno un rediģē administrators Laravel Filament panelī (`/op-admin`).
 
## Saturs
 
1. [Izmantotās tehnoloģijas](#izmantotās-tehnoloģijas)
2. [Prasības](#prasības)
3. [Palaišana lokāli](#palaišana-lokāli)
4. [Koda izmaiņas, kas nepieciešamas darbam ar API](#koda-izmaiņas-kas-nepieciešamas-darbam-ar-api)
5. [Lietotāja rokasgrāmata](#lietotāja-rokasgrāmata)
6. [Produkcijas versija un Docker](#produkcijas-versija-un-docker)
7. [Biežākās problēmas](#biežākās-problēmas)
 
---
 
## Izmantotās tehnoloģijas
 
- React 19 un React Router 8 (framework režīms, `ssr: true`)
- TypeScript
- Vite
- Tailwind CSS 4
- Laravel API (atsevišķs projekts, šeit nav iekļauts)
 
## Prasības
 
- **Node.js** 20.19 vai jaunāks (ieteicams 22 LTS) un **npm**
- **Darbojošies Laravel API**, kas pieejams, piemēram, adresē `http://127.0.0.1:8000`
 
Pārbaude:
 
```bash
node -v
npm -v
```
 
### Ko no API sagaida šī lietotne
 
API jābūt pieejamiem diviem maršrutiem, kas atgriež JSON:
 
| Metode | Adrese | Atbilde |
|--------|--------|---------|
| GET | `/api/pudeles` | Pudeļu masīvs |
| GET | `/api/pudeles/{id}` | Viena pudele (objekts) |
 
Katrai pudelei jābūt laukiem:
 
```json
{
  "id": 1,
  "name": "Pudeles nosaukums",
  "description": "Apraksts (var būt null)",
  "img_url": "http://127.0.0.1:8000/bottles/attels.jpg"
}
```
 
`img_url` jābūt **pilnai saitei** uz attēlu, jo pārlūkprogramma to ielādē tieši no šīs adreses.
 
Laravel API jāpalaiž atsevišķi, piemēram, Laravel projekta mapē:
 
```bash
php artisan serve
```
 
## Palaišana lokāli
 
### 1. Lejupielādē projektu
 
```bash
git clone <REPOZITORIJA-ADRESE>
cd OnlyPudeles
```
 
Ja projekts ir lejupielādēts kā ZIP, to izpako un atver termināli mapē `OnlyPudeles-main`.
 
### 2. Instalē atkarības
 
```bash
npm install
```
 
### 3. Izveido `.env` failu
 
Projekta saknē (blakus `package.json`) izveido failu `.env` ar šādu saturu:
 
```
API_URL=http://127.0.0.1:8000/api
```
 
Ja Laravel darbojas citā portā vai adresē, nomaini šo vērtību. Adresei jābeidzas ar `/api`, bez slīpsvītras beigās.
 
> `.env` failu nedrīkst ievietot Git repozitorijā. Pārbaudi, ka tas ir ierakstīts `.gitignore`.
 
### 4. Palaid izstrādes serveri
 
```bash
npm run dev
```
 
Lietotne būs pieejama adresē: **http://localhost:5173**
 
Pudeļu saraksts atrodas adresē: **http://localhost:5173/pudeles**
 
> Ja izmaini `.env` failu, izstrādes serveri aptur (`Ctrl + C`) un palaid vēlreiz.
 
## Lietotāja rokasgrāmata
 
### Pudeļu saraksta apskate
 
1. Atver pārlūkprogrammu un dodies uz adresi `http://localhost:5173/pudeles`.
2. Lapā tiek parādītas visas pudeles. Katrai pudelei redzams attēls, nosaukums un apraksts.
 
### Vienas pudeles atvēršana
 
1. Pudeļu sarakstā uzspied uz pudeles **nosaukuma**.
2. Atvērsies pudeles lapa ar nosaukumu, attēlu un aprakstu.
3. Lai atgrieztos pie saraksta, izmanto pārlūkprogrammas pogu **Atpakaļ** vai atver `/pudeles`.
 
### Kļūdu paziņojumi
 
| Ko redzi | Ko tas nozīmē |
|----------|---------------|
| Sarkans teksts "Something went wrong! Please try again!" | Neizdevās sazināties ar API. Pārbaudi, vai Laravel serveris darbojas. |
| "Bottle not found." | Pudele ar šādu numuru neeksistē vai API neatgrieza datus. |
| Lapa "404" | Adrese nepastāv. Pārbaudi, vai adrese ir pareiza. |
 
### Pudeļu pievienošana un rediģēšana
 
Šajā lietotnē pudeles pievienot, mainīt vai dzēst **nevar**. To dara administrators Laravel administrācijas panelī:
 
1. Atver `http://127.0.0.1:8000/op-admin`.
2. Piesakies ar administratora kontu.
3. Sadaļā **Bottles** izveido jaunu pudeli (nosaukums, apraksts, attēls) vai rediģē esošu.
4. Atsvaidzini lapu `/pudeles` lietotnē, lai redzētu izmaiņas.
 
## Produkcijas versija un Docker
 
### Būvēšana un palaišana bez Docker
 
```bash
npm run build
API_URL=https://tava-api-adrese.lv/api npm start
```
 
Lietotne tiks palaista adresē `http://localhost:3000`. Produkcijā `.env` failu `npm start` nenolasa, tāpēc `API_URL` jānorāda kā vides mainīgais.
 
### Docker
 
```bash
docker build -t onlypudeles .
docker run -p 3000:3000 -e API_URL=http://host.docker.internal:8000/api onlypudeles
```
 
`host.docker.internal` ļauj konteineram piekļūt Laravel serverim, kas darbojas tavā datorā.
 
## Biežākās problēmas
 
| Problēma | Risinājums |
|----------|------------|
| `'Bottle' is a type and must be imported using a type-only import` | Izmanto `import type { Bottle } from "~/types";` |
| `Expected 0 type arguments, but got 1` | Funkcijai `api` jābūt deklarētai kā `api<T>(...)` failā `app/lib/api.ts`. |
| `'bottles' is possibly 'undefined'` | `loader` abos atgriešanas gadījumos (`try` un `catch`) jāatgriež vienāda struktūra. |
| Saraksts nelādējas, redzama kļūda | Pārbaudi, vai Laravel darbojas un vai `API_URL` failā `.env` ir pareizs. Pēc `.env` maiņas restartē `npm run dev`. |
| Vienas pudeles lapa ir tukša, API atgriež `[]` | Laravel maršruta parametra nosaukums neatbilst kontrollera metodei. Izmanto `Route::apiResource('pudeles', BottleController::class)->parameters(['pudeles' => 'bottle']);` |
| Attēli nerādās | Pārbaudi, vai `img_url` API atbildē ir pilna saite (piemēram, `http://127.0.0.1:8000/bottles/attels.jpg`) un vai Laravel `APP_URL` ir pareizs. |
| Atverot `/`, redzama React Router veidnes sākumlapa | Tā ir noklusējuma sākumlapa. Pudeļu saraksts atrodas adresē `/pudeles`. |
 