# Backend

Backend aplikacji korepetycyjnej jest rozwijany przy użyciu FastAPI. Kod API znajduje się w `backend/app`, a pliki bazy danych pozostają w `backend/baza_danych`.

## Wymagania

- Python 3.10 lub nowszy.
- `pip` dostępny w instalacji Pythona.

## Konfiguracja lokalna (Jednorazowo na swoim komputerze)

Polecenia wykonuj z głównego katalogu repozytorium (ten katalog lokalny co pobieracie na niego maina):

- PowerShell
  py -m venv backend\.venv
  .\backend\.venv\Scripts\Activate.ps1
  python -m pip install -r backend\requirements.txt

- Linux
  python3 -m venv backend/.venv
  source backend/.venv/bin/activate
  python -m pip install -r backend/requirements.txt

`.venv` jest prywatnym, lokalnym środowiskiem Pythona. Każda osoba z zespołu tworzy własne środowisko na swoim komputerze. Nie kopiujcie go między komputerami ani nie dodawajcie do Git — jest wykluczone w głównym `.gitignore`.

## Uruchamianie API

Po aktywowaniu środowiska, z głównego katalogu repozytorium uruchom:

```bash
python -m uvicorn app.main:app --app-dir backend --reload
```

API będzie dostępne pod adresem <http://127.0.0.1:8000>, a dokumentacja interaktywna pod <http://127.0.0.1:8000/docs>. Opcja `--reload` służy do lokalnego developmentu.

## Zależności

`backend/requirements.txt` jest wspólną listą bibliotek potrzebnych projektowi; należy ją wersjonować w Git. Po pobraniu zmian z aktualizacją tej listy aktywujcie swoje `.venv` i ponownie wykonajcie:

```bash
python -m pip install -r backend/requirements.txt
```

Jeśli dodajecie nową bibliotekę, zainstalujcie ją w aktywnym `.venv` i dopiszcie jej nazwę do `backend/requirements.txt`. Do commita dodawajcie zmiany w pliku requirements.txt, a nie katalog `.venv`.

Po zakończeniu pracy w terminalu możesz wyłączyć środowisko poleceniem `deactivate` lub zamknąć terminal.

## Dostępne trasy startowe

- `GET /` — zwraca komunikat potwierdzający działanie backendu.
- `GET /health` — zwraca status zdrowia API.

## Skrócona instrukcja pracy/ Long story short

### Przy każdej nowej sesji pracy

Otwórz terminal w głównym katalogu repozytorium i aktywuj wcześniej utworzone środowisko:

- Powershell
  .\backend\.venv\Scripts\Activate.ps1

- Linux
  source backend/.venv/bin/activate

Następnie uruchom serwer:

- Powershell
  python -m uvicorn app.main:app --app-dir backend --reload

- Linux
  python -m uvicorn app.main:app --app-dir backend --reload

### Podczas pracy nad backendem

- Edytuj kod API w `backend/app`. Przy włączonym `--reload` serwer uruchomi się ponownie po zapisaniu zmian.
- Jeśli projekt otrzyma zmiany w `backend/requirements.txt`, aktywuj swoje `.venv` i zainstaluj aktualną listę bibliotek: `python -m pip install -r backend\requirements.txt`.
- Gdy dodajesz bibliotekę, zainstaluj ją w aktywnym `.venv` i dopisz jej nazwę do `backend/requirements.txt`, aby reszta zespołu mogła ją zainstalować.
- W Git zapisuj kod i zmiany w `requirements.txt`; nie dodawaj katalogu `.venv`.

# Jeżeli coś nie zadziałało piszcie na dsc postaram się pomóc
