use anchor_lang::prelude::*;
use anchor_lang::solana_program::hash::hash;

declare_id!("BurnVerifier111111111111111111111111111");

#[program]
pub mod burn_verifier {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        let config = &mut ctx.accounts.config;
        config.authority = ctx.accounts.authority.key();
        Ok(())
    }

    pub fn register_code(
        ctx: Context<RegisterCode>,
        code_hash: [u8; 32],
        burn_amount: u64,
        not_before: i64,
    ) -> Result<()> {
        let code_account = &mut ctx.accounts.code_account;
        code_account.code_hash = code_hash;
        code_account.burn_amount = burn_amount;
        code_account.not_before = not_before;
        code_account.is_claimed = false;
        Ok(())
    }

    pub fn claim(ctx: Context<Claim>, code: String) -> Result<()> {
        let code_account = &mut ctx.accounts.code_account;
        let gate_account = &mut ctx.accounts.gate_account;

        let code_hash = hash(code.as_bytes()).to_bytes();
        require!(code_hash == code_account.code_hash, ErrorCode::InvalidCode);

        let current_time = Clock::get()?.unix_timestamp;
        require!(current_time >= code_account.not_before, ErrorCode::TooEarly);

        require!(!code_account.is_claimed, ErrorCode::AlreadyClaimed);

        code_account.is_claimed = true;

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
        space = 8 + 32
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
        payer = authority,
        space = 8 + 32 + 8 + 8 + 1,
        seeds = [b"code", code_hash.as_ref()],
        bump
    )]
    pub code_account: Account<'info, CodeVoucher>,

    #[account(mut)]
    pub authority: Signer<'info>,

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
    pub code_account: Account<'info, CodeVoucher>,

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
}

#[account]
pub struct CodeVoucher {
    pub code_hash: [u8; 32],
    pub burn_amount: u64,
    pub not_before: i64,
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
    #[msg("Invalid code")]
    InvalidCode,
    #[msg("Code already claimed")]
    AlreadyClaimed,
    #[msg("Time-lock not expired yet")]
    TooEarly,
}
