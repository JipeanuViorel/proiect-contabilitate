# Documentație Tehnică - Proiect Contabilitate

**Student:** Jipeanu Viorel
**Facultatea:** Media Design și Tehnologie, Informatică, Anul 2
**Universitatea** Danubius Galați

## 1. Descrierea Proiectului
Acest proiect constă într-o aplicație web de contabilitate primară și facturare. Scopul este de a oferi un instrument util și digitalizat pentru o firmă de dimensiuni mici spre medii (IMM) care dorește să emită facturi, să-și administreze catalogul de clienți și să vizualizeze statistici generale.

## 2. Arhitectura Software
Aplicația este dezvoltată folosind **Next.js** (App Router), o tehnologie modernă care îmbină elementele de interfață grafică (Frontend, executate în browser-ul utilizatorului) cu un Server Backend (executat în Node.js) capabil să interacționeze securizat cu baza de date.

Arhitectura folosește **Server Components** pentru citirea datelor (ceea ce conferă rapiditate) și **Server Actions** pentru modificarea datelor.

## 3. Schema Bazei de Date (SQLite)

Am proiectat un sistem relațional cu tabele, modelate folosind Prisma ORM:
1. **Client** (id, nume, cui, adresa, telefon) - stochează informațiile fiscale ale clienților.
2. **Produs** (id, nume, pret, cotaTva, unitateMasura) - acționează ca un catalog de nomenclatoare.
3. **Factura** (id, numar, serie, clientId, totalFaraTva, totalTva, totalGeneral) - reprezintă antetul facturii. Are o relație de 1-la-N cu tabelul Client (un client poate avea mai multe facturi).
4. **LinieFactura** (id, facturaId, produsId, cantitate, pretUnitar, cotaTva) - reprezintă rândurile de pe o factură. Are relație N-la-1 cu Factura.

## 4. Design-ul Vizual
Aspectul aplicației este creat respectând standardele actuale de Web Design:
- Efecte vizuale **Glassmorphism** (ferestre semi-transparente, umbre ambientale).
- Tematică întunecată (Dark Mode).
- Optimizare `@media print` exclusiv pentru printarea facturilor fizice.

## 5. Ghid de Evaluare
Pentru a rula și evalua acest proiect, vă rog să urmați acești pași:
1. Deschideți fișierul `START Local.bat` cu dublu-click.
2. Aplicația va fi disponibilă în browser pe portul 3000.
3. Puteți naviga în meniu pentru a vizualiza sistemul CRUD (Create, Read, Update, Delete) de clienți și produse.
4. Puteți simula emiterea unei facturi noi.
5. Puteți apăsa pe butonul "Printează Factura" pentru a salva o chitanță sub format PDF (meniul va fi ascuns automat pentru un aspect curat).

Vă mulțumesc pentru timpul acordat! Sper că am atins cu succes cerințele acestui proiect de practică.
