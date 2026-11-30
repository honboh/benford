# Vizualizace Benfordova zákona

Webová aplikace v Reactu, která z nahraného CSV spočítá četnost **počátečních číslic** (1–9) a porovná ji s Benfordovým zákonem.

**Nasazená aplikace:** https://bohacja23.sps-prosek.cz/4.rocnik/benford/

## Co aplikace umí
- vložit CSV přes **copy paste** do textového pole
- **nahrát CSV soubor**
- načíst **ukázková data** jedním tlačítkem
- zobrazit **graf** četnosti prvních číslic a porovnat ho s Benfordovým zákonem
- zobrazit **tabulku** s počty a procenty
- vybrat **sloupec**, ze kterého se počítá (výchozí je poslední; oddělovač čárka nebo středník)

## Benfordův zákon
V mnoha reálných datech začíná číslo na číslici *d* s pravděpodobností:

```
P(d) = log10(1 + 1/d)
```

| Číslice | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| % | 30,1 | 17,6 | 12,5 | 9,7 | 7,9 | 6,7 | 5,8 | 5,1 | 4,6 |

## Testovací data
`public/populace.csv` – počty obyvatel států světa v letech 1960+ (data Světové banky, převzato z [datasets/population](https://github.com/datasets/population)). Čísla jsou ve sloupci **Value** (vybraný automaticky). Pro srovnání zkus sloupec **Year** – roky Benfordovi neodpovídají.

## Spuštění
```
npm install
npm run dev
```
Aplikace poběží na `http://localhost:5173`.

## Struktura
- `src/App.jsx` – stránka aplikace (vstup dat, graf, tabulka)
- `src/benford.js` – výpočty (první číslice, četnosti, Benfordovy hodnoty)

## Použité technologie
React + Vite, [Recharts](https://recharts.org) (graf)
