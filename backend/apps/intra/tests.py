from django.test import TestCase

from .serializers import serialize_user


class SerializerTests(TestCase):
    def test_serialize_user_returns_expected_keys(self):
        payload = {
            "id": 1,
            "login": "demo",
            "displayname": "Demo User",
            "wallet": 42,
            "correction_point": 5,
            "cursus_users": [],
            "projects_users": [],
        }

        serialized = serialize_user(payload)

        self.assertEqual(serialized["login"], "demo")
        self.assertEqual(serialized["wallet"], 42)

    def test_serialize_user_prefers_active_cursus_even_without_skills(self):
        payload = {
            "id": 1,
            "login": "demo",
            "displayname": "Demo User",
            "cursus_users": [
                {
                    "end_at": "2024-01-01T00:00:00Z",
                    "level": 7.42,
                    "skills": [{"name": "C", "level": 7.42}],
                    "cursus": {"name": "Piscine"},
                },
                {
                    "end_at": None,
                    "level": 10.21,
                    "skills": [],
                    "cursus": {"name": "42"},
                },
            ],
            "projects_users": [],
        }

        serialized = serialize_user(payload)

        self.assertEqual(serialized["cursus"], "42")
        self.assertEqual(serialized["level"], 10.21)

    def test_serialize_user_keeps_only_completed_projects(self):
        payload = {
            "id": 1,
            "login": "demo",
            "displayname": "Demo User",
            "cursus_users": [],
            "projects_users": [
                {
                    "project": {"name": "Libft"},
                    "status": "finished",
                    "final_mark": 100,
                    "validated?": True,
                },
                {
                    "project": {"name": "Swifty Companion"},
                    "status": "in_progress",
                    "final_mark": None,
                    "validated?": None,
                },
            ],
        }

        serialized = serialize_user(payload)

        self.assertEqual(len(serialized["projects"]), 1)
        self.assertEqual(serialized["projects"][0]["name"], "Libft")
