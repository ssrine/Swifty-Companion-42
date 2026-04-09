/**
 * Fetches and serializes a 42 user profile directly from the 42 API.
 * Replicates the serialization logic that was previously in the Django backend.
 */

import { intraGet } from "./apiClient";
import type { UserProfile, UserSkill, UserProject } from "../types/user";

// ── helpers ──────────────────────────────────────────────────────────────────

function progressFromLevel(level: number): number {
  return Math.round((level % 1) * 100 * 100) / 100;
}

function pickPrimaryCursus(cursusUsers: any[]): any {
  if (!cursusUsers?.length) return {};
  return cursusUsers.find((c) => c.end_at === null) ?? cursusUsers[0];
}

function isCompleted(projectUser: any): boolean {
  return (
    projectUser.status === "finished" ||
    projectUser.final_mark !== null ||
    projectUser["validated?"] !== null
  );
}

// ── serializer ───────────────────────────────────────────────────────────────

function serializeUser(raw: any): UserProfile {
  const cursusUsers = raw.cursus_users ?? [];
  const primary     = pickPrimaryCursus(cursusUsers);

  const image    = raw.image ?? {};
  const imageUrl: string | null =
    image.versions?.medium ?? image.link ?? null;

  const level = parseFloat(primary.level ?? 0);

  const skills: UserSkill[] = (primary.skills ?? []).map((s: any) => ({
    name:       s.name ?? "Unknown",
    level:      parseFloat(s.level ?? 0),
    percentage: progressFromLevel(parseFloat(s.level ?? 0)),
  }));

  const projects: UserProject[] = (raw.projects_users ?? [])
    .filter((pu: any) => pu.project && isCompleted(pu))
    .map((pu: any) => ({
      name:       pu.project?.name ?? "Unknown",
      status:     pu.status        ?? "unknown",
      finalMark:  pu.final_mark    ?? null,
      validated:  pu["validated?"] ?? null,
    }));

  const cursus = primary.cursus ?? {};

  return {
    id:               raw.id,
    login:            raw.login               ?? "",
    displayName:      raw.usual_full_name ?? raw.displayname ?? "",
    email:            raw.email               ?? null,
    phone:            raw.phone               ?? null,
    imageUrl,
    level:            Math.round(level * 100) / 100,
    levelProgress:    progressFromLevel(level),
    location:         raw.location            ?? null,
    wallet:           raw.wallet              ?? 0,
    evaluationPoints: raw.correction_point    ?? 0,
    cursus:           cursus.name             ?? null,
    skills,
    projects,
  };
}

// ── public API ────────────────────────────────────────────────────────────────

export async function fetchUserByLogin(login: string): Promise<UserProfile> {
  const raw = await intraGet<any>(`/users/${encodeURIComponent(login)}`);
  return serializeUser(raw);
}
