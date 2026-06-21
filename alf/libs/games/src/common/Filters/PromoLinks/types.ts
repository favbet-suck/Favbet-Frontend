export interface IPromoLinkProps {
  name: 'promo' | 'tournament';
  link: string;
}

export interface IPromoLinksProps {
  config: {
    tournamentsURL?: string;
    promotionsURL?: string;
  };
}
