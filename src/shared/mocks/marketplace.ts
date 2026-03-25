import homeSectionsData from "./data/home-sections.json";
import offersData from "./data/offers.json";
import usersData from "./data/users.json";
import type { MockHomeSection, MockOffer, MockUser } from "./types";

import { readSessionMarketplaceItems } from "@shared/lib/session/marketplaceSession";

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

const getSessionUsers = (): MockUser[] =>
  readSessionMarketplaceItems().map((item) => item.user);

const getSessionOffers = (): MockOffer[] =>
  readSessionMarketplaceItems().map((item) => item.offer);

export const getAllUsers = (): MockUser[] => [...users, ...getSessionUsers()];

export const getAllOffers = (): MockOffer[] => [
  ...offers,
  ...getSessionOffers(),
];

export const getUserById = (userId: string) => {
  const staticUser = usersById.get(userId);

  if (staticUser) {
    return staticUser;
  }

  return getSessionUsers().find((user) => user.id === userId);
};

export const getOfferById = (offerId: string) => {
  const staticOffer = offersById.get(offerId);

  if (staticOffer) {
    return staticOffer;
  }

  return getSessionOffers().find((offer) => offer.id === offerId);
};

export const getOffersByIds = (offerIds: string[]) =>
  offerIds
    .map((offerId) => getOfferById(offerId))
    .filter((offer): offer is MockOffer => Boolean(offer));

export const getOffersBySectionId = (sectionId: string) => {
  const section = homeSectionsById.get(sectionId);

  return section ? getOffersByIds(section.offerIds) : [];
};

export const getLatestOffers = (limit?: number) => {
  const allOffers = getAllOffers();
  const resolvedLimit = limit ?? allOffers.length;

  return [...allOffers]
    .sort(
      (leftOffer, rightOffer) =>
        new Date(rightOffer.createdAt).getTime() -
        new Date(leftOffer.createdAt).getTime(),
    )
    .slice(0, resolvedLimit);
};

export const getRelatedOffers = (offerId: string, limit = 4) => {
  const currentOffer = getOfferById(offerId);

  if (!currentOffer) {
    return [];
  }

  return getAllOffers()
    .filter(
      (offer) =>
        offer.id !== currentOffer.id &&
        offer.categoryId === currentOffer.categoryId,
    )
    .slice(0, limit);
};
