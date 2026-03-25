import homeSectionsData from "./data/home-sections.json";
import offersData from "./data/offers.json";
import usersData from "./data/users.json";
import type { MockHomeSection, MockOffer, MockUser } from "./types";

export const users = usersData as MockUser[];
export const offers = offersData as MockOffer[];
export const homeSections = homeSectionsData as MockHomeSection[];

export const usersById = new Map(users.map((user) => [user.id, user] as const));
export const offersById = new Map(
  offers.map((offer) => [offer.id, offer] as const),
);
export const homeSectionsById = new Map(
  homeSections.map((section) => [section.id, section] as const),
);

export const getUserById = (userId: string) => usersById.get(userId);

export const getOfferById = (offerId: string) => offersById.get(offerId);

export const getOffersByIds = (offerIds: string[]) =>
  offerIds
    .map((offerId) => getOfferById(offerId))
    .filter((offer): offer is MockOffer => Boolean(offer));

export const getOffersBySectionId = (sectionId: string) => {
  const section = homeSectionsById.get(sectionId);

  return section ? getOffersByIds(section.offerIds) : [];
};

export const getLatestOffers = (limit = offers.length) =>
  [...offers]
    .sort(
      (leftOffer, rightOffer) =>
        new Date(rightOffer.createdAt).getTime() -
        new Date(leftOffer.createdAt).getTime(),
    )
    .slice(0, limit);

export const getRelatedOffers = (offerId: string, limit = 4) => {
  const currentOffer = getOfferById(offerId);

  if (!currentOffer) {
    return [];
  }

  return offers
    .filter(
      (offer) =>
        offer.id !== currentOffer.id &&
        offer.categoryId === currentOffer.categoryId,
    )
    .slice(0, limit);
};
