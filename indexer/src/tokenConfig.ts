export interface TokenConfig {
    address: string;
    name: string;
    symbol: string;
    decimals: number;
}

export const TOKEN_CONFIGS: Record<string, TokenConfig> = {
    "0x6b175474e89094c44da98b954eedeac495271d0f": {
        address: "0x6B175474E89094C44Da98b954EedeAC495271d0F",
        name: "Dai Stablecoin",
        symbol: "DAI",
        decimals: 18,
    },
    "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48": {
        address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
        name: "USD Coin",
        symbol: "USDC",
        decimals: 6,
    },
    "0xdac17f958d2ee523a2206206994597c13d831ec7": {
        address: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
        name: "Tether USD",
        symbol: "USDT",
        decimals: 6,
    },
    "0xdc035d45d973e3ec169d2276ddab16f1e407384f": {
        address: "0xdC035D45d973E3EC169d2276DDab16f1e407384F",
        name: "USDS",
        symbol: "USDS",
        decimals: 18,
    },
};

export function getTokenConfig(address: string): TokenConfig | null {
    return TOKEN_CONFIGS[address.toLowerCase()] || null;
}

export function normalizeAmount(amount: bigint, decimals: number): bigint {
    // Convert to 18 decimal places (standard for calculations)
    const targetDecimals = 18;
    const decimalDiff = targetDecimals - decimals;

    if (decimalDiff > 0) {
        // Need to multiply (e.g., USDC 6 decimals -> 18 decimals)
        return amount * BigInt(10 ** decimalDiff);
    } else if (decimalDiff < 0) {
        // Need to divide (e.g., if we had a token with 20 decimals -> 18 decimals)
        return amount / BigInt(10 ** Math.abs(decimalDiff));
    } else {
        // Already 18 decimals
        return amount;
    }
}

export function normalizeAmountToUSD(amount: bigint, tokenAddress: string): bigint {
    const tokenConfig = getTokenConfig(tokenAddress);
    if (!tokenConfig) {
        // If token not configured, assume 18 decimals
        return amount;
    }

    return normalizeAmount(amount, tokenConfig.decimals);
}

export function convertToUSDUnits(amount: bigint): bigint {
    // Convert from normalized amount (18 decimals) to USD units
    // This rounds to the nearest USD unit for readability
    const normalizedDecimals = 18;
    const targetDecimals = 0; // USD units (no decimals)
    const decimalDiff = normalizedDecimals - targetDecimals;
    
    // Round to nearest USD unit
    const halfUnit = BigInt(10 ** (decimalDiff - 1)); // Half of the smallest unit
    return (amount + halfUnit) / BigInt(10 ** decimalDiff);
} 