const JUMIO = 'jumio';

export type VerificationJumioOption = {
  verification_methods: string[];
};

const hasJumioMethod = (items: VerificationJumioOption[]): boolean =>
  Boolean(items.find((i) => i.verification_methods.includes(JUMIO)));

export default hasJumioMethod;
