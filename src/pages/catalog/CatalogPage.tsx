import { useMemo, useState } from "react";
import Header from "@/widgets/header/Header";
import { Footer } from "@/widgets/footer/Footer";
import { FilterSidebar, Filters } from "@/widgets/filter-sidebar/FilterSidebar";
import { CardsSection, CardsSectionItem } from "@/widgets/cards-section/CardsSection";

import {
  homeSections,
  getOffersBySectionId,
  getUserById,
} from "@/shared/mocks/marketplace";

import { getCityById } from "@/shared/mocks/cities";
import { getSkillSubcategoryById } from "@/shared/mocks/skillCategories";
import { gendersById } from "@/shared/mocks/genders";

import styles from "./CatalogPage.module.css";
import { UserCardData } from "@entities";
import { useNavigate } from "react-router-dom";

const mapOfferToCard = (offer: any): UserCardData | null => {
  const user = getUserById(offer.authorId);
  if (!user) return null;

  const city = getCityById(user.cityId)?.title;
  const safeAge = typeof user.age === "number" ? user.age : 0;

  return {
    id: user.id,
    name: user.name,
    ...(city ? { city } : {}),
    age: safeAge,
    avatarSrc: user.avatarSrc,

    teachSkill: offer.skillId
      ? {
          id: String(offer.skillId),
          label: getSkillSubcategoryById(offer.skillId)?.title ?? "",
        }
      : null,

    learningSkills: user.learningSkillIds.map((id: string) => ({
      id,
      label: getSkillSubcategoryById(id)?.title ?? "",
    })),
  };
};

export const CatalogPage = () => {
  const [filters, setFilters] = useState<Filters>({
    mode: "all",
    gender: null,
    city: [],
    skillIds: [],
  });

  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const applyFilters = (user: any) => {
    if (filters.gender) {
      const gender = gendersById.get(user.genderId);

      if (!gender || gender.title !== filters.gender) {
        return false;
      }
    }

    if (filters.city.length) {
      const cityTitle = getCityById(user.cityId)?.title;

      if (!cityTitle || !filters.city.includes(cityTitle)) {
        return false;
      }
    }

    if (
      filters.skillIds.length &&
      !filters.skillIds.some((id) =>
        user.learningSkillIds.includes(id),
      )
    ) {
      return false;
    }

    return true;
  };

  const sections = useMemo(() => {
    return homeSections.map((section) => {
      const offers = getOffersBySectionId(section.id);

    const items: CardsSectionItem[] = offers
    .map((offer) => {
        const user = getUserById(offer.authorId);
        if (!user || !applyFilters(user)) return null;

        const card = mapOfferToCard(offer);
        if (!card) return null;

        return {
        user: card,
        isLiked: !!liked[card.id],
        };
    })
    .filter((item): item is CardsSectionItem => item !== null);

      return {
        title: section.title,
        items,
      };
    });
  }, [filters, liked]);

  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <Header
        onLoginClick={() => navigate("/login")}
        onRegisterClick={() => navigate("/register")}
      />

      <div className={styles.content}>
        <FilterSidebar
          filters={filters}
          onModeChange={(mode) =>
            setFilters((prev) => ({ ...prev, mode }))
          }
          onGenderChange={(gender) =>
            setFilters((prev) => ({ ...prev, gender }))
          }
          onCityChange={(city) =>
            setFilters((prev) => ({
              ...prev,
              city: prev.city.includes(city)
                ? prev.city.filter((c) => c !== city)
                : [...prev.city, city],
            }))
          }
          onSkillToggle={(skillId) =>
            setFilters((prev) => ({
              ...prev,
              skillIds: prev.skillIds.includes(skillId)
                ? prev.skillIds.filter((s) => s !== skillId)
                : [...prev.skillIds, skillId],
            }))
          }
          onReset={() =>
            setFilters({
              mode: "all",
              gender: null,
              city: [],
              skillIds: [],
            })
          }
        />

        <main className={styles.sections}>
          {sections.map((section, index) => {
            const isLast = index === sections.length - 1;

            return (
              <CardsSection
              key={section.title}
              title={section.title}
              items={section.items}
              onLikeToggle={(id, next) =>
                setLiked((prev) => ({ ...prev, [id]: next }))
              }
              showActionButton={!isLast}
              onDetailsClick={(id) =>
                console.log("open user", id)
              }
            />
            )
          })}
        </main>
      </div>
      <Footer className={styles.footer}/>
    </div>
  );
};