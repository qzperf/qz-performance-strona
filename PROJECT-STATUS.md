# Stan projektu — Zdrowie Bez Ściemy

Aktualizacja: 17 grudnia 2026.

## Strona i publikacja

- Strona: https://zdrowiebezsciemy.pl. Adres z www przekierowuje na adres bez www.
- GitHub: https://github.com/qzperf/qz-performance-strona. Zmiany wysłane na `main` automatycznie wdraża projekt Vercel `qz16/zdrowie-bez-sciemy`.
- Domena i DNS są w Hostingerze. Przy zmianach DNS zachowaj rekordy poczty.
- Na tym laptopie pracujemy w istniejącym folderze `Pulpit → zdrowie-bez-sciemy`. Zasady edycji i publikacji są w [AGENTS.md](AGENTS.md), a uruchomienie lokalne i konfiguracja usług w [README.md](README.md).

## Co jest już opublikowane

- Strona główna, katalog dziewięciu kategorii e-booków i audiobooków, „O mnie”, QZ Performance i Kontakt.
- Na większych ekranach powiększono nawigację. Przycisk „Odkryj e-booki” ma większy tekst, ikonę i pole kliknięcia. Usunięto ozdobne kropki z nazw kategorii i publikacji oraz z logo w nagłówku i stopce.
- Logo QZ Performance w górnym menu prowadzi do podstrony z ofertą.
- „O mnie” ma nową biografię Mateusza, jego portret, trzy kafelki doświadczenia (16, 7 i 4 lata) oraz przyciski do QZ Performance i katalogu. Filary „Zrozumienie”, „Równowaga” i „Działanie” mają opisy „Łączę naukę z praktyką”, „Trenuję z głową” i „Daję konkretne wskazówki”.
- Galeria „Sport to część mojego życia” ma cztery kolumny na komputerze i dwie na telefonie. Kolejność: Koszykówka, Trening siłowy, Biegi, Golf, Windsurfing, Snowboard, Siatkówka, Tenis. Miejsca na autorskie zdjęcia sportowe są gotowe, a portret w sekcji biografii został już dodany.

## Etap uruchomienia

Publiczna strona działa w trybie podglądu. Katalog zawiera publikacje demonstracyjne, a strona ma ustawione `noindex`. Formularz kontaktowy, dodawanie i moderacja opinii, panel autora oraz sprzedaż nie są uruchomione online. Panel i zapisy lokalne działają osobno. Lokalne dane nie synchronizują się automatycznie z hostingiem.

## Co pozostało

- Dodać autorskie zdjęcia sportowe, właściwe dane kontaktowe, materiały oferty i pliki publikacji.
- Przed włączeniem formularzy uruchomić trwały zapis w Supabase oraz skonfigurować i sprawdzić kontakt, powiadomienia i moderację opinii.
- Przed włączeniem sprzedaży uzupełnić regulamin i politykę prywatności oraz przetestować płatności i dostarczanie plików.
- Przed pełnym startem potwierdzić z właścicielem zakres uruchomienia i decyzję o indeksowaniu strony.

Na początku nowej rozmowy przeczytaj ten plik i `AGENTS.md`, a potem sprawdź stan gałęzi `main` i ostatnie wdrożenie. Aktualizuj ten dokument po istotnych zmianach. Hasła, klucze i prywatne dane przechowuj poza repozytorium.
