# Proiect Contabilitate și Facturare

Acesta este proiectul de practică dezvoltat de Jipeanu Viorel, student în anul 2, Facultatea de Informatică, Universitatea Danubius Galați.

## Tehnologii Folosite
- **Frontend & Backend**: Next.js (React) - Framework full-stack modern.
- **Bază de Date**: SQLite (gestionată prin Prisma ORM). Nu necesită instalare pe server, este conținută direct în fișierul `dev.db`.
- **Design**: CSS Vanilla (design modern, glassmorphism, mod întunecat parțial automat).

## Cum puteți rula aplicația local

1. Asigurați-vă că aveți instalat **Node.js** pe sistemul dumneavoastră.
2. Din acest folder, rulați pur și simplu fișierul **`START Local.bat`** cu dublu-click.
3. Se va deschide automat o consolă, urmată de o fereastră din browser către adresa: `http://localhost:3000`.

## Funcționalități Implementate
- **Dashboard**: Afișare total încasări, număr clienți, număr facturi.
- **Gestiune Clienți**: Creare și ștergere clienți.
- **Gestiune Produse**: Catalog de produse și servicii.
- **Facturare**:
  - Selectare client.
  - Adăugare multiplă de rânduri de produse, calcul automat de TVA și prețuri.
  - Emitere factură.
  - Vizualizare și **Printare Factură** (optimizat pentru a ascunde meniul la exportul în PDF sau listare).

## Structura Proiectului
- `src/app` - paginile principale ale aplicației (routing).
- `src/components` - componente reutilizabile de React (ex: formularele dinamice).
- `src/lib/prisma.ts` - instanțierea conexiunii la baza de date.
- `prisma/schema.prisma` - definiția tabelelor (Clienți, Produse, Facturi).

Vă mulțumesc pentru îndrumare, sper că am înțeles și am ales corect tema proiectului!