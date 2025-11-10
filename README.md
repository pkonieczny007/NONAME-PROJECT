# Burn & Claim System

System umożliwiający spalanie XEN na Optimism (EVM) i odbieranie nagród na X1 (Solana fork) poprzez kody weryfikacyjne z time-lock.

## Opis projektu

Projekt implementuje bezpieczny mechanizm cross-chain weryfikacji spalania tokenów XEN na blockchainie Optimism (EVM) z późniejszym claimem nagród na X1 (fork Solana). System używa podejścia z kodami weryfikacyjnymi i time-lock, aby zapewnić bezpieczeństwo i zapobiec nadużyciom.

### Kluczowe cechy

- **Cross-chain verification**: Spalanie na EVM, claim na SVM bez mostów
- **Time-lock security**: Kody aktywne dopiero po potwierdzeniach na Optimism
- **Hash-based codes**: Jednorazowe kody chronione funkcjami skrótu
- **User-controlled claims**: Użytkownik decyduje kiedy odebrać nagrody

## Architektura systemu

### Backend (Flask + Python)
- **Weryfikacja burnów**: Łączy się z RPC Optimism, sprawdza transakcje spalania XEN
- **Generowanie kodów**: Tworzy unikalne kody claim z kryptograficzną entropią
- **Baza danych**: Przechowuje weryfikacje, kody i statusy użytkowników
- **API REST**: Udostępnia endpoints dla frontendu

### Frontend (Next.js + React)
- **Interfejs użytkownika**: Formularze do wprowadzania adresów
- **Wallet integration**: Obsługa portfeli EVM (MetaMask) i SVM (Phantom)
- **Real-time status**: Wyświetlanie postępów weryfikacji i kodów
- **Responsive design**: Działa na desktop i mobile

### Program (Anchor + Rust)
- **Smart contract na X1**: Weryfikuje kody poprzez porównanie hash
- **Time-lock enforcement**: Sprawdza czy minął wymagany czas
- **State management**: PDA dla użytkowników z danymi weryfikacji
- **Security**: Jednorazowość kodów, rate limiting

## Wymagania systemowe

- **Python**: 3.10+ z Flask, Web3.py, SQLAlchemy
- **Node.js**: 18+ z Next.js, React, Solana wallet adapters
- **Rust**: Z Anchor framework dla Solana/X1 development
- **Blockchain access**: RPC endpoints dla Optimism i X1
- **Database**: SQLite/PostgreSQL dla przechowywania danych

## Instalacja i uruchomienie

### 1. Klonowanie repozytorium
```bash
git clone <repository-url>
cd burn-claim-system
```

### 2. Backend setup
```bash
cd backend
pip install -r requirements.txt

# Uruchomienie
python app.py
# Domyślnie na porcie 5000, lub PORT=5050 python app.py
```

### 3. Frontend setup
```bash
cd frontend
npm install

# Uruchomienie dev server
npm run dev
# Dostępne na http://localhost:3000
```

### 4. Program setup (opcjonalne dla development)
```bash
cd program
anchor build
anchor deploy
```

## Flow użytkownika

### Krok 1: Burn XEN na Optimism
1. Użytkownik łączy portfel EVM (MetaMask)
2. Spala XEN przez dbXEN lub bezpośredni burn
3. Otrzymuje hash transakcji

### Krok 2: Weryfikacja przez backend
1. Użytkownik wprowadza adres EVM w aplikacji
2. Backend sprawdza transakcje na Optimism RPC
3. Weryfikuje spalanie i czeka na potwierdzenia (time-lock)
4. Generuje unikalny kod claim

### Krok 3: Rejestracja na X1
1. Backend wywołuje program na X1
2. Zapisuje hash kodu w blockchain X1
3. Ustawia time-lock i warunki claim

### Krok 4: Claim na X1
1. Użytkownik łączy portfel Solana (Phantom)
2. Wprowadza kod w dApp
3. Program sprawdza hash i warunki
4. Przyznaje nagrody/NFT/status

## Bezpieczeństwo

### Mechanizmy ochrony

- **Time-lock**: Kod aktywny po 12+ blokach na Optimism (~24 minuty)
- **Hash verification**: Kod chroniony SHA-256, niemożliwe do odtworzenia
- **One-time use**: Każdy kod może być użyty tylko raz
- **User control**: Użytkownik decyduje o czasie claim
- **Rate limiting**: Ograniczenie liczby prób weryfikacji

### Zagrożenia i mitigacje

- **Reorg attacks**: Time-lock zapobiega reorganizacji łańcucha
- **Code theft**: Hash uniemożliwia kradzież kodu z blockchain
- **Double claims**: Flaga `is_claimed` w smart contract
- **Backend compromise**: Multisig dla admin operations

## API Reference

### Backend Endpoints

#### POST `/api/verify_burn`
Weryfikuje spalanie XEN i generuje kod claim.

**Request body:**
```json
{
  "evm_address": "0x...",
  "solana_pubkey": "ABC..."
}
```

**Response:**
```json
{
  "verified": true,
  "claim_code": "XEN-ABCD-EFGH-JKLM",
  "burn_amount": "1000000000000000000"
}
```

#### GET `/api/check_code/{code}`
Sprawdza status kodu claim.

**Response:**
```json
{
  "ready": true,
  "burn_amount": "1000000000000000000"
}
```

## Konfiguracja środowiska

Utwórz plik `.env` w katalogu `backend/`:

```env
# Blockchain RPC
OPTIMISM_RPC_URL=https://mainnet.optimism.io
X1_RPC_URL=https://x1-mainnet.rpc.com

# Contracts
XEN_CONTRACT_ADDRESS=0xf5c80c305803280B587d036d2dEe35842d3BD13d

# Database
DATABASE_URL=sqlite:///burn_verifier.db

# Security
SECRET_KEY=your-secret-key-here
ADMIN_PRIVATE_KEY=your-admin-key-here

# Server
PORT=5050
```

## Deployment

### Backend (VPS)
```bash
# Na serwerze Ubuntu/Debian
sudo apt update
sudo apt install python3 python3-pip nginx

# Skopiuj projekt
git clone <repo> /var/www/burn-claim
cd /var/www/burn-claim/backend

# Zainstaluj zależności
pip install -r requirements.txt

# Skonfiguruj nginx
sudo nano /etc/nginx/sites-available/burn-claim
# Dodaj konfigurację reverse proxy

# Uruchom przez PM2
pip install pm2
pm2 start app.py --name burn-claim-backend
```

### Frontend (Vercel/Netlify)
```bash
# Build
npm run build

# Deploy na Vercel
vercel --prod

# Lub na Netlify
netlify deploy --prod --dir=out
```

### Program (X1)
```bash
# Build i deploy
anchor build
anchor deploy --provider.cluster mainnet
```

## Rozwój i testowanie

### Uruchomienie testów
```bash
# Backend tests
cd backend
python -m pytest

# Frontend tests
cd frontend
npm test
```

### Development workflow
1. **Local development**: Uruchom backend i frontend lokalnie
2. **Testnet testing**: Deploy na devnet X1 i testnet Optimism
3. **Integration tests**: Testuj pełny flow z prawdziwymi transakcjami
4. **Security audit**: Przejrzyj kod pod kątem vulnerabilites

## Dokumentacja techniczna

Szczegółowe opisy znajdują się w katalogu `docs/`:

- `docs/kontekst.md`: Szczegółowy opis systemu i flow
- `docs/bezpieczenstwo.md`: Analiza bezpieczeństwa
- `docs/architektura.md`: Szczegóły techniczne komponentów

## Licencja

MIT License - zobacz LICENSE file.

## Kontakt

Dla pytań technicznych lub wsparcia development:
- GitHub Issues
- Discord: [link]
- Email: [contact]

---

**Uwaga**: To jest projekt proof-of-concept. Przed produkcyjnym użyciem należy przeprowadzić pełny security audit i testy penetracyjne.
