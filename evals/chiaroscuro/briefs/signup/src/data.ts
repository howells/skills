export type Account = {
  name: string;
  email: string;
  password: string;
  marinaName: string;
  /** The public booking page: <address>.berth.example */
  webAddress: string;
  berths: number;
  /** VHF channel boats call on. Optional. */
  vhfChannel?: number;
  acceptsTerms: boolean;
  wantsNewsletter: boolean;
};

export const rules = {
  password: { minLength: 12 },
  webAddress: { pattern: /^[a-z0-9-]{3,30}$/, changeableAfterSignUp: false },
  berths: { min: 1, max: 2000 },
  vhfChannel: { min: 1, max: 88 },
};

export const trial = { days: 30, cardRequired: false };

export class AddressTakenError extends Error {}

export async function createAccount(account: Account) {
  await new Promise((resolve) => setTimeout(resolve, 800));
  if (account.webAddress === "harbour") throw new AddressTakenError(account.webAddress);
  return { id: "mar_4820", webAddress: account.webAddress };
}
