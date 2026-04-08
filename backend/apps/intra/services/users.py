import json
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen

from apps.intra.exceptions import ExternalAPIError, LoginNotFoundError

from .oauth import DEFAULT_HEADERS, get_access_token


def fetch_user_by_login(login: str) -> dict:
    token = get_access_token()
    request = Request(
        f"https://api.intra.42.fr/v2/users/{quote(login)}",
        headers={
            **DEFAULT_HEADERS,
            "Authorization": f"Bearer {token}",
        },
        method="GET",
    )

    try:
        with urlopen(request, timeout=15) as response:
            return json.loads(response.read().decode("utf-8"))
    except HTTPError as exc:
        if exc.code == 404:
            raise LoginNotFoundError(login) from exc

        raise ExternalAPIError(f"42 API user request failed with status {exc.code}.") from exc
    except URLError as exc:
        raise ExternalAPIError("Unable to reach the 42 API.") from exc
