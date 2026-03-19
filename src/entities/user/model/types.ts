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
  cityId: string;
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
  authData?: User;
  isLoading: boolean;
  error?: string;
  _inited: boolean;
  usersList?: User[];
}
