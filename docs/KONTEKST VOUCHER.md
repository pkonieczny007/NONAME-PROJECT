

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

