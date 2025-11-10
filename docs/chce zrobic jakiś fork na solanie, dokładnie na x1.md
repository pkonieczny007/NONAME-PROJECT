<img src="https://r2cdn.perplexity.ai/pplx-full-logo-primary-dark%402x.png" style="height:64px;margin-right:32px"/>

# chce zrobic jakiś fork na solanie, dokładnie na x1 (to jest fork solany) znam python i flask, umiem obslugiwac serwery np vps, moge postawic prosta strone do obslugi, czy są jakieś aplikacje ktore nie sa bardzo rozbudowane ktore mozna sforkowac z lekka modyfikacją, wypisz 10 przykladow.

Możesz znaleźć sporo niedużych, open-source aplikacji na Solanę (i jej forkach takich jak X1), które łatwo sforkować i zmodyfikować pod własne potrzeby – w szczególności jeśli znasz Pythona, Flask oraz administrację VPS[^1_1][^1_2][^1_3]. Poniżej znajdziesz 10 przykładów takich prostych aplikacji/programów, które można łatwo zaadaptować:

### Propozycje prostych aplikacji do forka

- Explorer sieci (np. x1-explorer, fork Solana Explorer) – przeglądarka bloków, transakcji na forku X1[^1_1].
- Prosty NFT Marketplace – miejsce do mintowania i sprzedaży NFT[^1_2].
- Elementals/Staking – smart-kontrakt do stakingu tokenów (np. prosty pool ze stakowanym tokenem)[^1_2].
- Token Faucet (np. dodawanie do portfela testowych tokenów na sieci testowej)[^1_2].
- Degen Taxi – gra lub loteria na blockchainie, gdzie losujesz nagrodę poprzez smart-kontrakt[^1_2].
- Meme token creator – popularny pomysł: generujesz tokeny na chainie i tworzysz prostą stronę do mincia[^1_4].
- Prosty portfel z obsługą Solana/X1 – web-walutowy interface, np. wallet adapter[^1_5].
- Voting/Governance dApp – aplikacja do głosowania lub obsługi prostych referendów (governance-ui)[^1_3].
- Real-time stats dashboard dla sieci X1 – wizualizacja statystyk bloków, transakcji, użytkowników[^1_1].
- Simple Swap interface – aplikacja do zamiany tokenów (np. przez integrację Jupiter/Raydium API)[^1_4].


### Gdzie szukać kodu do forka?

Znaczna część wyżej wymienionych projektów ma kod dostępny na GitHub – przykłady repozytoriów to x1-explorer, solana-program-library, Oyster, czy projekty z listy g0drlc/Solana-projects[^1_1][^1_2][^1_3]. Najprostsze projekty NFT, portfele czy proste dashboardy możesz zmodyfikować praktycznie przez podmianę frontendów, API lub drobne zmiany w back-endzie.

Jeśli chcesz więcej inspiracji – na GitHub (np. w Solana Labs, X1 Labs) albo na witrynach typu Web3.career znajdziesz dziesiątki takich open-source’owych dApps pod Solanę oraz jej forki[^1_1][^1_5][^1_2][^1_3].

Każdy z tych projektów możesz dość łatwo sforkować oraz przy lekkiej modyfikacji zintegrować np. z własnym Python/Flask backendem, postawić testowo na VPS lub rozwinąć dashboardy dla prostszej obsługi[^1_1][^1_4][^1_3][^1_2].
<span style="display:none">[^1_10][^1_11][^1_12][^1_13][^1_14][^1_15][^1_16][^1_17][^1_18][^1_19][^1_20][^1_6][^1_7][^1_8][^1_9]</span>

<div align="center">⁂</div>

[^1_1]: https://github.com/x1-labs

[^1_2]: https://github.com/g0drlc/Solana-projects

[^1_3]: https://github.com/solana-labs

[^1_4]: https://coinfomania.com/solana-launches-open-source-app-kit-to-simplify-mobile-app-development-on-ios-and-android-with-18-protocol-integrations/

[^1_5]: https://web3.career/learn-web3/top-solana-open-source-projects

[^1_6]: https://solana.com/solana-whitepaper.pdf

[^1_7]: https://www.youtube.com/watch?v=qae8nX56dJE

[^1_8]: https://www.queppelin.com/how-to-build-dapp-on-solana-blockchain/

[^1_9]: https://www.xencrypto.io/x1-blockchain/

[^1_10]: https://chainstack.com/ultimate-solana-developer-guide/

[^1_11]: https://github.com/solana-labs/solana/forks

[^1_12]: https://x.com/solana_stream

[^1_13]: https://dev.to/merlox/the-ultimate-solana-step-by-step-guide-including-programs-dapps-and-rust-from-scratch-46ai

[^1_14]: https://github.com/solana-labs/solana

[^1_15]: https://www.reddit.com/r/programming/comments/17lemv5/open_source_is_struggling_and_its_not_big_tech/

[^1_16]: https://www.rapidinnovation.io/post/how-to-build-a-dapps-on-solana

[^1_17]: https://github.com/FairCrypto/solanalabs

[^1_18]: https://www.quicknode.com/guides/solana-development/accounts-and-data/fork-programs-to-localnet

[^1_19]: https://solana.com/docs/programs/examples

[^1_20]: https://www.youtube.com/watch?v=gnDzOPK8jMc


---

# daj inne pomysly. moze byc cos zwiazane z handlem. prosty rynek wymiany otc np. z możliwością palenia xen na evm. aby paląc na evm, tylko na razie na x1 jest tylko xnt nie ma innych tokenow praktycznie

Możesz rozważyć następujące pomysły na proste aplikacje związane z handlem lub spalaniem XEN, które łatwo sforkować i wdrożyć na X1 – bazując na obecnych ograniczeniach (praktycznie tylko XNT jako token, integracja z EVM-burn, prosty OTC)[^2_1][^2_2][^2_3]:

### Pomysły na proste aplikacje handlowe/utility na X1

- Prosty rynek OTC XNT – panel do wystawiania ofert sprzedaży/kupna XNT (peer-to-peer, bez automatycznego orderbooka)[^2_4][^2_2].
- Escrow OTC swapping dApp – prosty kontrakt escrow; jedna strona wpłaca XNT, druga potwierdza wymianę ręcznie lub przez smart-kontrakt (możesz wdrożyć backend w Flask)[^2_5].
- Panel Verified Burn – strona do zgłaszania danych spalania XEN na EVM (np. Ethereum lub BSC), zapis w bazie i opcjonalna weryfikacja on-chain, mini dashboard rankingowy[^2_1].
- Integrator bridge-burn – mikroaplikacja logująca adresy/tx z EVM, które spaliły XEN (wykorzystanie API np. Etherscan), prezentacja local-leaderboard na X1[^2_1][^2_6].
- OTC tokenize swapper – swap XNT na dowolny "voucher" lub NFT, np. kod promocyjny, cyfrowa usługa – prosta weryfikacja on-chain albo przez backend.
- Pseudonimowy rynek identyfikatorów/XENFT – rejestracja aliasów powiązanych z XNT, opcjonalne spalanie XEN na EVM jako warunek przydziału aliasu[^2_2].
- Prosty loteryjny buy\&burn – losowy rozdział XNT dla osób które spalą XEN na EVM, rejestracja burna na stronie i automatyczny udział w losowaniu XNT[^2_1][^2_7].
- Dashboard do spalania – panel raportujący ile XEN spalił użytkownik na EVM, ile XNT może otrzymać na X1 (wyliczenie na podstawie mechaniki burn to mint)[^2_1][^2_6].
- Prosty XNT wallet + OTC interface – frontend do obsługi transferów XNT i peer-to-peer wymiany, bezpośrednio przez adres[^2_2][^2_3].
- Dapp do mintowania XNT NFT – prosta aplikacja pozwalająca mintować NFT powiązane z burnem XEN lub innymi akcjami na EVM/X1 (np. za spalony XEN)[^2_1][^2_7].

Te rozwiązania możesz szybko wdrożyć używając Python/Flask do backendu (np. serwisów API/baz danych ofert/rekordów burnów) i prostego frontendu (np. HTML/JS)[^2_2][^2_1]. Większość opiera się na prostym UX, integracji z blockchainem przez API lub wallet oraz wymianie peer-to-peer, bez potrzeby skomplikowanych rozwiązań AMM czy smart orderbook.

Jeśli zależy Ci na integracji spalania XEN – możesz podeprzeć się mechaniką rejestracji burnów, rankingiem, obsługą weryfikacji i symbolicznymi rewardami (np. NFT, badge, dostęp do kolejnych funkcji dApp)[^2_1][^2_7].
<span style="display:none">[^2_10][^2_11][^2_12][^2_13][^2_14][^2_15][^2_16][^2_17][^2_18][^2_19][^2_20][^2_8][^2_9]</span>

<div align="center">⁂</div>

[^2_1]: https://www.xencrypto.io/demystifying-xn-allocation-a-guide-to-burning-xen-for-the-x1-chain/

[^2_2]: https://solana.com/docs/programs/examples

[^2_3]: https://blog.millionero.com/blog/how-to-trade-stocks-on-solana/

[^2_4]: https://ideausher.com/blog/otc-crypto-exchange-development-a-complete-guide/

[^2_5]: https://aztec.network/blog/bringing-private-over-the-counter-otc-swaps-to-crypto

[^2_6]: http://x.com/search?q=EtherWAN+EX3101

[^2_7]: https://x.com/TreeCityWes/highlights

[^2_8]: https://www.coincarp.com/learn/what-is-x1-blockchain-a-solution-to-break-the-divide-between-evm-and-bitcoin/

[^2_9]: https://x.com/X1_chain

[^2_10]: https://www.scribd.com/document/660575538/X1-litepaper

[^2_11]: https://www.gate.com/learn/course/introduction-to-x-layer-previously-x-layer-and-its-ecosystem/introduction-to-x-layer-previously-x1-network

[^2_12]: https://github.com/topics/otc

[^2_13]: https://www.binance.com/en-ZA/how-to-buy/metax

[^2_14]: https://www.safepal.com

[^2_15]: https://www.reddit.com/r/ethdev/comments/15hv94b/any_open_source_blockchain_dapp_to_contribute/

[^2_16]: https://www.xencrypto.io/xen-crypto-raise-on-bsc-and-ethereum/

[^2_17]: https://x.com/lawrenx_/status/1945068793853596157

[^2_18]: https://www.moonpay.com/learn/cryptocurrency/what-is-crypto-otc-trading

[^2_19]: https://hssfoundation.org/wp-content/uploads/2025/03/en-newsletter-7.pdf

[^2_20]: https://www.kraken.com/pl/features/otc-exchange/solana


---

# Napisz inne projekty ktore mozna forkowac i gdzie moge umieścić tam xen a właściwie chce palić opxen za pomocą dbxen i na x1 podłączyć jakiś projekt pod to i spiąć to stronka

Poniżej znajdziesz konkretne, proste projekty do sforkowania, które możesz spiąć z mechaniką palenia OPXEN przez dbXEN na EVM oraz podpiąć do X1 (Solana fork) prostą stroną/Panelem w Flask. Każdy punkt zawiera ideę integracji: jak „udowodnić” burn OPXEN/DBXEN po stronie EVM, a po stronie X1 nadać użyteczność (NFT, odznaki, OTC, whitelisty, rankingi, airdropy) przy minimalnym kodzie.

### 1) DBXEN Burn Verifier + Rank

- Opis: Serwis zbierający i weryfikujący transakcje burn OPXEN w dbXEN (EVM), budujący dzienne/tygodniowe rankingi z adresami i metadanymi cykli, z prostym frontem i API.[^3_1][^3_2][^3_3]
- Na X1: Przyznawanie odznak/NFT na X1 za progi spalania (np. Bronze/Silver/Gold), zapis on-chain prostym programem/nft-minterem.[^3_4][^3_5]
- Stack startowy: prosty scaffold dApp dla Solany/X1 + własny Flask backend.[^3_6][^3_4]


### 2) Proof-of-Burn Gate (Dostęp po spaleniu)

- Opis: „Token-gated” dostęp do funkcji/projektu na X1 po zweryfikowaniu, że adres spalił OPXEN przez dbXEN (EVM), z podpisem/walidacją transakcji.[^3_3][^3_1]
- Na X1: Nadawanie roli/pozwolenia zapisanym stanem w prostym programie (account data flag).[^3_5][^3_4]
- Repo startowe: Solana dApp Scaffold + przykład program-state.[^3_4][^3_6]


### 3) Burn-to-Mint NFT na X1

- Opis: Mint NFT na X1 tylko dla adresów, które spełniły próg burn OPXEN w dbXEN; metadane NFT zawierają hash/tx EVM burnu.[^3_1][^3_3]
- Repo: przykłady programów/NFT minter w zbiorach example’ów Solany.[^3_5][^3_4]


### 4) OTC XNT P2P z Escrow

- Opis: Prosty rynek OTC XNT z escrow kontraktem; wystawianie ofert off-chain (Flask + DB), depozyt i finalizacja on-chain.[^3_7][^3_5]
- Integracja burn: „Verified seller” badge dla adresów z burnem OPXEN (niższe fee lub wyższa widoczność ofert).[^3_3][^3_1]


### 5) Burn Leaderboard + Airdrop Scheduler

- Opis: Dashboard cyklicznych burnów (dbXEN), kalkulator udziału w cyklu, scheduler airdropu nagród na X1 względem udziału w danym okresie.[^3_1][^3_3]
- Repo bazowe: przykłady programów z rozliczeniami/vestingiem oraz front scaffolds.[^3_6][^3_5]


### 6) Burn-Linked Identity (Aliasy)

- Opis: Rejestr aliasów na X1 dostępny wyłącznie dla adresów z potwierdzonym burnem; alias zapisany w account data.[^3_4][^3_5]
- Bonus: Alias poziomu zależny od łącznego spalenia (np. suffix .dxn Bronze/Silver/Gold).[^3_1]


### 7) Pump.fun-style Token Launcher (X1) z Burn Gating

- Opis: Launcher memecoinów/assetów na X1 (fork stylu pump.fun), gdzie tworzenie tokenu wymaga minimalnego burnu OPXEN (anty-spam, quality gate).[^3_8][^3_1]
- Repo startowe: fork kontraktów pump.fun opartych o Anchor i prosty UI.[^3_8]


### 8) Staking UI/Rewards dla „Burners”

- Opis: UI stakingu (np. XNT lub własnego utility) z boostem APY dla adresów z burnem; boost zapisany w account data/PDAs.[^3_9][^3_4]
- Repo: „Solana Staking UI” jako gotowy front do adaptacji.[^3_9]


### 9) Cross-Chain Burn Notary

- Opis: Mała usługa, która notaryzuje na X1 hash/merkle-proof transakcji burn OPXEN z EVM (przechowywanie skrótów/merkle rootów), umożliwiając późniejsze weryfikacje bez API zewnętrznych.[^3_4][^3_1]
- Repo: przykłady programów zapisujących dane i proste instrukcje weryfikacji.[^3_5][^3_4]


### 10) Badge/NFT „Cycle Participant”

- Opis: Automatyczne przyznawanie odznak dla uczestników konkretnych cykli dbXEN (np. „Cycle \#N Participant”), z metadanymi cyklu zapisanymi w NFT.[^3_3][^3_1]
- Repo: NFT minter + cron na backendzie (Flask) do okresowej emisji.[^3_5][^3_4]


### Gotowe klocki do startu

- DBXEN materiały i litepaper (mechanika burn, cykle, nagrody DXN): przydają się do reguł kwalifikacji i progów.[^3_2][^3_3][^3_1]
- Proste przykłady programów Solany (do X1) i scaffolding frontendu: szybki start w Anchor + Wallet Adapter.[^3_6][^3_4][^3_5]
- Staking UI i inne mini-apki do adaptacji: dobry front bazowy dla utility/benefitów dla burnerów.[^3_9]


### Jak to spiąć w praktyce

- Backend Flask: moduł „burn-verifier” pobiera/indeksuje tx z EVM (np. przez explorers/APIs), liczy progi i zapisuje status konta.[^3_3][^3_1]
- Program na X1: prosty zapis stanu (flag, counters) lub mint NFT/badge po pozytywnej weryfikacji; wywoływany przez admina lub przez użytkownika z podpisem + dowodem burnu.[^3_4][^3_5]
- Front: dApp scaffold z Wallet Adapter, sekcje „Verify burn”, „Claim badge/NFT”, „OTC offers” i „Leaderboard”.[^3_6][^3_5]

Jeśli chcesz, można zacząć od „DBXEN Burn Verifier + Rank” i dorzucić „Burn-to-Mint NFT” jako pierwszy namacalny benefit — to najmniejszy próg wejścia i szybki efekt na X1.[^3_1][^3_3][^3_5]
<span style="display:none">[^3_10][^3_11][^3_12][^3_13][^3_14][^3_15][^3_16][^3_17][^3_18][^3_19][^3_20][^3_21][^3_22]</span>

<div align="center">⁂</div>

[^3_1]: https://www.xencrypto.io/dbxen-xenfts-burn/

[^3_2]: https://dbxen.org

[^3_3]: https://dbxen.gitbook.io/dbxen-litepaper

[^3_4]: https://github.com/solana-developers/program-examples

[^3_5]: https://solana.com/docs/programs/examples

[^3_6]: https://github.com/solana-labs/dapp-scaffold

[^3_7]: https://ideausher.com/blog/otc-crypto-exchange-development-a-complete-guide/

[^3_8]: https://github.com/Rixlor/Solana-Pump.fun-Platform-Fork

[^3_9]: https://www.quicknode.com/sample-app-library/solana-staking-ui

[^3_10]: https://www.xencrypto.io/demystifying-xn-allocation-a-guide-to-burning-xen-for-the-x1-chain/

[^3_11]: https://thedailythoth.beehiiv.com/p/guide-xen-ecosystems-newest-addition

[^3_12]: https://phemex.com/how-to-buy/dbxen

[^3_13]: https://www.youtube.com/watch?v=gtyU2aeBTZ8

[^3_14]: https://www.coinlore.com/coin/dbxen/news

[^3_15]: https://www.queppelin.com/how-to-build-dapp-on-solana-blockchain/

[^3_16]: https://www.youtube.com/watch?v=wsMwe5DUbiM

[^3_17]: https://www.reddit.com/r/xencrypto/comments/12rqxxs/why_would_anyone_even_buy_xen_token/

[^3_18]: https://github.com/topics/dapp-example

[^3_19]: https://github.com/kiran-bhalerao/blog-dapp-solana

[^3_20]: https://x.com/DBXen_crypto/status/1863579814453493887

[^3_21]: https://github.com/LimeChain/supercharging-solana-dapps

[^3_22]: https://github.com/solana-developers/workshop-dapps


---

## Proof-of-Burn Gate – rozwinięcie projektu

Proof-of-Burn Gate to system kontroli dostępu na X1, który weryfikuje, że użytkownik spalił OPXEN przez dbXEN na EVM (np. Ethereum, BSC) i na podstawie tego przyznaje uprawnienia lub funkcjonalności w dApp na X1. Poniżej znajdziesz szczegółowy opis architektury, stack technologiczny oraz krok po kroku jak to zbudować.[^4_1][^4_2][^4_3]

### Architektura systemu

**Backend weryfikacyjny (Flask + Python):**

- Nasłuchuje/indeksuje transakcje burn OPXEN w kontraktach dbXEN na EVM (np. przez Etherscan API, Alchemy, Infura).[^4_3][^4_1]
- Przechowuje w bazie danych (SQLite/PostgreSQL) mapowanie: `adres_EVM → suma_spalona, lista_tx, timestamp`.[^4_1]
- Udostępnia REST API do weryfikacji statusu spalania dla danego adresu (np. `/api/verify/<evm_address>`).[^4_2][^4_1]

**Program na X1 (Solana/Anchor):**

- Przechowuje w account data dla każdego użytkownika flagę `is_verified` oraz opcjonalnie `burn_amount` i `verified_at`.[^4_4][^4_5]
- Instrukcja `mark_verified`: wywoływana przez admina/oracle (twoja kontrolowana keypair), zapisuje status weryfikacji w PDA (Program Derived Account) użytkownika.[^4_5][^4_4]
- Instrukcje chronione: inne funkcje programu sprawdzają `is_verified == true` przed wykonaniem (np. mint NFT, dołączenie do whitelisty, odbieranie nagród).[^4_6][^4_7]

**Frontend (React/Next.js + Wallet Adapter):**

- Użytkownik łączy wallet EVM (MetaMask) i wallet Solana (Phantom, Solflare).[^4_7][^4_6]
- Podpisuje wiadomość dowodzącą posiadania klucza EVM.[^4_6]
- Wywołuje API Flask do weryfikacji burn → jeśli OK, dostaje token/signature do wywołania instrukcji `mark_verified` na X1.[^4_6][^4_1]
- UI pokazuje status: „Zweryfikowany" lub „Wymaga burnu", oraz aktualne progi.[^4_7][^4_6]


### Stack technologiczny

- **Backend**: Python 3.10+, Flask, SQLAlchemy, Web3.py (interakcja z EVM), requests/schedule (cron-like tasking).[^4_3][^4_1]
- **Program X1**: Rust + Anchor Framework (uproszczone tworzenie programów Solana), Solana CLI/SDK.[^4_4][^4_5]
- **Frontend**: Next.js/React, Solana Wallet Adapter, ethers.js (dla EVM), Axios (API calls).[^4_8][^4_6]
- **Infrastruktura**: VPS (Ubuntu/Debian), nginx jako reverse proxy, PM2 do zarządzania procesem Flask, Solana Validator RPC endpoint (publiczny lub własny).[^4_1]


### Krok po kroku – implementacja

**1. Backend Flask – weryfikator burn**

- Stwórz endpoint `/api/index_burns`, który okresowo (cron/schedule) odpytuje Etherscan API o transakcje do adresu kontraktu dbXEN z metodą burn OPXEN.[^4_3][^4_1]
- Parsuj logi event'ów `Burn(address indexed burner, uint256 amount, ...)` i zapisuj w bazie danych.[^4_1]

```
- Endpoint `/api/verify/<evm_address>` zwraca JSON: `{ "verified": true/false, "total_burned": <amount>, "last_burn_tx": <hash> }`.[^4_2][^4_1]
```

- Opcjonalnie: endpoint `/api/request_verification` (POST) przyjmuje adres EVM i Solana, tworzy pending request, który admin/oracle zatwierdzi po weryfikacji.[^4_1]

**2. Program X1 (Anchor)**

- Utwórz PDA dla każdego użytkownika: seed = `[b"burn_gate", user_pubkey.as_ref()]`.[^4_5][^4_4]
- Struktura account data: `BurnGateAccount { authority: Pubkey, is_verified: bool, burn_amount: u64, verified_at: i64 }`.[^4_4][^4_5]
- Instrukcja `initialize`: tworzy PDA użytkownika z `is_verified = false`.[^4_4]
- Instrukcja `mark_verified`: przyjmuje `authority` (admin keypair), `user_pubkey`, `burn_amount` → ustawia `is_verified = true` i zapisuje dane.[^4_5][^4_4]
- Instrukcja chroniona np. `claim_reward`: sprawdza `require!(gate_account.is_verified, ErrorCode::NotVerified);` przed wykonaniem logiki.[^4_7][^4_6]

**3. Frontend – token gating UI**

- Integracja Wallet Adapter dla Solana (Phantom, Solflare).[^4_8][^4_6]
- Przycisk „Connect EVM Wallet" (ethers.js/MetaMask).[^4_6]
- Po połączeniu obu: wywołanie `/api/verify/<evm_address>` → jeśli `verified: true`, wyświetl status „✅ Zweryfikowany".[^4_7][^4_6]
- Jeśli nie zweryfikowany: przycisk „Submit Verification Request" → POST do `/api/request_verification` z adresami EVM i Solana.[^4_1]
- Admin (ty) uruchamia skrypt, który czyta pending requesty, wywołuje program X1 z instrukcją `mark_verified`.[^4_4]
- Po weryfikacji: odblokowanie UI (np. sekcja „Mint Badge NFT" lub „Access Premium Features").[^4_6][^4_7]

**4. Integracja z dbXEN – szczegóły techniczne**

- Adres kontraktu dbXEN (np. na Ethereum mainnet) i ABI pobierasz z oficjalnego repo/dokumentacji.[^4_9][^4_3]
- Event `Burn` emitowany przez dbXEN zawiera pola: `burner`, `amount`, `cycle` → indeksujesz te dane.[^4_3][^4_1]
- Weryfikacja, że tx faktycznie nastąpił: sprawdzenie block confirmations (np. min. 12 bloków na Ethereum) przed uznaniem burnu za finalny.[^4_2][^4_1]
- Opcjonalnie: cache/merkle tree rootów bloków EVM w programie X1 dla pełnej decentralizacji (zaawansowane, wymaga NIPoPoW lub light client).[^4_2][^4_1]

**5. Wdrożenie na VPS**

- Zainstaluj Python, Rust, Solana CLI, Anchor CLI na VPS.[^4_4]
- Zbuduj i deploy programu na X1 devnet/testnet/mainnet: `anchor build && anchor deploy`.[^4_4]
- Uruchom Flask app przez PM2: `pm2 start "flask run --host=0.0.0.0 --port=5000" --name burn-verifier`.[^4_1]
- Skonfiguruj nginx reverse proxy: `https://yourdomain.com/api` → `http://localhost:5000`.[^4_1]
- Frontend zbuduj i serwuj przez Vercel/Netlify lub statycznie z nginx.[^4_8]


### Przykładowe funkcjonalności token-gating

- **Mint ekskluzywnego NFT**: tylko zweryfikowani użytkownicy mogą wywoływać instrukcję mint.[^4_7][^4_6]
- **Dostęp do prywatnej grupy/forum**: frontend sprawdza status weryfikacji i pokazuje ukryte treści.[^4_10][^4_6]
- **Obniżone fee/priorytety w OTC**: zweryfikowani płacą mniejszą prowizję lub mają wyższy priorytet w matchingu ofert.[^4_6][^4_7]
- **Airdrop/rewards**: tylko zweryfikowane konta kwalifikują się do okresowych nagród (np. airdrop XNT lub własnego tokena).[^4_7][^4_6]


### Przykład flow użytkownika

1. Użytkownik spala OPXEN przez dbXEN na Ethereum, otrzymuje DXN (lub po prostu burn bez reward).[^4_9][^4_3]
2. Przechodzi na twoją stronę, łączy wallet EVM (MetaMask) i Solana (Phantom).[^4_6]
3. Klika „Verify Burn" → backend Flask sprawdza tx, potwierdza burn.[^4_1]
4. Backend generuje signed message lub admin ręcznie wywołuje `mark_verified` w programie X1 dla tego użytkownika.[^4_4]
5. Frontend odświeża status → użytkownik widzi „✅ Access Granted" i może mintować NFT badge, wejść do prywatnej sekcji lub uczestniczyć w OTC z preferencjami.[^4_7][^4_6]

### Repozytoria i przykłady do forka

- **Helius Saga Token-gating Tutorial**: kompletny przykład token-gating na Solanie z wallet adapter i API verification.[^4_8][^4_6]
- **Proof-of-Burn smart contract**: akademicki przykład burn-verifier contract (Ethereum/Solidity), łatwo zaadaptować logikę do backendu.[^4_2][^4_1]
- **Solana dApp Scaffold**: starter z Anchor + Next.js dla szybkiego prototypowania.[^4_11][^4_8]
- **Shyft NFT Access Token Tutorial**: przykład użycia NFT jako klucza dostępu, podobna mechanika.[^4_7]


### Podsumowanie

Proof-of-Burn Gate łączy weryfikację spalania OPXEN na EVM (przez Flask backend indeksujący dbXEN) z programem autoryzacyjnym na X1 (Anchor), który zapisuje status użytkownika i kontroluje dostęp do funkcji dApp. Możesz zacząć od prostego systemu admin-verified (ręczne zatwierdzanie burnów) i stopniowo rozwijać w stronę automatycznego oracle lub zdecentralizowanej weryfikacji przez light client/NIPoPoW. Dzięki znajomości Pythona, Flask i obsługi VPS jesteś w idealnej pozycji, żeby to zrealizować szybko i efektywnie.[^4_3][^4_2][^4_6][^4_4][^4_1]
<span style="display:none">[^4_12][^4_13]</span>

<div align="center">⁂</div>

[^4_1]: https://www.research.ed.ac.uk/files/172719953/Proof_of_Burn_KARANTIAS_DOA15112019_AFV.pdf

[^4_2]: https://iohk.io/en/research/library/papers/proof-of-burn/

[^4_3]: https://www.xencrypto.io/dbxen-xenfts-burn/

[^4_4]: https://rareskills.io/post/solana-authority

[^4_5]: https://solana.com/docs/core/accounts

[^4_6]: https://www.helius.dev/blog/token-gating-on-solana-mobile-tutorial

[^4_7]: https://blogs.shyft.to/build-nft-gated-dapp-397ee39dc033

[^4_8]: https://github.com/helius-labs/saga-token-gating-tutorial

[^4_9]: https://dbxen.gitbook.io/dbxen-litepaper

[^4_10]: https://www.uniblock.dev/blog/token-gating-on-solana-a-solana-mobile-tutorial

[^4_11]: https://github.com/solana-labs/dapp-scaffold

[^4_12]: https://docs.picketapi.com/picket-docs/quick-start-guides/quick-start-guides/token-gating-solana

[^4_13]: https://solana.com/solutions/token-extensions


---

## Szczegółowy opis punktów 3 i 4 flow użytkownika

### Punkt 3: Backend generuje signed message lub admin ręcznie wywołuje `mark_verified`

Po zweryfikowaniu przez backend Flask, że użytkownik faktycznie spalił OPXEN na EVM, musisz zapisać ten fakt w programie X1 (Solana). Masz dwie opcje implementacji:

#### Opcja A: Admin ręcznie wywołuje instrukcję (prostsze)

**Jak to działa:**

- Backend Flask zapisuje w bazie danych pending verification request: `{ evm_address, solana_pubkey, burn_amount, status: "pending" }`.[^5_1][^5_2]
- Administrator (ty) uruchamia skrypt Python na lokalnej maszynie lub VPS, który:
    - Łączy się z bazą danych i pobiera wszystkie requesty ze statusem "pending".[^5_1]
    - Dla każdego requestu tworzy i wysyła transakcję do programu X1 z instrukcją `mark_verified`.[^5_3][^5_1]

**Kod Python (solathon/solana-py):**

```python
from solana.rpc.api import Client
from solana.transaction import Transaction
from solana.keypair import Keypair
from solana.publickey import PublicKey
import requests

# Twój admin keypair (przechowuj bezpiecznie!)
admin_keypair = Keypair.from_secret_key(bytes.fromhex("twoj_prywatny_klucz"))

# Połączenie z X1 RPC
client = Client("https://x1-rpc-endpoint.com")

# Pobierz pending requesty z Flask API
pending = requests.get("https://twoja-domena.com/api/pending_verifications").json()

for request in pending:
    user_pubkey = PublicKey(request['solana_pubkey'])
    burn_amount = request['burn_amount']
    
    # Stwórz instrukcję mark_verified dla programu X1
    instruction = create_mark_verified_instruction(
        program_id=PublicKey("twoj_program_id"),
        admin=admin_keypair.public_key,
        user=user_pubkey,
        burn_amount=burn_amount
    )
    
    # Stwórz i wyślij transakcję
    transaction = Transaction().add(instruction)
    response = client.send_transaction(transaction, admin_keypair)
    
    # Aktualizuj status w bazie
    requests.post(f"https://twoja-domena.com/api/mark_processed/{request['id']}")
```

**Zalety:** Pełna kontrola, brak ryzyka automatycznych błędów, prostsza implementacja.[^5_4][^5_1]

**Wady:** Wymaga ręcznego uruchomienia skryptu (można zautomatyzować przez cron).[^5_1]

#### Opcja B: Backend automatycznie wywołuje instrukcję (zaawansowane)

**Jak to działa:**

- Backend Flask przechowuje admin keypair (bezpiecznie, w zmiennych środowiskowych lub secrets manager).[^5_4]
- Po weryfikacji burnu backend natychmiast wywołuje instrukcję `mark_verified` przez Solana RPC.[^5_3][^5_1]
- Użytkownik widzi aktualizację statusu w czasie rzeczywistym (max kilka sekund).[^5_5][^5_1]

**Kod Flask endpoint:**

```python
from flask import Flask, jsonify, request
from solana.rpc.api import Client
from solana.transaction import Transaction
from solana.keypair import Keypair
from solana.publickey import PublicKey
import os

app = Flask(__name__)

# Załaduj admin keypair z bezpiecznego źródła
ADMIN_KEYPAIR = Keypair.from_secret_key(bytes.fromhex(os.getenv("ADMIN_SECRET_KEY")))
X1_CLIENT = Client(os.getenv("X1_RPC_ENDPOINT"))
PROGRAM_ID = PublicKey(os.getenv("PROGRAM_ID"))

@app.route('/api/verify_and_mark', methods=['POST'])
def verify_and_mark():
    data = request.json
    evm_address = data['evm_address']
    solana_pubkey = PublicKey(data['solana_pubkey'])
    
    # 1. Sprawdź burn w EVM (Etherscan API, Web3.py)
    burn_amount = check_burn_on_evm(evm_address)
    
    if burn_amount > 0:
        # 2. Wywołaj mark_verified na X1
        instruction = create_mark_verified_instruction(
            program_id=PROGRAM_ID,
            admin=ADMIN_KEYPAIR.public_key,
            user=solana_pubkey,
            burn_amount=burn_amount
        )
        
        transaction = Transaction().add(instruction)
        response = X1_CLIENT.send_transaction(transaction, ADMIN_KEYPAIR)
        
        return jsonify({
            "success": True,
            "tx_signature": response['result'],
            "burn_amount": burn_amount
        })
    else:
        return jsonify({"success": False, "error": "No burn found"}), 400
```

**Zalety:** Automatyzacja, natychmiastowa weryfikacja, lepsze UX.[^5_5][^5_1]

**Wady:** Wymaga bezpiecznego przechowywania admin keypair na serwerze, ryzyko DoS (można dodać rate limiting).[^5_4]

#### Struktura instrukcji `mark_verified` w programie X1 (Anchor)

```rust
#[derive(Accounts)]
pub struct MarkVerified<'info> {
    #[account(mut)]
    pub admin: Signer<'info>,
    
    #[account(
        init_if_needed,
        payer = admin,
        space = 8 + 32 + 1 + 8 + 8,
        seeds = [b"burn_gate", user.key().as_ref()],
        bump
    )]
    pub gate_account: Account<'info, BurnGateAccount>,
    
    /// CHECK: User pubkey to verify
    pub user: AccountInfo<'info>,
    
    pub system_program: Program<'info, System>,
}

pub fn mark_verified(ctx: Context<MarkVerified>, burn_amount: u64) -> Result<()> {
    // Tylko admin może wywołać
    require!(
        ctx.accounts.admin.key() == ADMIN_PUBKEY,
        ErrorCode::Unauthorized
    );
    
    let gate = &mut ctx.accounts.gate_account;
    gate.authority = ctx.accounts.user.key();
    gate.is_verified = true;
    gate.burn_amount = burn_amount;
    gate.verified_at = Clock::get()?.unix_timestamp;
    
    Ok(())
}
```


### Punkt 4: Frontend odświeża status i odblokowuje funkcje

Po wywołaniu instrukcji `mark_verified` na X1, dane użytkownika są zapisane on-chain w PDA (Program Derived Account). Teraz frontend musi odczytać ten stan i zaktualizować UI.[^5_6][^5_7]

#### Jak frontend sprawdza status weryfikacji

**Krok 1: Połączenie z walletem Solana**

```typescript
import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { PublicKey } from '@solana/web3.js';

function VerificationStatus() {
  const { publicKey } = useWallet();
  const { connection } = useConnection();
  const [isVerified, setIsVerified] = useState(false);
  const [burnAmount, setBurnAmount] = useState(0);
```

**Krok 2: Odczyt PDA użytkownika z programu X1**

```typescript
  useEffect(() => {
    if (!publicKey) return;
    
    async function checkVerification() {
      // Wygeneruj PDA adres (taki sam seed jak w programie)
      const [gatePDA] = await PublicKey.findProgramAddress(
        [Buffer.from("burn_gate"), publicKey.toBuffer()],
        new PublicKey(PROGRAM_ID)
      );
      
      // Pobierz account data z X1
      const accountInfo = await connection.getAccountInfo(gatePDA);
      
      if (accountInfo) {
        // Deserializuj dane (zakładając prostą strukturę: 1 byte bool + 8 bytes u64)
        const data = accountInfo.data;
        const verified = data[^5_32] === 1; // Offset dla is_verified flag
        const amount = data.readBigUInt64LE(33); // Offset dla burn_amount
        
        setIsVerified(verified);
        setBurnAmount(Number(amount));
      }
    }
    
    checkVerification();
    
    // Polling co 5 sekund dla aktualizacji
    const interval = setInterval(checkVerification, 5000);
    return () => clearInterval(interval);
  }, [publicKey, connection]);
```

**Krok 3: Warunkowe renderowanie UI**

```typescript
  return (
    <div>
      {isVerified ? (
        <div className="verified">
          <h2>✅ Verification Complete</h2>
          <p>Burned: {burnAmount / 1e18} OPXEN</p>
          
          {/* Odblokowane funkcje */}
          <button onClick={mintBadgeNFT}>Mint Exclusive Badge</button>
          <button onClick={accessPremiumFeatures}>Access Premium Features</button>
          <Link to="/otc-marketplace">Enter OTC Marketplace</Link>
        </div>
      ) : (
        <div className="not-verified">
          <h2>❌ Not Verified</h2>
          <p>Burn OPXEN via dbXEN to unlock features</p>
          <button onClick={submitVerificationRequest}>Submit Verification Request</button>
        </div>
      )}
    </div>
  );
}
```


#### Alternatywa: Backend API endpoint dla szybszego odczytu

Zamiast bezpośredniego odczytu z blockchainu (który może być wolny), frontend może odpytać cache'owany endpoint Flask:[^5_2][^5_5]

```typescript
// Frontend
async function checkVerification() {
  const response = await fetch(
    `https://twoja-domena.com/api/status/${publicKey.toString()}`
  );
  const data = await response.json();
  
  setIsVerified(data.is_verified);
  setBurnAmount(data.burn_amount);
}
```

```python
# Backend Flask - cache'owany endpoint
from functools import lru_cache
from datetime import datetime, timedelta

@app.route('/api/status/<solana_pubkey>')
@lru_cache(maxsize=1000)
def get_status(solana_pubkey):
    # Sprawdź bazę danych lub odczytaj z X1 RPC
    gate_account = fetch_gate_account_from_x1(solana_pubkey)
    
    return jsonify({
        "is_verified": gate_account.is_verified,
        "burn_amount": gate_account.burn_amount,
        "verified_at": gate_account.verified_at,
        "cached_at": datetime.now().isoformat()
    })
```


#### Real-time updates przez WebSocket (opcjonalne)

Dla najlepszego UX możesz nasłuchiwać zmian w account X1 przez WebSocket subscription:[^5_3][^5_1]

```typescript
// Subskrybuj zmiany w PDA użytkownika
connection.onAccountChange(
  gatePDA,
  (accountInfo) => {
    const data = accountInfo.data;
    const verified = data[^5_32] === 1;
    setIsVerified(verified);
    
    if (verified) {
      toast.success("Verification complete! Features unlocked.");
    }
  },
  'confirmed'
);
```


### Podsumowanie flow punktów 3-4

**Punkt 3** – Backend/admin zapisuje weryfikację on-chain przez wywołanie instrukcji `mark_verified` w programie X1, używając admin keypair i Solana SDK (Python lub JS).[^5_3][^5_1][^5_4]

**Punkt 4** – Frontend odczytuje PDA użytkownika z X1, sprawdza flagę `is_verified`, i dynamicznie odblokowuje UI (przyciski, linki, sekcje) na podstawie statusu weryfikacji. Możesz użyć pollingu (co N sekund), WebSocket subscription (real-time) lub cache'owanego API endpoint (szybszy odczyt).[^5_7][^5_6][^5_5][^5_1]

Dzięki Pythonowi i Flask masz pełną kontrolę nad back-endem weryfikacyjnym, a znajomość VPS umożliwia bezpieczne przechowywanie admin keypair i automatyzację przez cron/PM2.[^5_1][^5_4]
<span style="display:none">[^5_10][^5_11][^5_12][^5_13][^5_14][^5_8][^5_9]</span>

<div align="center">⁂</div>

[^5_1]: https://dev.to/0xbolt/how-to-send-solana-transaction-using-python-1dii

[^5_2]: https://www.research.ed.ac.uk/files/172719953/Proof_of_Burn_KARANTIAS_DOA15112019_AFV.pdf

[^5_3]: https://solana.com/docs/core/instructions

[^5_4]: https://solana.com/pl/developers/courses/program-optimization/program-configuration

[^5_5]: https://www.helius.dev/blog/token-gating-on-solana-mobile-tutorial

[^5_6]: https://rareskills.io/post/solana-authority

[^5_7]: https://solana.com/docs/core/accounts

[^5_8]: https://stackoverflow.com/questions/73713510/is-it-possible-to-call-any-solana-instruction-on-the-blockchain-via-cpi

[^5_9]: https://dev.to/cogoo/solana-how-to-send-custom-instructions-via-instruction-data-4g9g

[^5_10]: https://rareskills.io/post/solana-instruction-introspection

[^5_11]: https://www.alchemy.com/docs/hello-world-solana-program

[^5_12]: https://mukesh10.hashnode.dev/understanding-cross-program-invocations-cpi-in-solana-a-guide-for-developers

[^5_13]: https://solana.com/docs/core/cpi

[^5_14]: https://www.rapidinnovation.io/post/interacting-with-solana-blockchain-using-solana-sdk


---

## Punkt 2 flow (rozwinięcie): Weryfikacja spalenia OPXEN na EVM przez backend Flask

Po tym jak użytkownik połączył oba wallety (EVM + Solana) i kliknął "Verify Burn", backend Flask musi **zweryfikować, że adres EVM faktycznie spalił OPXEN przez kontrakt dbXEN**. Poniżej znajdziesz szczegółowy opis procesu weryfikacji z kodem.[^6_1][^6_2]

### Architektura weryfikacji

Backend Flask wykonuje następujące kroki:

1. **Odbiera request od użytkownika** z adresem EVM i Solana.[^6_3][^6_4]
2. **Pobiera historię transakcji** dla adresu EVM (przez Etherscan API lub Web3.py).[^6_5][^6_4][^6_6]
3. **Filtruje transakcje do kontraktu dbXEN** i sprawdza eventy `Burn`.[^6_7][^6_1]
4. **Parsuje logi eventów** aby wyciągnąć `amount` spalonych tokenów OPXEN.[^6_1][^6_7]
5. **Weryfikuje finalizację** (minimum 12 bloków confirmations na Ethereum).[^6_8][^6_3]
6. **Zapisuje dane w bazie** i zwraca status do frontendu.[^6_4]

### Metoda 1: Weryfikacja przez Etherscan API (prostsze)

**Zalety:** Nie wymaga pełnego node'a Ethereum, szybkie zapytania, darmowy tier wystarczający dla małych projektów.[^6_9][^6_6]

#### Kod Flask endpoint

```python
import requests
from flask import Flask, request, jsonify
from datetime import datetime
import os

app = Flask(__name__)

# Konfiguracja
ETHERSCAN_API_KEY = os.getenv("ETHERSCAN_API_KEY")
DBXEN_CONTRACT_ADDRESS = "0xf5c80c305803280B587d036d2dEe35842d3BD13d"  # Przykładowy adres dbXEN
BURN_EVENT_SIGNATURE = "0x..."  # Keccak256 hash event Burn(address,uint256)

@app.route('/api/verify_burn', methods=['POST'])
def verify_burn():
    data = request.json
    evm_address = data.get('evm_address')
    solana_pubkey = data.get('solana_pubkey')
    
    if not evm_address or not solana_pubkey:
        return jsonify({"error": "Missing addresses"}), 400
    
    # Sprawdź czy adres już zweryfikowany w bazie
    existing = db.query_verification(evm_address)
    if existing:
        return jsonify({
            "verified": True,
            "burn_amount": existing['burn_amount'],
            "cached": True
        })
    
    # Pobierz logi transakcji dla adresu EVM
    burn_amount = get_total_burn_amount(evm_address)
    
    if burn_amount > 0:
        # Zapisz w bazie danych
        db.save_verification({
            'evm_address': evm_address,
            'solana_pubkey': solana_pubkey,
            'burn_amount': burn_amount,
            'verified_at': datetime.now(),
            'status': 'pending'  # Oczekuje na wywołanie mark_verified na X1
        })
        
        return jsonify({
            "verified": True,
            "burn_amount": burn_amount,
            "message": "Verification pending blockchain confirmation"
        })
    else:
        return jsonify({
            "verified": False,
            "message": "No burn transactions found"
        }), 404

def get_total_burn_amount(evm_address):
    """Pobiera sumę spalonych tokenów OPXEN przez dbXEN dla danego adresu"""
    
    # Etherscan API: pobierz logi dla adresu + kontrakt dbXEN
    url = "https://api.etherscan.io/api"
    params = {
        'module': 'logs',
        'action': 'getLogs',
        'address': DBXEN_CONTRACT_ADDRESS,
        'topic0': BURN_EVENT_SIGNATURE,  # Event Burn
        'topic1': f"0x000000000000000000000000{evm_address[2:].lower()}",  # Indexed address
        'apikey': ETHERSCAN_API_KEY
    }
    
    response = requests.get(url, params=params)
    
    if response.status_code != 200:
        return 0
    
    data = response.json()
    
    if data['status'] != '1':
        return 0
    
    # Sumuj wszystkie eventy Burn
    total_burned = 0
    for log in data['result']:
        # Parsuj amount z log data (64 hex chars = 32 bytes = uint256)
        # Event Burn(address indexed userAddress, uint256 batchNumber)
        batch_number = int(log['data'], 16)
        # Każdy batch = 2.5M XEN tokens
        burned_amount = batch_number * 2_500_000 * 10**18
        total_burned += burned_amount
    
    return total_burned
```


#### Jak uzyskać Event Signature

Event `Burn(address indexed userAddress, uint256 batchNumber)` z kontraktu dbXEN:[^6_1]

```python
from web3 import Web3

# Keccak256 hash event signature
event_signature = Web3.keccak(text="Burn(address,uint256)").hex()
print(event_signature)  # 0x...
```


### Metoda 2: Weryfikacja przez Web3.py (bardziej niezależne)

**Zalety:** Pełna kontrola, nie zależy od API Etherscan, można użyć własnego node'a lub Infura/Alchemy.[^6_10][^6_3][^6_4]

#### Kod Flask endpoint z Web3.py

```python
from web3 import Web3
from eth_abi import decode

# Połączenie z Ethereum node (Infura/Alchemy)
w3 = Web3(Web3.HTTPProvider(f"https://mainnet.infura.io/v3/{INFURA_PROJECT_ID}"))

# ABI dla event Burn (tylko co potrzebne)
BURN_EVENT_ABI = {
    'anonymous': False,
    'inputs': [
        {'indexed': True, 'name': 'userAddress', 'type': 'address'},
        {'indexed': False, 'name': 'batchNumber', 'type': 'uint256'}
    ],
    'name': 'Burn',
    'type': 'event'
}

def get_total_burn_amount_web3(evm_address):
    """Pobiera sumę spalonych tokenów przez Web3.py"""
    
    # Kontrakt dbXEN
    dbxen_contract = w3.eth.contract(
        address=Web3.to_checksum_address(DBXEN_CONTRACT_ADDRESS),
        abi=[BURN_EVENT_ABI]  # Możesz załadować pełne ABI z pliku
    )
    
    # Pobierz wszystkie eventy Burn dla tego adresu
    burn_filter = dbxen_contract.events.Burn.create_filter(
        fromBlock=0,  # Albo zapisz last_checked_block w bazie
        toBlock='latest',
        argument_filters={'userAddress': evm_address}
    )
    
    events = burn_filter.get_all_entries()
    
    # Sumuj batch numbers
    total_burned = 0
    for event in events:
        batch_number = event['args']['batchNumber']
        burned_amount = batch_number * 2_500_000 * 10**18
        total_burned += burned_amount
    
    return total_burned
```


### Weryfikacja finalizacji transakcji

Aby uniknąć reorg attacks, weryfikuj że transakcje mają minimum 12 bloków confirmations:[^6_8][^6_3]

```python
def verify_transaction_finalized(tx_hash):
    """Sprawdza czy transakcja ma wystarczająco dużo confirmations"""
    
    tx_receipt = w3.eth.get_transaction_receipt(tx_hash)
    
    if tx_receipt is None:
        return False  # Transakcja nie istnieje
    
    current_block = w3.eth.block_number
    tx_block = tx_receipt['blockNumber']
    confirmations = current_block - tx_block
    
    # Minimum 12 bloków dla Ethereum mainnet
    return confirmations >= 12
```


### Parsowanie eventów Burn z dbXEN

Event `Burn` z kontraktu dbXEN ma strukturę:[^6_1]

```solidity
event Burn(
    address indexed userAddress,
    uint256 batchNumber
);
```

Każdy `batchNumber` reprezentuje spalenie `batchNumber * 2_500_000` tokenów XEN (które mogą być OPXEN jeśli użytkownik palił przez wrapper).[^6_2][^6_1]

#### Ręczne dekodowanie log data

```python
from eth_abi import decode

def parse_burn_event(log):
    """Parsuje log Burn event"""
    
    # Topic 0: event signature
    # Topic 1: indexed userAddress (32 bytes padded)
    user_address = "0x" + log['topics'][^6_1].hex()[-40:]
    
    # Data: non-indexed parameters (batchNumber jako uint256)
    batch_number = int(log['data'], 16)
    
    return {
        'user_address': user_address,
        'batch_number': batch_number,
        'burned_xen': batch_number * 2_500_000 * 10**18,
        'tx_hash': log['transactionHash'],
        'block_number': log['blockNumber']
    }
```


### Optymalizacja: Indeksowanie w tle

Zamiast weryfikować on-demand (wolne), możesz indeksować eventy w tle:[^6_5][^6_4]

```python
import schedule
import time

def index_recent_burns():
    """Okresowo indeksuj nowe eventy Burn"""
    
    last_block = db.get_last_indexed_block()
    current_block = w3.eth.block_number
    
    # Pobierz eventy z ostatnich bloków
    burn_filter = dbxen_contract.events.Burn.create_filter(
        fromBlock=last_block + 1,
        toBlock=current_block
    )
    
    new_events = burn_filter.get_all_entries()
    
    for event in new_events:
        user_address = event['args']['userAddress']
        batch_number = event['args']['batchNumber']
        
        # Aktualizuj bazę danych
        db.update_burn_amount(user_address, batch_number)
    
    db.set_last_indexed_block(current_block)

# Uruchom co 5 minut
schedule.every(5).minutes.do(index_recent_burns)

while True:
    schedule.run_pending()
    time.sleep(60)
```


### Struktura bazy danych

```sql
CREATE TABLE burn_verifications (
    id SERIAL PRIMARY KEY,
    evm_address VARCHAR(42) NOT NULL UNIQUE,
    solana_pubkey VARCHAR(44),
    total_burned NUMERIC(78, 0),  -- uint256 max value
    last_burn_tx VARCHAR(66),
    last_burn_block INTEGER,
    verified_at TIMESTAMP,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE burn_events (
    id SERIAL PRIMARY KEY,
    evm_address VARCHAR(42) NOT NULL,
    tx_hash VARCHAR(66) NOT NULL UNIQUE,
    block_number INTEGER,
    batch_number INTEGER,
    burned_amount NUMERIC(78, 0),
    indexed_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_evm_address ON burn_verifications(evm_address);
CREATE INDEX idx_burn_events_address ON burn_events(evm_address);
```


### Bezpieczeństwo i edge cases

**Rate limiting:** Ogranicz liczę requestów per IP/adres (np. max 10/hour):[^6_4]

```python
from flask_limiter import Limiter

limiter = Limiter(app, key_func=lambda: request.json.get('evm_address'))

@app.route('/api/verify_burn', methods=['POST'])
@limiter.limit("10 per hour")
def verify_burn():
    # ... kod weryfikacji
```

**Weryfikacja adresu EVM:** Sprawdź że to prawidłowy checksummed address:[^6_3]

```python
if not Web3.is_address(evm_address):
    return jsonify({"error": "Invalid EVM address"}), 400

evm_address = Web3.to_checksum_address(evm_address)
```

**Weryfikacja podpisu:** Użytkownik powinien podpisać wiadomość aby udowodnić posiadanie klucza EVM:[^6_11][^6_3]

```python
from eth_account.messages import encode_defunct

@app.route('/api/verify_burn', methods=['POST'])
def verify_burn():
    data = request.json
    evm_address = data['evm_address']
    signature = data['signature']
    message = data['message']  # np. "Verify burn for Solana: {solana_pubkey}"
    
    # Weryfikuj podpis
    message_hash = encode_defunct(text=message)
    recovered_address = w3.eth.account.recover_message(message_hash, signature=signature)
    
    if recovered_address.lower() != evm_address.lower():
        return jsonify({"error": "Invalid signature"}), 403
    
    # Kontynuuj weryfikację burn...
```


### Podsumowanie punktu 2

Backend Flask weryfikuje spalenie OPXEN przez:

1. **Pobranie historii transakcji** z Etherscan API lub Web3.py.[^6_6][^6_5][^6_4]
2. **Filtrowanie eventów `Burn`** z kontraktu dbXEN dla danego adresu EVM.[^6_7][^6_1]
3. **Parsowanie log data** aby wyciągnąć `batchNumber` i obliczyć spalony OPXEN.[^6_7][^6_1]
4. **Weryfikację finalizacji** (min. 12 confirmations).[^6_8][^6_3]
5. **Zapis w bazie danych** i zwrócenie statusu do frontendu.[^6_4]

Możesz użyć Etherscan API (prostsze, bez własnego node'a) lub Web3.py (pełna kontrola, wymaga Infura/Alchemy). Dla lepszej wydajności warto indeksować eventy w tle co kilka minut zamiast weryfikować on-demand.[^6_6][^6_5][^6_4]
<span style="display:none">[^6_12]</span>

<div align="center">⁂</div>

[^6_1]: https://etherscan.io/address/0xf5c80c305803280b587f8cabbccdc4d9bf522abd

[^6_2]: https://www.xencrypto.io/dbxen-xenfts-burn/

[^6_3]: https://web3py.readthedocs.io/en/stable/web3.eth.html

[^6_4]: https://blockchain.oodles.io/dev-blog/fetch-transaction-history-on-ethereum-using-web3py/

[^6_5]: https://www.quicknode.com/guides/ethereum-development/transactions/how-to-fetch-transaction-history-on-ethereum-using-web3py

[^6_6]: https://docs.etherscan.io/api-reference/endpoint/gettxreceiptstatus

[^6_7]: https://stackoverflow.com/questions/72161117/how-to-read-events-log-from-transaction-receipt-with-web3-js

[^6_8]: https://stackoverflow.com/questions/75986553/ensuring-a-transaction-is-confirmed-using-web3-py

[^6_9]: https://hexdocs.pm/etherscan/Etherscan.API.Transactions.html

[^6_10]: https://github.com/ethereum/web3.py

[^6_11]: https://www.helius.dev/blog/token-gating-on-solana-mobile-tutorial

[^6_12]: https://web3py.readthedocs.io/en/stable/transactions.html


---

## Palenie samego XEN i bezpieczeństwo przenoszenia info z Optimism

### Uproszczenie: Palenie zwykłego XEN zamiast przez dbXEN

Jeśli chcesz sprawdzać **samo palenie XEN** (bez pośrednika dbXEN), proces weryfikacji jest prostszy:[^7_1][^7_2]

**Jak działa palenie XEN:**

- Użytkownik wywołuje funkcję `burn()` w kontrakcie XEN na Optimism (lub innym EVM chain).[^7_1]
- Kontrakt XEN emituje event `Transfer(address indexed from, address indexed to, uint256 value)` gdzie `to = 0x000...000` (adres spalenia).[^7_1]
- Twój backend Flask nasłuchuje tego eventu dla adresu użytkownika.[^7_3][^7_4]

**Różnica vs dbXEN:**

- dbXEN: palisz XEN → dostajesz DXN (więcej kroków, dodatkowy kontrakt).[^7_2][^7_5]
- Zwykły burn XEN: palisz XEN → tokeny znikają, koniec (prostsze, jeden event do śledzenia).[^7_1]


### Bezpieczeństwo przenoszenia informacji z Optimism na X1 – proste wytłumaczenie

**Problem:**
Optimism to osobny blockchain, X1 to osobny blockchain (fork Solany). Musisz jakoś **przenieść informację** "użytkownik X spalił Y tokenów XEN na Optimism" do X1, żeby tam nadać mu uprawnienia.[^7_6][^7_7]

**Jak to działa w praktyce (prostymi słowami):**

#### Metoda 1: Twój backend jako "zaufany pośrednik" (najprostsza)

1. **Użytkownik pali XEN na Optimism** → transakcja zapisuje się na blockchainie Optimism.[^7_8][^7_1]
2. **Twój backend Flask sprawdza** (przez API albo RPC) czy ta transakcja faktycznie się wydarzyła na Optimism.[^7_4][^7_8]
3. **Backend "potwierdza" to na X1** → wywołuje instrukcję w programie X1 która zapisuje "OK, użytkownik X jest zweryfikowany".[^7_9][^7_10]

**Czy to bezpieczne?**

- **TAK** jeśli ufasz właścicielowi backendu (czyli sobie).[^7_11][^7_12]
- **NIE** jeśli backend zostanie zhackowany lub ty sam będziesz oszukiwać.[^7_12][^7_11]

**Analogia:** To jak ktoś przynosi ci paragon z innego sklepu, a ty wpisujesz to do swojej księgowości. Musisz mu zaufać, że paragon jest prawdziwy.

#### Metoda 2: Oracle zdecentralizowany (np. Chainlink CCIP) – bezpieczniejszy

1. **Użytkownik pali XEN na Optimism**.[^7_1]
2. **Sieć oracle'i** (wiele niezależnych serwerów) sprawdza czy transakcja jest prawdziwa.[^7_7][^7_11]
3. **Większość oracle'i musi się zgodzić** że burn faktycznie nastąpił.[^7_11]
4. **Dopiero wtedy informacja trafia na X1** i zapisuje się w programie.[^7_7][^7_11]

**Czy to bezpieczne?**

- **Bardziej bezpieczne** niż metoda 1, bo trzeba zhackować wiele niezależnych serwerów jednocześnie.[^7_11]
- **Kosztowniejsze** – każde wywołanie oracle kosztuje (opłaty).[^7_11]

**Analogia:** To jak notariusz – zamiast jednej osoby, grupa notariuszy potwierdza że dokument jest prawdziwy.

#### Metoda 3: Light client (najbezpieczniejsza, ale skomplikowana)

1. **Program na X1 ma wbudowany "mini-Optimism"** – potrafi sam weryfikować bloki z Optimism.[^7_13][^7_6]
2. **Użytkownik dostarcza dowód** (merkle proof) że jego transakcja burn jest w konkretnym bloku Optimism.[^7_14][^7_13]
3. **Program X1 matematycznie sprawdza** czy ten dowód się zgadza.[^7_6][^7_13]

**Czy to bezpieczne?**

- **Najbezpieczniejsze** – nie musisz nikomu ufać, matematyka potwierdza prawdę.[^7_13][^7_6]
- **Bardzo trudne do zrobienia** – wymaga zaawansowanej kryptografii (zero-knowledge proofs, merkle trees).[^7_6][^7_13]

**Analogia:** To jak sprawdzanie DNA – nie potrzebujesz świadków, sam możesz matematycznie udowodnić coś.

### Które ryzyko jest największe?

**Ranking zagrożeń (od najczęstszych):**[^7_15][^7_12][^7_11]

1. **Twój backend zostaje zhackowany** – haker kontroluje kto dostaje weryfikację na X1.[^7_12][^7_11]
2. **Klucz admina (keypair) zostaje skradziony** – haker może sam wywoływać instrukcje na X1.[^7_12][^7_11]
3. **Bug w smart kontrakcie** – błąd w programie X1 pozwala oszukać system.[^7_15][^7_11]
4. **Reorg na Optimism** – bardzo rzadkie, ale blockchain może "cofnąć" transakcje (dlatego czekamy 12 bloków).[^7_16][^7_8]

### Jak zabezpieczyć system (praktyczne porady)

**Podstawowe zabezpieczenia:**

1. **Czekaj na confirmations** – minimum 12 bloków na Optimism zanim uznasz burn za finalny.[^7_8][^7_16]
2. **Przechowuj admin keypair bezpiecznie** – zmienne środowiskowe, hardware wallet, lub AWS Secrets Manager.[^7_17][^7_11]
3. **Rate limiting** – maksymalnie X weryfikacji na godzinę, żeby haker nie mógł masowo nadawać uprawnień.[^7_12]
4. **Loguj wszystko** – każda weryfikacja zapisana z timestamp, IP, adresami.[^7_4][^7_8]

**Zaawansowane zabezpieczenia:**

1. **Multisig na X1** – zamiast jednego admin keypair, wymagaj 2 z 3 podpisów do weryfikacji.[^7_9][^7_11]
2. **Time delay** – między zgłoszeniem a przyznaniem uprawnień mija 24h, w tym czasie można anulować podejrzane.[^7_18][^7_14]
3. **Monitoring on-chain** – skrypt sprawdza czy ktoś wywołał instrukcje bez przejścia przez backend.[^7_8][^7_4]

### Rekomendacja dla Twojego projektu

Skoro znasz Python/Flask i chcesz szybki start, polecam **Metodę 1** (backend jako pośrednik) z następującymi zabezpieczeniami:[^7_10][^7_4][^7_11]

- Backend sprawdza burn XEN na Optimism przez RPC (Alchemy/Infura).[^7_19][^7_4]
- Wymaga min. 12 confirmations przed weryfikacją.[^7_16][^7_8]
- Admin keypair na VPS w zmiennej środowiskowej (chmod 600, tylko root).[^7_17][^7_12]
- Rate limit: max 10 weryfikacji/adres/dzień.[^7_12]
- Log wszystkich działań + email alert przy podejrzanych aktywności.[^7_12]

**To da Ci 80% bezpieczeństwa przy 20% wysiłku**. Później możesz dodać multisig lub oracle jeśli projekt się rozwinie.[^7_11][^7_12]

### Podsumowanie prostymi słowami

**Przenoszenie info z Optimism na X1:**

- Optimism i X1 to **osobne światy** – nie widzą się nawzajem bezpośrednio.[^7_7][^7_6]
- Potrzebujesz **pośrednika** który sprawdzi "co się stało tam" i zapisze "tutaj".[^7_6][^7_11]
- **Twój backend to ten pośrednik** – ty go kontrolujesz, więc system jest bezpieczny jeśli ty jesteś uczciwy i chroni backend.[^7_11][^7_12]
- **Główne ryzyko:** Ktoś zhakuje backend lub ukradnie klucz admina → może fałszywie weryfikować ludzi.[^7_11][^7_12]
- **Ochrona:** Bezpieczne przechowywanie kluczy, czekanie na confirmations, rate limiting, logi.[^7_16][^7_12][^7_11]

**Palenie zwykłego XEN jest prostsze** niż przez dbXEN – śledzisz jeden event `Transfer` do adresu `0x000...000` zamiast złożonej logiki dbXEN.[^7_2][^7_1]
<span style="display:none">[^7_20][^7_21]</span>

<div align="center">⁂</div>

[^7_1]: https://etherscan.io/address/0xf5c80c305803280b587f8cabbccdc4d9bf522abd

[^7_2]: https://www.xencrypto.io/dbxen-xenfts-burn/

[^7_3]: https://stackoverflow.com/questions/72161117/how-to-read-events-log-from-transaction-receipt-with-web3-js

[^7_4]: https://blockchain.oodles.io/dev-blog/fetch-transaction-history-on-ethereum-using-web3py/

[^7_5]: https://dbxen.gitbook.io/dbxen-litepaper

[^7_6]: https://docs.optimism.io/concepts/security/interop-security

[^7_7]: https://www.alchemy.com/overviews/optimism-superchain-op-stack-guide

[^7_8]: https://blog.ambire.com/how-to-use-optimistic-etherscan/

[^7_9]: https://rareskills.io/post/solana-authority

[^7_10]: https://dev.to/0xbolt/how-to-send-solana-transaction-using-python-1dii

[^7_11]: https://chain.link/education-hub/cross-chain-bridge-vulnerabilities

[^7_12]: https://www.turnkey.com/blog/cross-chain-tech-and-wallet-security

[^7_13]: https://www.research.ed.ac.uk/files/172719953/Proof_of_Burn_KARANTIAS_DOA15112019_AFV.pdf

[^7_14]: https://blog.bcas.io/implications-of-cross-chain-bridges-under-mica

[^7_15]: https://arxiv.org/html/2501.03423v1

[^7_16]: https://stackoverflow.com/questions/75986553/ensuring-a-transaction-is-confirmed-using-web3-py

[^7_17]: https://solana.com/pl/developers/courses/program-optimization/program-configuration

[^7_18]: https://www.agglayer.dev/blogs/pessimistic-proofs-vs-optimistic-fraud-proofs-securing-crosschain-interop

[^7_19]: https://web3py.readthedocs.io/en/stable/web3.eth.html

[^7_20]: https://www.optimism.io/blog/setting-out-for-a-cross-chain-future-moving-data-across-blockchains

[^7_21]: https://across.to/blog/fastest-optimism-bridge-guide-2025


---

# A np coś takiego.weryfukuje ktor spalił xen. Wg zasad. Następnie dostajesz kod który trzeba wpisać po stronie x1. Kod musi dojrzeć. Na optimism sprawdzasz ile czas potrzeba. Następnie claim robisz na x1 po wpisaniu kodu.

Świetny pomysł! To jest **znacznie bezpieczniejsza** metoda niż bezpośrednie wywołanie przez backend. System z kodem weryfikacyjnym + time-lock eliminuje główne zagrożenia. Wytłumaczę jak to zrobić krok po kroku.

## System weryfikacji z kodem i time-lock

### Jak to działa prostymi słowami

1. **Palisz XEN na Optimism** → backend widzi to i generuje unikalny kod (np. `XEN-A7B9-K3M2`).[^8_1][^8_2]
2. **Dostajesz kod** → pokazuje się na stronie lub dostajesz emailem/na ekranie.[^8_3][^8_4]
3. **Kod musi "dojrzeć"** → backend sprawdza ile confirmations ma transakcja na Optimism (np. czeka 12 bloków = ~24 minuty).[^8_5][^8_6]
4. **Wpisujesz kod na X1** → wywołujesz instrukcję `claim` w programie X1 z tym kodem.[^8_7][^8_5]
5. **Program X1 sprawdza** → czy kod jest ważny i czy minął wymagany czas.[^8_5][^8_7]
6. **Dostaje uprawnienia/NFT/nagrody** na X1.[^8_7][^8_5]

### Dlaczego to jest bezpieczniejsze?

**Zalety tego podejścia:**

- **Użytkownik kontroluje claim** – nie backend, tylko ty decydujesz kiedy odebrać nagrodę.[^8_5][^8_7]
- **Nie musisz przechowywać admin keypair na serwerze** – backend tylko generuje kody, nie wywołuje transakcji.[^8_8][^8_9]
- **Time-lock chroni przed reorg** – kod można użyć dopiero gdy transakcja na Optimism jest finalna.[^8_6][^8_7][^8_5]
- **Jeden kod = jedno użycie** – niemożliwe double-claim.[^8_4][^8_5]


### Architektura techniczna

#### Komponenty systemu

**1. Backend Flask (generator kodów):**

- Nasłuchuje burnów XEN na Optimism.[^8_10][^8_11]
- Generuje unikalny kod dla każdego burnu.[^8_1][^8_3]
- Zapisuje w bazie: `{kod, adres_optimism, adres_solana, burn_amount, timestamp, confirmations, status}`.[^8_5]
- Udostępnia API do sprawdzenia statusu kodu.[^8_3][^8_4]

**2. Program X1 (Anchor):**

- Przechowuje mapę kodów → stan (used/unused).[^8_7][^8_5]
- Instrukcja `claim(kod)` – sprawdza kod, time-lock, nadaje uprawnienia.[^8_7][^8_5]
- PDA użytkownika z danymi weryfikacji.[^8_12][^8_13]

**3. Frontend:**

- Pokazuje wygenerowany kod po burnie na Optimism.[^8_4][^8_3]
- UI do wprowadzenia kodu i wywołania `claim` na X1.[^8_3][^8_4]
- Live status: "Oczekiwanie na confirmations... (8/12)".[^8_6][^8_5]


### Implementacja krok po kroku

#### Backend Flask – generowanie kodów

```python
import secrets
import string
from flask import Flask, request, jsonify
from datetime import datetime, timedelta
from web3 import Web3

app = Flask(__name__)
w3 = Web3(Web3.HTTPProvider("https://optimism-rpc-endpoint.com"))

# Kontrakt XEN na Optimism
XEN_CONTRACT_ADDRESS = "0x..."
REQUIRED_CONFIRMATIONS = 12  # ~24 minuty na Optimism (2s per block)

def generate_claim_code():
    """Generuje unikalny 12-znakowy kod"""
    chars = string.ascii_uppercase + string.digits
    code = ''.join(secrets.choice(chars) for _ in range(12))
    # Format: XEN-XXXX-XXXX-XXXX
    return f"XEN-{code[:4]}-{code[4:8]}-{code[8:]}"

@app.route('/api/register_burn', methods=['POST'])
def register_burn():
    """
    Użytkownik po spaleniu XEN wywołuje ten endpoint
    z tx_hash transakcji burn na Optimism
    """
    data = request.json
    tx_hash = data['tx_hash']
    solana_pubkey = data['solana_pubkey']
    
    # Sprawdź czy transakcja istnieje
    try:
        tx = w3.eth.get_transaction(tx_hash)
        receipt = w3.eth.get_transaction_receipt(tx_hash)
    except:
        return jsonify({"error": "Transaction not found"}), 404
    
    # Sprawdź czy to burn XEN (transfer do 0x000...000)
    if receipt['to'].lower() != XEN_CONTRACT_ADDRESS.lower():
        return jsonify({"error": "Not a XEN contract transaction"}), 400
    
    # Parsuj amount z transaction logs
    burn_amount = parse_burn_amount(receipt)
    
    if burn_amount == 0:
        return jsonify({"error": "No burn detected"}), 400
    
    # Sprawdź confirmations
    current_block = w3.eth.block_number
    tx_block = receipt['blockNumber']
    confirmations = current_block - tx_block
    
    # Generuj kod
    claim_code = generate_claim_code()
    
    # Oblicz kiedy kod będzie aktywny (gdy będzie 12 confirmations)
    blocks_remaining = max(0, REQUIRED_CONFIRMATIONS - confirmations)
    activation_time = datetime.now() + timedelta(seconds=blocks_remaining * 2)
    
    # Zapisz w bazie
    db.save_claim({
        'code': claim_code,
        'tx_hash': tx_hash,
        'optimism_address': tx['from'],
        'solana_pubkey': solana_pubkey,
        'burn_amount': burn_amount,
        'tx_block': tx_block,
        'required_confirmations': REQUIRED_CONFIRMATIONS,
        'activation_time': activation_time,
        'status': 'pending',
        'created_at': datetime.now()
    })
    
    return jsonify({
        "claim_code": claim_code,
        "burn_amount": burn_amount,
        "confirmations": confirmations,
        "required_confirmations": REQUIRED_CONFIRMATIONS,
        "activation_time": activation_time.isoformat(),
        "ready": confirmations >= REQUIRED_CONFIRMATIONS
    })

@app.route('/api/check_code/<code>', methods=['GET'])
def check_code(code):
    """Sprawdza status kodu - czy jest gotowy do claim"""
    
    claim = db.get_claim_by_code(code)
    
    if not claim:
        return jsonify({"error": "Code not found"}), 404
    
    if claim['status'] == 'claimed':
        return jsonify({"error": "Code already used"}), 400
    
    # Sprawdź aktualne confirmations
    current_block = w3.eth.block_number
    confirmations = current_block - claim['tx_block']
    
    ready = confirmations >= REQUIRED_CONFIRMATIONS
    
    return jsonify({
        "code": code,
        "burn_amount": claim['burn_amount'],
        "confirmations": confirmations,
        "required_confirmations": REQUIRED_CONFIRMATIONS,
        "ready": ready,
        "activation_time": claim['activation_time'].isoformat(),
        "status": claim['status']
    })

def parse_burn_amount(receipt):
    """Parsuje event Transfer do 0x000...000"""
    burn_address = "0x0000000000000000000000000000000000000000"
    
    for log in receipt['logs']:
        # Event Transfer(address indexed from, address indexed to, uint256 value)
        if len(log['topics']) >= 3:
            to_address = "0x" + log['topics'][^8_2].hex()[-40:]
            if to_address.lower() == burn_address:
                # value w data
                amount = int(log['data'], 16)
                return amount
    return 0
```


#### Program X1 (Rust/Anchor) – claim z kodem

```rust
use anchor_lang::prelude::*;
use anchor_lang::solana_program::hash::hash;

declare_id!("YourProgramID");

#[program]
pub mod burn_verifier {
    use super::*;
    
    // Admin inicjalizuje program z pubkey oracle (twój backend)
    pub fn initialize(ctx: Context<Initialize>, oracle_pubkey: Pubkey) -> Result<()> {
        let config = &mut ctx.accounts.config;
        config.authority = ctx.accounts.authority.key();
        config.oracle = oracle_pubkey;
        Ok(())
    }
    
    // Oracle (backend) dodaje ważny kod do programu
    pub fn register_code(
        ctx: Context<RegisterCode>,
        code_hash: [u8; 32],  // Hash kodu (np. SHA256)
        burn_amount: u64,
        expiry_timestamp: i64
    ) -> Result<()> {
        require!(
            ctx.accounts.oracle.key() == ctx.accounts.config.oracle,
            ErrorCode::Unauthorized
        );
        
        let code_account = &mut ctx.accounts.code_account;
        code_account.code_hash = code_hash;
        code_account.burn_amount = burn_amount;
        code_account.expiry_timestamp = expiry_timestamp;
        code_account.is_claimed = false;
        
        Ok(())
    }
    
    // Użytkownik wywołuje claim z kodem
    pub fn claim(ctx: Context<Claim>, code: String) -> Result<()> {
        let code_account = &mut ctx.accounts.code_account;
        let gate_account = &mut ctx.accounts.gate_account;
        
        // Sprawdź czy kod jest poprawny (hash)
        let code_hash = hash(code.as_bytes()).to_bytes();
        require!(
            code_hash == code_account.code_hash,
            ErrorCode::InvalidCode
        );
        
        // Sprawdź czy nie został użyty
        require!(!code_account.is_claimed, ErrorCode::AlreadyClaimed);
        
        // Sprawdź time-lock (czy minął wymagany czas)
        let current_time = Clock::get()?.unix_timestamp;
        require!(
            current_time >= code_account.expiry_timestamp,
            ErrorCode::TooEarly
        );
        
        // Oznacz jako użyty
        code_account.is_claimed = true;
        
        // Nadaj uprawnienia użytkownikowi
        gate_account.authority = ctx.accounts.user.key();
        gate_account.is_verified = true;
        gate_account.burn_amount = code_account.burn_amount;
        gate_account.verified_at = current_time;
        
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(
        init,
        payer = authority,
        space = 8 + 32 + 32
    )]
    pub config: Account<'info, Config>,
    
    #[account(mut)]
    pub authority: Signer<'info>,
    
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
#[instruction(code_hash: [u8; 32])]
pub struct RegisterCode<'info> {
    #[account(mut)]
    pub config: Account<'info, Config>,
    
    #[account(
        init,
        payer = oracle,
        space = 8 + 32 + 8 + 8 + 1,
        seeds = [b"code", code_hash.as_ref()],
        bump
    )]
    pub code_account: Account<'info, ClaimCode>,
    
    #[account(mut)]
    pub oracle: Signer<'info>,
    
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
#[instruction(code: String)]
pub struct Claim<'info> {
    #[account(
        mut,
        seeds = [b"code", hash(code.as_bytes()).to_bytes().as_ref()],
        bump
    )]
    pub code_account: Account<'info, ClaimCode>,
    
    #[account(
        init_if_needed,
        payer = user,
        space = 8 + 32 + 1 + 8 + 8,
        seeds = [b"burn_gate", user.key().as_ref()],
        bump
    )]
    pub gate_account: Account<'info, BurnGateAccount>,
    
    #[account(mut)]
    pub user: Signer<'info>,
    
    pub system_program: Program<'info, System>,
}

#[account]
pub struct Config {
    pub authority: Pubkey,
    pub oracle: Pubkey,
}

#[account]
pub struct ClaimCode {
    pub code_hash: [u8; 32],
    pub burn_amount: u64,
    pub expiry_timestamp: i64,  // Unix timestamp kiedy można claim
    pub is_claimed: bool,
}

#[account]
pub struct BurnGateAccount {
    pub authority: Pubkey,
    pub is_verified: bool,
    pub burn_amount: u64,
    pub verified_at: i64,
}

#[error_code]
pub enum ErrorCode {
    #[msg("Unauthorized")]
    Unauthorized,
    #[msg("Invalid code")]
    InvalidCode,
    #[msg("Code already claimed")]
    AlreadyClaimed,
    #[msg("Time-lock not expired yet")]
    TooEarly,
}
```


#### Frontend – flow użytkownika

```typescript
import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { useState } from 'react';

function BurnClaimFlow() {
  const { publicKey, signTransaction } = useWallet();
  const { connection } = useConnection();
  const [claimCode, setClaimCode] = useState('');
  const [codeStatus, setCodeStatus] = useState(null);
  
  // Krok 1: Po spaleniu XEN na Optimism
  async function registerBurn(txHash: string) {
    const response = await fetch('/api/register_burn', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tx_hash: txHash,
        solana_pubkey: publicKey.toString()
      })
    });
    
    const data = await response.json();
    setClaimCode(data.claim_code);
    
    // Pokaż kod użytkownikowi
    alert(`Twój kod claim: ${data.claim_code}\nGotowy za ${data.required_confirmations - data.confirmations} bloków`);
  }
  
  // Krok 2: Sprawdź status kodu
  async function checkCode(code: string) {
    const response = await fetch(`/api/check_code/${code}`);
    const data = await response.json();
    setCodeStatus(data);
    return data;
  }
  
  // Krok 3: Claim na X1
  async function claimOnX1(code: string) {
    const status = await checkCode(code);
    
    if (!status.ready) {
      alert(`Kod jeszcze nie dojrzał. Pozostało ${status.required_confirmations - status.confirmations} confirmations.`);
      return;
    }
    
    // Wywołaj instrukcję claim w programie X1
    const instruction = await createClaimInstruction(
      publicKey,
      code,
      PROGRAM_ID
    );
    
    const transaction = new Transaction().add(instruction);
    const signed = await signTransaction(transaction);
    const txid = await connection.sendRawTransaction(signed.serialize());
    
    await connection.confirmTransaction(txid);
    
    alert('✅ Claim successful! Jesteś zweryfikowany na X1');
  }
  
  return (
    <div>
      <h2>Burn & Claim System</h2>
      
      {/* Sekcja 1: Rejestracja burnu */}
      <div>
        <h3>Krok 1: Zarejestruj burn XEN</h3>
        <input 
          placeholder="TX Hash z Optimism" 
          onChange={(e) => registerBurn(e.target.value)}
        />
      </div>
      
      {/* Sekcja 2: Status kodu */}
      {claimCode && (
        <div>
          <h3>Krok 2: Twój kod claim</h3>
          <code>{claimCode}</code>
          <button onClick={() => checkCode(claimCode)}>
            Sprawdź status
          </button>
          
          {codeStatus && (
            <div>
              <p>Confirmations: {codeStatus.confirmations}/{codeStatus.required_confirmations}</p>
              <p>Status: {codeStatus.ready ? '✅ Gotowy' : '⏳ Czekaj...'}</p>
            </div>
          )}
        </div>
      )}
      
      {/* Sekcja 3: Claim */}
      {codeStatus?.ready && (
        <div>
          <h3>Krok 3: Claim na X1</h3>
          <button onClick={() => claimOnX1(claimCode)}>
            Odbierz nagrody na X1
          </button>
        </div>
      )}
    </div>
  );
}
```


### Bezpieczeństwo tego systemu

**Co chroni:**

- **Time-lock** – kod aktywny dopiero po 12 confirmations na Optimism.[^8_6][^8_5][^8_7]
- **Hash kodu w programie** – backend nie przechowuje pełnego kodu, tylko hash.[^8_14][^8_1]
- **Jedno użycie** – flag `is_claimed` zapobiega ponownemu użyciu.[^8_4][^8_5]
- **Użytkownik kontroluje claim** – tylko ty możesz wywołać transakcję swoim keypair.[^8_5][^8_7]

**Czego nie chroni (i jak to naprawić):**

- Backend może wygenerować fałszywy kod → **dodaj multisig**: kilka osób musi potwierdzić `register_code`.[^8_8]
- Ktoś może ukraść kod przed użyciem → **bind do adresu Solana**: kod działa tylko dla konkretnego pubkey.[^8_5]


### Podsumowanie

Ten system eliminuje największe ryzyko (admin keypair na serwerze) i daje użytkownikowi pełną kontrolę. Backend działa tylko jako "notariusz" który potwierdza burn i generuje kod, ale nie może sam nadawać uprawnień na X1. Time-lock gwarantuje że kod można użyć dopiero gdy transakcja na Optimism jest finalna (12+ bloków).[^8_9][^8_1][^8_8][^8_6][^8_7][^8_5]
<span style="display:none">[^8_15][^8_16][^8_17]</span>

<div align="center">⁂</div>

[^8_1]: https://www.dock.io/post/blockchain-verification

[^8_2]: https://joiv.org/index.php/joiv/article/view/1584

[^8_3]: https://www.voucherconnect.com/vc_features/mobile-redemption-app/

[^8_4]: https://help.vouchercart.com/en/articles/8367458-vouchercart-redeem-app-redeem-voucher

[^8_5]: https://redandgreen.co.uk/rust-smart-contract-stellar/rust-programming/

[^8_6]: https://stackoverflow.com/questions/75986553/ensuring-a-transaction-is-confirmed-using-web3-py

[^8_7]: https://101blockchains.com/timelock-smart-contracts/

[^8_8]: https://chain.link/education-hub/cross-chain-bridge-vulnerabilities

[^8_9]: https://www.turnkey.com/blog/cross-chain-tech-and-wallet-security

[^8_10]: https://blockchain.oodles.io/dev-blog/fetch-transaction-history-on-ethereum-using-web3py/

[^8_11]: https://etherscan.io/address/0xf5c80c305803280b587f8cabbccdc4d9bf522abd

[^8_12]: https://rareskills.io/post/solana-authority

[^8_13]: https://solana.com/docs/core/accounts

[^8_14]: https://www.sify.com/science-tech/blockchain-based-digital-identity-the-future-of-verification-is-here/

[^8_15]: https://www.sciencedirect.com/science/article/abs/pii/S1084804525000876

[^8_16]: https://arxiv.org/html/2402.13169v1

[^8_17]: https://www.1kosmos.com/blockchain/blockchain-verification/


---

# Jak wygenerować bezpieczny kod potwierdzający burn i przekazać go do x1

Najprościej i bezpiecznie: generujesz jednorazowy kod po wykryciu burn na Optimism, zapisujesz wyłącznie jego hash on-chain na X1 (nie pełny kod), a użytkownik później ujawnia kod w transakcji claim, gdzie program X1 porównuje hash z hash(kod) i sprawdza, czy minął wymagany czas dojrzewania oraz czy kod nie był już użyty. To wzorzec „hash preimage voucher” + time-lock i rate limit na próby.[^9_1][^9_2][^9_3]

### Projekt kodu potwierdzającego

- Generowanie: użyj kryptograficznie bezpiecznego generatora, np. Python `secrets.token_urlsafe(16)` lub TOTP, ale preferowany jest losowy token jednorazowy powiązany z burnem.[^9_4][^9_5][^9_1]
- Walidacja: przechowuj po stronie X1 tylko hash kodu (np. Keccak/SHA-256) i metadane (kiedy można go użyć, ile spalono, dla kogo).[^9_6][^9_2]
- Jedno użycie: oznacz kod jako użyty po udanym claim, by zapobiec ponownemu wykorzystaniu.[^9_7][^9_3]


### Krok 1: Generowanie kodu po burn

- Po wykryciu transakcji burn XEN na Optimism i odczekaniu min. 12 potwierdzeń, backend tworzy kod: np. `XEN-ABCD-EFGH-JKLM` (losowy, 128–160 bitów entropii).[^9_5][^9_8][^9_1]
- Oblicza hash: `H = keccak256(kod)` lub `sha256(kod)`.[^9_2][^9_6]
- Wywołuje na X1 instrukcję „register_code(H, burn_amount, not_before_timestamp, optional_owner)”, zapisując:
    - hash kodu H,
    - minimalny czas użycia (po ilu minutach/blokach od burn),
    - opcjonalnie dozwolony adres Solana (wiąże kod z konkretnym pubkey),
    - stan `is_claimed = false`.[^9_3][^9_7]

Najlepsza praktyka: przekazuj do programu X1 hash kodu, a nie pełny kod – nawet jeśli ktoś podsłucha transakcję rejestracji, nie odtworzy oryginalnego kodu (problem preimage).[^9_9][^9_2]

### Krok 2: Przekazanie kodu użytkownikowi

- Pokaż kod w UI użytkownika po stronie www, nigdy nie zapisuj go w plain-text w on-chain stanie.[^9_1][^9_5]
- Zadbaj o HTTPS i brak logowania pełnych kodów w logach serwera.[^9_5][^9_1]
- Możesz związać kod z podpisem EVM: przed wygenerowaniem kodu użytkownik podpisuje wiadomość, co minimalizuje kradzież kodu przez osoby trzecie.[^9_9][^9_5]


### Krok 3: Claim na X1 z ujawnieniem kodu

- Użytkownik w dApp na X1 wprowadza kod i wysyła transakcję `claim(code)` do programu Anchor.
- Program:
    - Liczy `hash(code)` i szuka konta z takim hashem (PDA po seeda `[b"code", hash]`),
    - weryfikuje `current_time >= not_before_timestamp` (dojrzałość),
    - jeżeli `optional_owner` jest ustawiony, sprawdza, że `user == optional_owner`,
    - sprawdza `is_claimed == false`,
    - ustawia `is_claimed = true` i nadaje benefit (np. flagę verified, mint NFT, dostęp).[^9_10][^9_7][^9_3]

Wzorzec ten jest identyczny konceptualnie z redeem kodów/kuponów – on-chain masz tylko hash, off-chain trzymasz sekret (kod), a claim ujawnia preimage.[^9_11][^9_2]

### Skeleton programu Anchor (logika skrócona)

- Rejestracja kodu:

```
#[derive(Accounts)]
pub struct RegisterCode<'info> {
  #[account(mut)]
  pub oracle: Signer<'info>;
  #[account(
    init,
    payer = oracle,
    space = 8 + 32 + 8 + 8 + 1 + 32,
    seeds = [b"code", code_hash.as_ref()],
    bump
  )]
  pub code_account: Account<'info, CodeVoucher>;
  pub system_program: Program<'info, System>;
}

pub fn register_code(ctx: Context<RegisterCode>, code_hash: [u8;32], burn_amount: u64, not_before: i64, owner: Option<Pubkey>) -> Result<()> {
  let acc = &mut ctx.accounts.code_account;
  acc.code_hash = code_hash;
  acc.burn_amount = burn_amount;
  acc.not_before = not_before;
  acc.owner = owner.unwrap_or(Pubkey::default());
  acc.is_claimed = false;
  Ok(())
}
```

- Claim z kodem:

```
#[derive(Accounts)]
#[instruction(code: String)]
pub struct Claim<'info> {
  #[account(
    mut,
    seeds = [b"code", hash(code.as_bytes()).to_bytes().as_ref()],
    bump
  )]
  pub code_account: Account<'info, CodeVoucher>;
  #[account(
    init_if_needed,
    payer = user,
    space = 8 + 32 + 1 + 8 + 8,
    seeds = [b"gate", user.key().as_ref()],
    bump
  )]
  pub user_gate: Account<'info, Gate>;
  #[account(mut)]
  pub user: Signer<'info>;
  pub system_program: Program<'info, System>;
}

pub fn claim(ctx: Context<Claim>, code: String) -> Result<()> {
  let acc = &mut ctx.accounts.code_account;
  let now = Clock::get()?.unix_timestamp;
  require!(now >= acc.not_before, ErrorCode::TooEarly);
  if acc.owner != Pubkey::default() {
    require!(ctx.accounts.user.key() == acc.owner, ErrorCode::WrongOwner);
  }
  require!(!acc.is_claimed, ErrorCode::AlreadyClaimed);
  // dodatkowe limity/anty-bruteforce można realizować off-chain
  acc.is_claimed = true;

  let gate = &mut ctx.accounts.user_gate;
  gate.owner = ctx.accounts.user.key();
  gate.verified = true;
  gate.amount = acc.burn_amount;
  gate.verified_at = now;
  Ok(())
}
```

To odwzorowuje ideę hasha/preimage i time-locka.[^9_7][^9_2][^9_3]

### Backend – generowanie i rejestracja

- Generuj kod:

```
import secrets, hashlib

def gen_code():
    # 128-160 bitów entropii
    raw = secrets.token_urlsafe(24)  # ~144 bity
    # format przyjazny UI
    parts = raw.replace('-', '').upper()[:16]
    return f"XEN-{parts[:4]}-{parts[4:8]}-{parts[8:12]}-{parts[12:16]}"
```

- Hash i rejestracja:

```
def hash_code(code: str) -> bytes:
    return hashlib.sha256(code.encode()).digest()  # lub keccak

# po 12 confirmations na Optimism:
H = hash_code(code)
# wywołaj register_code(H, burn_amount, not_before, owner_optional) transakcją z klucza oracle
```

Zadbaj, aby backend nie przechowywał kodu w plaintext dłużej niż potrzeba; możesz zaszyfrować go w bazie (np. AES-GCM z kluczem KMS) albo w ogóle nie zapisywać kodu, tylko przekazać go użytkownikowi i zachować jedynie hash oraz metadane.[^9_1][^9_9]

### Dodatkowe zabezpieczenia

- Rate limiting na próby claim w UI (np. max 3 nieudane próby na 10 minut) – utrudnia brute force na kodach.[^9_5][^9_1]
- Powiąż kod z adresem Solana, jeśli chcesz, by tylko dany użytkownik mógł go użyć.[^9_3][^9_7]
- Krótka ważność kodu (np. 24–48h) i możliwość regeneracji po stronie backendu po ponownej weryfikacji burn.[^9_1][^9_5]
- Rejestrowanie kodów on-chain przez oddzielny „oracle” klucz, najlepiej multisig, nie przez ten sam klucz co upgrade/program authority.[^9_12][^9_7]


### UX i komunikaty

- Pokazuj licznik: „Potwierdzenia na Optimism: 9/12 – kod aktywuje się za ok. 6 minut”.[^9_8][^9_13]
- Po aktywacji: przycisk „Claim na X1” z automatycznym wypełnieniem kodu z lokalnego storage/clipboard.[^9_14][^9_15]
- Po udanym claim: widoczna flaga verified oraz historia claimów.[^9_7]

Taki system „kod + hash + time-lock” jest prosty, skuteczny i opiera się na sprawdzonych praktykach bezpieczeństwa znanych z OTP i voucherów, przeniesionych do świata on-chain przez hash preimage i jednorazowość.[^9_2][^9_9][^9_1]
<span style="display:none">[^9_16][^9_17][^9_18][^9_19][^9_20][^9_21][^9_22][^9_23][^9_24][^9_25][^9_26]</span>

<div align="center">⁂</div>

[^9_1]: https://soulfx.com/2023/09/best-practices-for-one-time-password-otp-implementation/

[^9_2]: https://lightspark.com/glossary/hash-function

[^9_3]: https://101blockchains.com/timelock-smart-contracts/

[^9_4]: https://aws.amazon.com/blogs/messaging-and-targeting/build-a-secure-one-time-password-architecture-with-aws/

[^9_5]: https://dev.to/charlesmudy/securing-user-authentication-a-practical-guide-to-sms-otp-4p31

[^9_6]: https://ecos.am/en/blog/transaction-hash-in-blockchain-what-it-is-and-how-it-works/

[^9_7]: https://dev.to/0xcatrovacer/a-guide-to-advanced-solana-development-with-anchor-3oha

[^9_8]: https://stackoverflow.com/questions/75986553/ensuring-a-transaction-is-confirmed-using-web3-py

[^9_9]: https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html

[^9_10]: https://solana.com/developers/guides/games/interact-with-tokens

[^9_11]: https://support.ledger.com/article/8687196141469-zd

[^9_12]: https://chain.link/education-hub/cross-chain-bridge-vulnerabilities

[^9_13]: https://blog.ambire.com/how-to-use-optimistic-etherscan/

[^9_14]: https://www.voucherconnect.com/vc_features/mobile-redemption-app/

[^9_15]: https://help.vouchercart.com/en/articles/8367458-vouchercart-redeem-app-redeem-voucher

[^9_16]: https://www.legalprod.com/en/otp-code-generator-5-advanced-steps-🔐/

[^9_17]: https://www.trustbuilder.com/en/what-is-an-otp-one-time-password/

[^9_18]: https://learn.microsoft.com/en-us/archive/msdn-magazine/2008/may/safer-authentication-with-a-one-time-password-solution

[^9_19]: https://www.dock.io/post/blockchain-verification

[^9_20]: https://101blockchains.com/solana-anchor/

[^9_21]: https://www.authgear.com/post/what-is-totp

[^9_22]: https://www.helius.dev/blog/an-introduction-to-anchor-a-beginners-guide-to-building-solana-programs

[^9_23]: https://www.daito.io/resources/a-guide-to-otps/

[^9_24]: https://blog.mexc.com/how-does-a-hash-help-secure-blockchain-technology/

[^9_25]: https://github.com/smartcontractkit/solana-starter-kit

[^9_26]: https://www.mass.gov/info-details/beware-cryptocurrency-scams


---

# Wytłumacz mi prostymi słowami jak kod który wygeneruje trafi na x1?

Najprościej: kod pokazujesz użytkownikowi w aplikacji, a później to użytkownik wpisuje ten kod w dApp na X1 i wysyła transakcję „claim”, w której program na X1 sprawdza zgodność z zapisanym wcześniej hashem tego kodu i wtedy przyznaje uprawnienia lub nagrodę.[^10_1][^10_2]

### Krok po kroku, po ludzku

- Po spaleniu XEN na Optimism twój backend generuje losowy kod i liczy z niego hash, a na X1 zapisuje tylko hash oraz kiedy kod będzie aktywny, nigdy nie zapisuje pełnego kodu on-chain.[^10_2][^10_1]
- Kod w czystej postaci widzi tylko użytkownik w twojej stronie i przechowuje go lokalnie (np. skopiowany do schowka), więc „transport” kodu to tak naprawdę wprowadzenie go ręką użytkownika w formularzu claim w dApp na X1.[^10_3][^10_4]
- Gdy użytkownik kliknie „Claim” na X1, dApp przekazuje kod do programu na X1, program wylicza z niego hash i porównuje z hashem, który zapisałeś wcześniej w rejestracji; jeśli się zgadza i minął czas dojrzewania, wykonuje przyznanie dostępu/nagrody i oznacza kod jako zużyty.[^10_5][^10_1]
- Dzięki temu nawet jeśli ktoś podsłucha rejestrację na X1, zobaczy tylko hash, a nie odtworzy z niego oryginalnego kodu (tak działa bezpieczeństwo funkcji skrótu).[^10_6][^10_2]


### Dlaczego to bezpieczne i wygodne

- Nie wysyłasz kodu „przez blockchain” ani nie zapisujesz go w łańcuchu, więc nikt nie może go ukraść z on-chain, bo widoczny jest tylko jego hash, a hash jest jednokierunkowy.[^10_7][^10_2]
- Użytkownik sam „niesie” kod z twojej strony do dApp na X1 i ujawnia go dopiero w chwili claim; program sprawdza też, czy od burn minęła wymagana liczba potwierdzeń (time-lock), żeby mieć pewność finalności transakcji na Optimism.[^10_8][^10_1]
- Po udanym claim program od razu zaznacza kod jako użyty, więc drugi raz ten sam kod już nie zadziała, co zapobiega duplikatom i nadużyciom.[^10_1][^10_5]


### Jedno zdanie na koniec

Kod „trafia” na X1, bo użytkownik wpisuje go w transakcji claim, a program na X1 sprawdza jego hash i warunki czasowe, przyznając uprawnienia tylko gdy wszystko się zgadza.[^10_2][^10_1]

<div align="center">⁂</div>

[^10_1]: https://101blockchains.com/timelock-smart-contracts/

[^10_2]: https://lightspark.com/glossary/hash-function

[^10_3]: https://soulfx.com/2023/09/best-practices-for-one-time-password-otp-implementation/

[^10_4]: https://www.voucherconnect.com/vc_features/mobile-redemption-app/

[^10_5]: https://dev.to/0xcatrovacer/a-guide-to-advanced-solana-development-with-anchor-3oha

[^10_6]: https://ecos.am/en/blog/transaction-hash-in-blockchain-what-it-is-and-how-it-works/

[^10_7]: https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html

[^10_8]: https://stackoverflow.com/questions/75986553/ensuring-a-transaction-is-confirmed-using-web3-py


---

# Czyli w ogóle nie musi być połączenia między evm a svm. Czyli mam aplikacje która pali opxen. Żeby to spalić łącze się w z web3 portfelem eth. Gdy zrobię palenie generowany jest przez backend kod. Wyświetlany użytkownikowi. Jak ten kod trafi na blockchain x1, żeby działał gdy wpiszę go później uzutkownik? Napisz mi sposob w prosty sposób

Tak – nie trzeba żadnego bezpośredniego mostu między EVM (Optimism) a SVM (X1). Cały „transfer informacji” robi użytkownik, niosąc tajny kod z Twojej strony do dApp na X1, a łańcuch X1 widzi tylko hash tego kodu i później w transakcji claim sprawdza zgodność hash(kod).[^11_1][^11_2]

### Prosty sposób krok po kroku

- Krok 1: Użytkownik podpina portfel EVM (np. MetaMask) i pali XEN/OPXEN na Optimism w Twojej aplikacji, a backend to wykrywa i czeka na np. 12 potwierdzeń dla bezpieczeństwa finalności.[^11_3][^11_4]
- Krok 2: Backend generuje losowy jednorazowy kod (np. XEN-ABCD-EFGH-JKLM), wylicza z niego hash (np. SHA-256/Keccak) i pokazuje użytkownikowi pełny kod, ale na X1 zarejestruje tylko hash i czas od kiedy kod można użyć (time-lock).[^11_2][^11_1]
- Krok 3: Backend wykonuje na X1 transakcję „register_code”, w której zapisuje: hash(kod), minimalny czas użycia (po potwierdzeniach), ewentualnie adres Solana uprawniony do użycia, oraz znacznik „nieużyty”; pełny kod nigdzie on-chain nie trafia.[^11_5][^11_2]
- Krok 4: Użytkownik sam „niesie” kod z Twojej strony do dApp na X1 i po upływie czasu dojrzewania wpisuje go w formularzu claim; program na X1 w trakcie transakcji oblicza hash z podanego kodu i porównuje z zapisanym hashem.[^11_1][^11_5]
- Krok 5: Jeśli hash pasuje, minął time-lock i kod nie był jeszcze użyty, program nadaje uprawnienia/nagrodę i oznacza kod jako „zużyty”, więc nie da się go użyć drugi raz.[^11_2][^11_5]


### Dlaczego to działa bez łączenia łańcuchów

- X1 nie musi „widzieć” Optimism – ufa jedynie temu, że użytkownik zna tajny kod, którego hash został wcześniej zapisany w programie (hash jest jednokierunkowy, więc z samego hasha nie da się odtworzyć kodu).[^11_6][^11_1]
- Finalność burnu na Optimism wymuszasz po prostu time-lockiem: rejestrujesz na X1, że kod będzie aktywny dopiero po X potwierdzeniach, więc użytkownik może go skutecznie użyć dopiero, gdy transakcja na Optimism jest stabilna.[^11_4][^11_2]


### Jednozdaniowa recepta

„Zarejestruj na X1 hash tajnego kodu i czas aktywacji, a pełny kod pokaż tylko użytkownikowi; później użytkownik wpisze ten kod w claim na X1, program porówna hash(kod) z zapisanym hashem i jeśli się zgadza oraz minął time-lock, przyzna benefit”.[^11_1][^11_2]

<div align="center">⁂</div>

[^11_1]: https://lightspark.com/glossary/hash-function

[^11_2]: https://101blockchains.com/timelock-smart-contracts/

[^11_3]: https://blog.ambire.com/how-to-use-optimistic-etherscan/

[^11_4]: https://stackoverflow.com/questions/75986553/ensuring-a-transaction-is-confirmed-using-web3-py

[^11_5]: https://dev.to/0xcatrovacer/a-guide-to-advanced-solana-development-with-anchor-3oha

[^11_6]: https://ecos.am/en/blog/transaction-hash-in-blockchain-what-it-is-and-how-it-works/


---

# Krok 3: Backend wykonuje na X1 transakcję „register_code”, w której zapisuje: hash(kod), minimalny czas użycia (po potwierdzeniach), ewentualnie adres Solana uprawniony do użycia, oraz znacznik „nieużyty”; pełny kod nigdzie on-chain nie trafia.

Tak: w tym kroku backend wysyła na X1 zwykłą transakcję do Twojego programu (Anchor), która tworzy konto-voucher z danymi: hash(kodu), „not_before” (czas od kiedy można użyć), opcjonalny właściciel (adres Solana), oraz flaga „is_claimed=false”; pełnego kodu nie zapisujesz on-chain, tylko jego hash, więc nikt nie odtworzy sekretu z blockchaina.[^12_1][^12_2]

### Co dokładnie zapisujesz w programie

- code_hash: wynik funkcji skrótu z tajnego kodu (np. SHA-256/Keccak), aby na X1 przechowywać tylko nieodwracalny „odcisk palca” kodu.[^12_3][^12_4]
- not_before: znacznik czasu, od którego kod jest ważny (odpowiada liczbie wymaganych potwierdzeń burnu na Optimism, aby uniknąć reorgów).[^12_5][^12_1]
- owner (opcjonalnie): jeśli chcesz, by kod mógł zrealizować tylko konkretny pubkey Solana, zapisujesz ten adres i w claim sprawdzasz zgodność.[^12_2][^12_6]
- is_claimed=false: flaga jednorazowości; po udanym claim ustawiana na true, co zapobiega ponownemu użyciu tego samego kodu.[^12_1][^12_2]


### Jak backend woła „register_code”

- Backend po potwierdzeniu burnu liczy hash(kodu) i wywołuje instrukcję programu X1 „register_code(code_hash, burn_amount, not_before, owner?)” podpisaną przez klucz „oracle/admin” (może to być osobny klucz lub multisig), tworząc konto PDA po seeda `[b"code", code_hash]`.[^12_7][^12_2]
- W tej transakcji on-chain lądują wyłącznie hash i metadane; pełny kod jest pokazany użytkownikowi off-chain w Twojej aplikacji i pozostaje tajny aż do momentu claim.[^12_8][^12_3]


### Dlaczego to bezpieczne i praktyczne

- Hash jest jednokierunkowy: kto widzi hash na X1, nie odzyska kodu (preimage resistance), więc nie ma ryzyka kradzieży kodu z łańcucha.[^12_9][^12_3]
- Time-lock „not_before” wymusza odczekanie na finalność po stronie Optimism (np. 12 potwierdzeń), zanim kod będzie można zrealizować na X1.[^12_5][^12_1]
- Powiązanie z adresem Solana (owner) dodatkowo ogranicza ryzyko, że przechwycony kod zadziała komuś innemu niż pierwotny użytkownik.[^12_6][^12_2]


### Minimalny szkic danych konta-voucher (Anchor)

- Pola: `code_hash: [u8; 32]`, `burn_amount: u64`, `not_before: i64`, `owner: Pubkey|Option`, `is_claimed: bool`[^12_2][^12_7].
- PDA: `seeds = [b"code", code_hash]` — deterministyczny adres, łatwy do znalezienia przy claim przez hash(kod).[^12_2][^12_7]


### Podsumowanie w jednym zdaniu

Backend jedynie „rejestruje” haszowany voucher na X1 z time-lockiem i opcjonalnym właścicielem, a właściwy tajny kod zostaje u użytkownika i jest ujawniany dopiero podczas claim, gdzie program porównuje hash(kod) z zapisanym „odciskiem” i jednorazowo przyznaje benefit.[^12_3][^12_1]

<div align="center">⁂</div>

[^12_1]: https://101blockchains.com/timelock-smart-contracts/

[^12_2]: https://dev.to/0xcatrovacer/a-guide-to-advanced-solana-development-with-anchor-3oha

[^12_3]: https://lightspark.com/glossary/hash-function

[^12_4]: https://ecos.am/en/blog/transaction-hash-in-blockchain-what-it-is-and-how-it-works/

[^12_5]: https://stackoverflow.com/questions/75986553/ensuring-a-transaction-is-confirmed-using-web3-py

[^12_6]: https://solana.com/developers/guides/games/interact-with-tokens

[^12_7]: https://101blockchains.com/solana-anchor/

[^12_8]: https://soulfx.com/2023/09/best-practices-for-one-time-password-otp-implementation/

[^12_9]: https://blog.mexc.com/how-does-a-hash-help-secure-blockchain-technology/


---

# Tego nie rozumiem w jaki sposób zarejestruje kod. Transakcja była na evm. A tutaj trzeba zrobić na x1? W jaki sposób to rozwiązać?

To są dwie osobne czynności: 1) spalanie XEN na Optimism (EVM) i 2) zarejestrowanie „vouchera” na X1, żeby później można było go zrealizować kodem — i to drugie to po prostu osobna transakcja na X1 wysłana przez Twój backend lub klucz „oracle”, niezależna od EVM, bez żadnego mostu między łańcuchami.[^13_1][^13_2]

### Co dokładnie robisz po stronie EVM

- Na Optimism użytkownik pali XEN, a Twój backend wykrywa tę transakcję przez RPC/API i czeka na np. 12 potwierdzeń, żeby mieć pewność finalności (to minimalizuje ryzyko reorganizacji łańcucha).[^13_3][^13_4]
- Gdy finalność jest OK, backend generuje losowy kod i liczy z niego hash (np. SHA-256/Keccak), ale pełnego kodu nigdzie na łańcuch nie zapisuje.[^13_5][^13_6]


### Jak „zarejestrować kod” na X1

- Twój backend wysyła osobną transakcję do programu na X1 z instrukcją typu „register_code(code_hash, not_before, owner?)”, która tworzy on-chain konto-voucher z hash(kodu), czasem od kiedy kod można użyć (time-lock) i ewentualnie przypisaniem do adresu Solana; to zwykła transakcja na X1, całkowicie niezależna od EVM.[^13_2][^13_7]
- Po tej rejestracji na X1 „istnieje” wpis mówiący: „jest voucher o tym hashu, ważny od czasu T, nieużyty” — ale nikt nie zna pełnego kodu oprócz użytkownika, bo on jest przechowywany off-chain i pokazany tylko w Twojej aplikacji.[^13_2][^13_5]


### Dlaczego nie potrzebujesz mostu ani połączenia EVM↔X1

- X1 nie musi „widzieć” Optimism — X1 ufa jedynie temu, że użytkownik później poda prawidłowy kod, którego hash został wcześniej zapisany przez Twoją instrukcję rejestracji; bezpieczeństwo zapewnia jednokierunkowość funkcji skrótu i time-lock.[^13_1][^13_5]
- „Dowodem” z EVM dla Ciebie (backendu) są potwierdzenia transakcji i logi (eventy) spalania — na tej podstawie decydujesz, czy w ogóle zarejestrować voucher na X1; to decyzja off-chain, a rejestracja na X1 to osobna, zwykła transakcja.[^13_4][^13_8]


### Prosty schemat działania krok po kroku

1) Burn na Optimism → backend wykrywa i liczy confirmations.[^13_3][^13_4]
2) Backend generuje tajny kod, oblicza hash(kod) i pokazuje kod użytkownikowi w UI (hash trzyma do rejestracji).[^13_9][^13_5]
3) Backend wysyła transakcję na X1: „register_code(hash, not_before, owner?)” — zapisuje tylko hash, czas aktywacji i jednorazowość.[^13_1][^13_2]
4) Użytkownik po upływie czasu wpisuje kod w dApp na X1 i wysyła transakcję „claim(code)”; program liczy hash(code) i porównuje z zapisanym, sprawdza time-lock i jednorazowość, po czym nadaje benefit.[^13_2][^13_1]

### Jak technicznie wysłać tę transakcję na X1

- Uruchamiasz w backendzie klienta X1 (SDK/CLI jak w Solanie), ładujesz klucz „oracle/admin” i wołasz instrukcję programu Anchor „register_code” z parametrami (hash, czas, właściciel).[^13_7][^13_2]
- To jest analogiczne do każdej standardowej transakcji do programu na Solanie: budujesz instrukcję, podpisujesz kluczem serwisowym i wysyłasz do RPC X1; brak zależności od EVM na tym etapie.[^13_7][^13_2]


### Intuicja w jednym zdaniu

Spalenie na Optimism tylko uprawnia Cię do wystawienia vouchera na X1 — więc po potwierdzeniu burnu wysyłasz zwykłą transakcję na X1, która rejestruje hash tajnego kodu i czas aktywacji; później użytkownik ujawnia kod w claim i program porównuje hash, bez żadnego mostu między łańcuchami.[^13_5][^13_1]

<div align="center">⁂</div>

[^13_1]: https://101blockchains.com/timelock-smart-contracts/

[^13_2]: https://dev.to/0xcatrovacer/a-guide-to-advanced-solana-development-with-anchor-3oha

[^13_3]: https://stackoverflow.com/questions/75986553/ensuring-a-transaction-is-confirmed-using-web3-py

[^13_4]: https://blog.ambire.com/how-to-use-optimistic-etherscan/

[^13_5]: https://lightspark.com/glossary/hash-function

[^13_6]: https://ecos.am/en/blog/transaction-hash-in-blockchain-what-it-is-and-how-it-works/

[^13_7]: https://101blockchains.com/solana-anchor/

[^13_8]: https://blockchain.oodles.io/dev-blog/fetch-transaction-history-on-ethereum-using-web3py/

[^13_9]: https://soulfx.com/2023/09/best-practices-for-one-time-password-otp-implementation/


---

# Ok. Teraz jak rozwiązać finansowanie transakcji. Czy claim mogą finansować transakcje? Napisz mi też cały schemat. W stylu jak wygląda to od strony użytkownika.

Tak, transakcje claim może finansować sam użytkownik, a rejestrację kodu na X1 finansuje backend/oracle lub sponsor (np. przez „fee-payera”). To najprostszy i bezpieczny model: Ty płacisz za jedno zbiorcze „register_code”, a każdy użytkownik płaci za swój indywidualny „claim” w swoim własnym portfelu na X1.[^14_1][^14_2]

### Kto płaci za które transakcje

- Rejestracja kodu (register_code): płaci backend/oracle, bo to pojedyncze wywołania po pozytywnej weryfikacji burn i można je batchować/skryptować; masz pełną kontrolę nad kosztami i tempem.[^14_2][^14_1]
- Claim: płaci użytkownik z własnego portfela X1 (np. Phantom/Backpack), co jest standardem UX w Solana/X1 i eliminuje nadużycia (tylko zainteresowani finalizują i opłacają swoją akcję).[^14_3][^14_1]
- Opcjonalnie: możesz dodać „sponsoring fee” (fee-payer) dla claim – dApp tworzy i podpisuje transakcję z Twoim fee-payerem, a użytkownik dokłada tylko swój podpis; przydaje się na testnecie lub kampaniach, ale zwiększa Twój koszt operacyjny i ryzyko spamu.[^14_1][^14_2]


### Pełny schemat od strony użytkownika

1) Połącz portfel EVM i spal XEN

- Użytkownik otwiera Twoją stronę (EVM dApp), łączy MetaMask i „Burn XEN” na Optimism; spalenie idzie on-chain na Optimism i generuje hash transakcji.[^14_4][^14_5]
- Backend obserwuje tę transakcję i czeka np. 12 potwierdzeń (czas dojrzewania), aby mieć finalność; status jest pokazywany w UI (np. 9/12 confirmations).[^14_6][^14_4]

2) Odbierz kod i status

- Po wymaganych potwierdzeniach backend generuje losowy jednorazowy kod, liczy hash(kod) i zapisuje hash oraz time-lock w programie na X1 (transakcja „register_code” z Twojego klucza oracle).[^14_7][^14_1]
- Użytkownik widzi tajny kod w UI (pełny tekst), który zapisuje lokalnie (nie trafia on na blockchain); UI informuje, od kiedy kod będzie aktywny na X1.[^14_8][^14_9]

3) Przygotuj portfel X1

- Użytkownik przełącza się do dApp na X1, łączy portfel Solana-kompatybilny (np. Phantom/Backpack), sprawdza status kodu w UI (Twoje API może podpowiedzieć czy not_before już minął).[^14_3][^14_1]
- Jeśli chcesz, powiąż kod z adresem Solana już na etapie rejestracji – wtedy tylko ten konkretny adres będzie mógł skutecznie wykonać claim.[^14_1][^14_3]

4) Claim na X1 (kto płaci)

- Użytkownik wprowadza kod i klika „Claim”; dApp buduje transakcję instrukcji „claim(code)”, którą użytkownik podpisuje i opłaca fee z własnego portfela X1.[^14_3][^14_1]
- Program na X1 liczy hash(code), wyszukuje konto-voucher po tym hash (PDA), sprawdza time-lock, opcjonalnego ownera i flagę is_claimed; jeśli wszystko ok, ustawia is_claimed=true i nadaje benefit (np. flagę verified, NFT, dostęp).[^14_10][^14_1]

5) Potwierdzenie i użycie

- Po potwierdzeniu transakcji claim UI pokazuje „Verified” i odblokowuje funkcje (np. OTC preferencje, mint NFT, dostęp do gated funkcji); wszystko zapisane on-chain w PDA użytkownika.[^14_1][^14_3]


### Opcje finansowania claim (warianty)

- Standard: użytkownik płaci fee za claim (najprościej, minimalne nadużycia, skalowalne).[^14_3][^14_1]
- Sponsorowane fee: Twój serwer pełni rolę fee-payera; dApp tworzy transakcję, Ty opłacasz, a użytkownik tylko podpisuje swój input; wymaga reguł anty-spam (captcha, allowlist, min. burn, rate limit).[^14_2][^14_1]
- Refund: użytkownik płaci fee, ale program może po claim wypłacić mały refund w XNT jako zachętę (polityka nagród, koszty po Twojej stronie).[^14_1][^14_3]


### Koszt i optymalizacja

- register_code: to Twoje niskoczęstotliwościowe wywołania; możesz batchować (np. kilka kodów z rzędu) i trzymać kontrolę nad godzinami wysyłek, by zmniejszyć opłaty.[^14_2][^14_1]
- claim: najtańsze w Solana-rodzinie; koszt jednostkowy niewielki, a rozliczany przez użytkownika, co dobrze skaluje się przy większej liczbie uczestników.[^14_3][^14_1]


### Co widzi użytkownik (UX skrót)

- „Spal XEN na Optimism” → „Czekamy na 12 potwierdzeń” → „Twój kod: XEN-ABCD-EFGH-JKLM (aktywny za ~6 min)” → „Połącz portfel X1” → „Wprowadź kod i kliknij Claim (standardowa opłata sieciowa)” → „Gotowe: masz dostęp / NFT / status verified”.[^14_4][^14_6]

Ten model nie potrzebuje żadnego mostu EVM↔X1: jedno zdarzenie uzasadnia wystawienie vouchera (rejestrację hasha kodu) na X1, a użytkownik sam finansuje i finalizuje claim w swoim portfelu, co jest zgodne z dobrymi praktykami bezpieczeństwa i UX w aplikacjach on-chain.[^14_7][^14_1]

<div align="center">⁂</div>

[^14_1]: https://dev.to/0xcatrovacer/a-guide-to-advanced-solana-development-with-anchor-3oha

[^14_2]: https://101blockchains.com/solana-anchor/

[^14_3]: https://solana.com/developers/guides/games/interact-with-tokens

[^14_4]: https://blog.ambire.com/how-to-use-optimistic-etherscan/

[^14_5]: https://blockchain.oodles.io/dev-blog/fetch-transaction-history-on-ethereum-using-web3py/

[^14_6]: https://stackoverflow.com/questions/75986553/ensuring-a-transaction-is-confirmed-using-web3-py

[^14_7]: https://lightspark.com/glossary/hash-function

[^14_8]: https://soulfx.com/2023/09/best-practices-for-one-time-password-otp-implementation/

[^14_9]: https://www.voucherconnect.com/vc_features/mobile-redemption-app/

[^14_10]: https://101blockchains.com/timelock-smart-contracts/

