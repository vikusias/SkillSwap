export interface User {
  id: number | string;
  name: string;
  city?: string;
  age?: number | null;
  avatarSrc?: string | null;
  bio?: string;
  teachSkill?: {
    id: number | string;
    label: string;
    color?: string;
  } | null;
  learningSkills?: Array<{
    id: number | string;
    label: string;
    color?: string;
  }>;
  images?: Array<string | { src: string; alt?: string; id?: number | string }>;
  likesCount?: number;
}
