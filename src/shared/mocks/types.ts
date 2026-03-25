import type { IconName } from "@shared/ui";
import type { SkillTagProps } from "@shared/ui/SkillTag";

export type SelectOption = {
  label: string;
  value: string;
};

export type CategorizedSelectOption = SelectOption & {
  categoryId: string;
};

export type MockSkillSubcategory = {
  id: string;
  title: string;
};

export type MockSkillCategory = {
  id: string;
  title: string;
  icon: IconName;
  tagColor: SkillTagProps["color"];
  subcategories: MockSkillSubcategory[];
};

export type MockCity = {
  id: string;
  title: string;
};

export type MockGender = {
  id: string;
  title: string;
  value: string;
};

export type MockUser = {
  id: string;
  name: string;
  cityId: string;
  age: number;
  genderId: string;
  avatarSrc: string;
  bio: string;
  learningSkillIds: string[];
};

export type MockOffer = {
  id: string;
  authorId: string;
  title: string;
  categoryId: string;
  subcategoryId: string;
  createdAt: string;
  description: string;
  gallery: string[];
  likesCount: number;
  isLiked: boolean;
};

export type MockHomeSection = {
  id: string;
  title: string;
  offerIds: string[];
};

export type MockNotificationType = "OFFER_TO_ME" | "ACCEPT_MY_OFFER";

export type MockNotification = {
  id: string;
  type: MockNotificationType;
  senderName: string;
  createdAt: string;
  isRead: boolean;
  href?: string;
  offerText?: string;
};
