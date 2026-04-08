import type { UserProject } from "../types/user";

export function formatPercentage(value: number) {
  return `${value.toFixed(0)}%`;
}

export function formatProjectStatus(project: UserProject) {
  if (project.validated === true) {
    return "Validated";
  }

  if (project.validated === false) {
    return "Failed";
  }

  if (project.status === "finished") {
    return "Completed";
  }

  if (project.status === "in_progress") {
    return "In Progress";
  }

  return project.status || "Unknown";
}
