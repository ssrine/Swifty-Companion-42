export type UserSkill = {
  name: string;
  level: number;
  percentage: number;
};

export type UserProject = {
  name: string;
  status: string;
  finalMark: number | null;
  validated: boolean | null;
};

export type UserProfile = {
  id: number;
  login: string;
  displayName: string;
  email: string | null;
  phone: string | null;
  imageUrl: string | null;
  level: number;
  levelProgress: number;
  location: string | null;
  wallet: number;
  evaluationPoints: number;
  cursus: string | null;
  skills: UserSkill[];
  projects: UserProject[];
};
