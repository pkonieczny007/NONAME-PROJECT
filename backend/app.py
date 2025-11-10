import os
import secrets
import string
import hashlib
from datetime import datetime, timedelta
from flask import Flask, request, jsonify
from flask_cors import CORS
from web3 import Web3
from dotenv import load_dotenv
from sqlalchemy import create_engine, Column, Integer, String, DateTime, Boolean, Numeric
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

load_dotenv()

app = Flask(__name__)
CORS(app)

# Database setup
engine = create_engine(os.getenv('DATABASE_URL', 'sqlite:///burn_verifier.db'))
Base = declarative_base()
Session = sessionmaker(bind=engine)

class BurnVerification(Base):
    __tablename__ = 'burn_verifications'
    id = Column(Integer, primary_key=True)
    evm_address = Column(String(42), nullable=False)
    solana_pubkey = Column(String(44))
    total_burned = Column(Numeric(78, 0))
    last_burn_tx = Column(String(66))
    verified_at = Column(DateTime)
    status = Column(String(20), default='pending')

Base.metadata.create_all(engine)

# Web3 setup for Optimism
w3 = Web3(Web3.HTTPProvider(os.getenv('OPTIMISM_RPC_URL', 'https://mainnet.optimism.io')))

# Constants
REQUIRED_CONFIRMATIONS = 12
XEN_CONTRACT = os.getenv('XEN_CONTRACT_ADDRESS', '0xf5c80c305803280B587d036d2dEe35842d3BD13d')

def generate_claim_code():
    """Generate unique claim code"""
    chars = string.ascii_uppercase + string.digits
    code = ''.join(secrets.choice(chars) for _ in range(16))
    return f"XEN-{code[:4]}-{code[4:8]}-{code[8:12]}-{code[12:]}"

@app.route('/api/verify_burn', methods=['POST'])
def verify_burn():
    """Verify burn on Optimism and generate claim code"""
    data = request.json
    evm_address = data.get('evm_address')
    solana_pubkey = data.get('solana_pubkey')

    if not evm_address or not solana_pubkey:
        return jsonify({"error": "Missing addresses"}), 400

    # Check if already verified
    session = Session()
    existing = session.query(BurnVerification).filter_by(evm_address=evm_address).first()
    if existing:
        session.close()
        return jsonify({
            "verified": True,
            "burn_amount": str(existing.total_burned),
            "cached": True
        })

    # Verify burn (simplified - in real implementation, check events)
    burn_amount = check_burn_amount(evm_address)

    if burn_amount > 0:
        # Generate code
        claim_code = generate_claim_code()
        code_hash = hashlib.sha256(claim_code.encode()).digest()

        # Save to DB
        verification = BurnVerification(
            evm_address=evm_address,
            solana_pubkey=solana_pubkey,
            total_burned=burn_amount,
            verified_at=datetime.utcnow(),
            status='verified'
        )
        session.add(verification)
        session.commit()
        session.close()

        # Register on X1 (call program)
        register_on_x1(code_hash, burn_amount, solana_pubkey)

        return jsonify({
            "verified": True,
            "claim_code": claim_code,
            "burn_amount": str(burn_amount)
        })

    session.close()
    return jsonify({"verified": False, "message": "No burn found"}), 404

def check_burn_amount(evm_address):
    """Check burn amount for address (placeholder)"""
    # In real implementation, query Etherscan API or Web3 events
    # For now, return mock value
    return 1000000000000000000  # 1 XEN

def register_on_x1(code_hash, burn_amount, solana_pubkey):
    """Register code hash on X1 program (placeholder)"""
    # In real implementation, send transaction to X1 program
    pass

@app.route('/api/check_code/<code>', methods=['GET'])
def check_code(code):
    """Check if code is ready for claim"""
    # Implementation for checking code status
    return jsonify({"ready": True, "burn_amount": "1000000000000000000"})

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5050))
    app.run(debug=True, host='0.0.0.0', port=port)
