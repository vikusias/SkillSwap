import { userActions, type User } from "@entities";
import {
  clearSessionAuthUser,
  readSessionAuthUser,
  writeSessionAuthUser,
} from "@shared/lib/session/authSession";
import { clearExchangeRequestedOfferIds } from "@shared/lib/session/exchangeRequests";
import { clearFavoriteOfferIds } from "@shared/lib/session/favorites";
import {
  getDefaultPassword,
  readSessionPasswordByUserId,
} from "@shared/lib/session/passwordSession";
import { readSessionUserIdByEmail } from "@shared/lib/session/registeredAccounts";
import {
  getAllOffers,
  getCityById,
  getSkillSubcategoryById,
  getUserById,
  users,
} from "@shared/mocks";
import { useAppDispatch } from "@shared/model";
import { Button } from "@shared/ui/Button/Button";
import { Icon } from "@shared/ui/icon/Icon";
import { Input } from "@shared/ui/Input/Input";
import { Typography } from "@shared/ui/Typography/Typography";
import { useState, FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import styles from "./LoginForm.module.css";

const buildMockEmail = (userId: string): string => `${userId}@skillswap.local`;
const MOCK_PASSWORD_HINT = getDefaultPassword();
const MOCK_EMAIL_EXAMPLE = buildMockEmail(users[0]?.id ?? "ivan");

const buildAuthUserById = (
  userId: string,
  email: string,
): User | undefined => {
  const user = getUserById(userId);

  if (!user) {
    return undefined;
  }

  const city = getCityById(user.cityId)?.title ?? "Не указан";
  const userOffers = getAllOffers().filter((offer) => offer.authorId === userId);

  return {
    id: user.id,
    email,
    firstName: user.name,
    avatar: user.avatarSrc,
    city,
    age: user.age,
    likes: userOffers.reduce((sum, offer) => sum + offer.likesCount, 0),
    learningSkills: user.learningSkillIds
      .map((skillId) => {
        const skill = getSkillSubcategoryById(skillId);

        if (!skill) {
          return null;
        }

        return {
          categoryId: skill.categoryId,
          subCategoryId: skill.id,
          name: skill.title,
        };
      })
      .filter(
        (learningSkill): learningSkill is User["learningSkills"][number] =>
          Boolean(learningSkill),
      ),
    offeringSkills: userOffers.map((offer) => ({
      id: offer.id,
      name: offer.title,
      categoryId: offer.categoryId,
      subCategoryId: offer.subcategoryId,
      description: offer.description,
      gallery: offer.gallery,
    })),
  };
};

const getRedirectPath = (state: unknown): string => {
  const redirectState = state as
    | {
        from?: {
          pathname?: string;
          search?: string;
          hash?: string;
        };
      }
    | undefined;
  const from = redirectState?.from;

  return from?.pathname
    ? `${from.pathname}${from.search ?? ""}${from.hash ?? ""}`
    : "/";
};

export const LoginForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);

      const normalizedEmail = email.trim().toLowerCase();
      const sessionAuthUser = readSessionAuthUser();
      const mockUser = users.find(
        (candidate) => buildMockEmail(candidate.id) === normalizedEmail,
      );
      const sessionRegisteredUserId = readSessionUserIdByEmail(normalizedEmail);
      const isSessionUser = sessionAuthUser?.email.toLowerCase() === normalizedEmail;
      const resolvedUserId =
        sessionRegisteredUserId ??
        (isSessionUser ? sessionAuthUser?.id : mockUser?.id);

      if (!resolvedUserId) {
        setError(
          "Пользователь не найден. Для моков используйте email вида id@skillswap.local",
        );
        return;
      }

      const expectedPassword =
        readSessionPasswordByUserId(resolvedUserId) ?? getDefaultPassword();

      if (password !== expectedPassword) {
        setError(
          "Email или пароль введён неверно. Пожалуйста проверьте правильность введённых данных",
        );
        return;
      }

      const authUser = isSessionUser
        ? sessionAuthUser
        : buildAuthUserById(resolvedUserId, normalizedEmail);

      if (!authUser) {
        setError("Не удалось подготовить данные пользователя для входа");
        return;
      }

      try {
        window.localStorage.setItem("token", "skillswap-demo-token");
      } catch {
        // Ignore storage issues and still allow login flow.
      }

      const shouldResetSessionState =
        !sessionAuthUser || sessionAuthUser.id !== authUser.id;

      if (shouldResetSessionState) {
        clearSessionAuthUser();
        clearFavoriteOfferIds();
        clearExchangeRequestedOfferIds();
      }

      writeSessionAuthUser(authUser);
      dispatch(userActions.setAuthData(authUser));

      navigate(getRedirectPath(location.state), { replace: true });
    }, 1000);
  };

  return (
    <div className={styles.page}>
      {/* Соц.сетит */}
      <div className={styles.socials}>
        <Button
          type="button"
          variant="tertiary"
          size="full"
          className={styles.socialButton}
          leftIcon={<Icon name="Google" size="m" />}
        >
          Продолжить с Google
        </Button>

        <Button
          type="button"
          variant="tertiary"
          size="full"
          className={styles.socialButton}
          leftIcon={<Icon name="Apple" size="m" />}
        >
          Продолжить с Apple
        </Button>
      </div>

      <div className={styles.divider}>
        <span className={styles.dividerLine} />
        <Typography variant="body1" color="primary">
          или
        </Typography>
        <span className={styles.dividerLine} />
      </div>

      {/* Форма */}
      <form onSubmit={handleSubmit}>
        <div className={styles.fields}>
          <Input
            label="Email"
            placeholder="Введите email"
            type="email"
            value={email}
            onValueChange={(val) => {
              setEmail(val);
              if (error) setError(null);
            }}
            error={Boolean(error)}
            required
            clearable
          />

          <Input
            label="Пароль"
            placeholder="Введите ваш пароль"
            type="password"
            value={password}
            onValueChange={(val) => {
              setPassword(val);
              if (error) setError(null);
            }}
            error={Boolean(error)}
            required
          />
        </div>

        {/* Ошибка */}
        {error && (
          <div className={styles.errorContainer}>
            <Typography variant="caption" color="error">
              {error}
            </Typography>
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="full"
          isLoading={isLoading}
          className={styles.submitBtn}
        >
          Войти
        </Button>

        <div className={styles.registerBtn}>
          <Typography variant="body1" color="success">
            <Link to="/register" className={styles.link}>
              Зарегистрироваться
            </Link>
          </Typography>
        </div>

        <Typography variant="caption" color="secondary" className={styles.hint}>
          Для моковых пользователей: email вида <code>{`id@skillswap.local`}</code>{" "}
          (например, <code>{MOCK_EMAIL_EXAMPLE}</code>) и пароль{" "}
          <code>{MOCK_PASSWORD_HINT}</code>.
        </Typography>
      </form>
    </div>
  );
};
