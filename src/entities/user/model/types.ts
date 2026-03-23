export interface Skill {
  id: string;
  name: string;
  categoryId: string;
  subCategoryId: string;
  description?: string;
  gallery?: string[];
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  avatar: string;
  city: string;
  age: number;
  likes: number;
  learningSkills: Array<{
    categoryId: string;
    subCategoryId: string;
    name: string;
  }>;
  offeringSkills: Skill[];
}

export interface UserSchema {
  isLoading: boolean;
  error?: string;
  usersList: User[];

  authData?: User;
  isAuthChecked: boolean;
  // Пагинация и фильтры
  page: number;
  limit: number;
  hasMore: boolean; // Есть ли еще данные на сервере?
  search: string; // Текущий поисковый запрос
  _inited: boolean;
}
