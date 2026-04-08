from typing import Any


def _progress_from_level(level: float) -> float:
    return round((level % 1) * 100, 2)


def _is_completed_project(project_user: dict[str, Any]) -> bool:
    status = project_user.get("status")
    final_mark = project_user.get("final_mark")
    validated = project_user.get("validated?")

    return status == "finished" or final_mark is not None or validated is not None


def _pick_primary_cursus(cursus_users: list[dict[str, Any]]) -> dict[str, Any]:
    if not cursus_users:
        return {}

    active_cursus = next(
        (
            cursus
            for cursus in cursus_users
            if cursus.get("end_at") is None
        ),
        None,
    )

    if active_cursus:
        return active_cursus

    return cursus_users[0]


def serialize_user(user: dict[str, Any]) -> dict[str, Any]:
    cursus_users = user.get("cursus_users") or []
    primary_cursus = _pick_primary_cursus(cursus_users)

    image = user.get("image") or {}
    image_versions = image.get("versions") or {}
    image_url = image_versions.get("medium") or image.get("link")

    level = float(primary_cursus.get("level") or 0)
    skills = [
        {
            "name": skill.get("name", "Unknown skill"),
            "level": float(skill.get("level") or 0),
            "percentage": _progress_from_level(float(skill.get("level") or 0)),
        }
        for skill in primary_cursus.get("skills") or []
    ]

    projects = [
        {
            "name": (project_user.get("project") or {}).get("name", "Unknown project"),
            "status": project_user.get("status") or "unknown",
            "finalMark": project_user.get("final_mark"),
            "validated": project_user.get("validated?"),
        }
        for project_user in user.get("projects_users") or []
        if project_user.get("project") and _is_completed_project(project_user)
    ]

    cursus = primary_cursus.get("cursus") or {}

    return {
        "id": user.get("id"),
        "login": user.get("login", ""),
        "displayName": user.get("usual_full_name") or user.get("displayname") or "",
        "email": user.get("email"),
        "phone": user.get("phone"),
        "imageUrl": image_url,
        "level": round(level, 2),
        "levelProgress": _progress_from_level(level),
        "location": user.get("location"),
        "wallet": user.get("wallet") or 0,
        "evaluationPoints": user.get("correction_point") or 0,
        "cursus": cursus.get("name"),
        "skills": skills,
        "projects": projects,
    }
