import json
import time
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from django.conf import settings

from apps.intra.exceptions import ExternalAPIError


_cached_token: str | None = None
_token_expires_at: float = 0
DEFAULT_HEADERS = {
    "Accept": "application/json",
    "User-Agent": "SwiftyCompanion/1.0",
}
TOKEN_HEADERS = {
    **DEFAULT_HEADERS,
    "Content-Type": "application/x-www-form-urlencoded",
}


def get_access_token() -> str:
    global _cached_token, _token_expires_at

    if _cached_token and time.time() < _token_expires_at - 60:
        return _cached_token

    if not settings.FORTY_TWO_CLIENT_ID or not settings.FORTY_TWO_CLIENT_SECRET:
        raise ExternalAPIError("42 API credentials are missing on the backend.")

    payload = urlencode(
        {
            "grant_type": "client_credentials",
            "client_id": settings.FORTY_TWO_CLIENT_ID,
            "client_secret": settings.FORTY_TWO_CLIENT_SECRET,
        }
    ).encode("utf-8")

    request = Request(
        "https://api.intra.42.fr/oauth/token",
        data=payload,
        method="POST",
        headers=TOKEN_HEADERS,
    )

    try:
        with urlopen(request, timeout=15) as response:
            response_data = json.loads(response.read().decode("utf-8"))
    except HTTPError as exc:
        raise ExternalAPIError(f"42 API token request failed with status {exc.code}.") from exc
    except URLError as exc:
        raise ExternalAPIError("Unable to reach the 42 API.") from exc

    _cached_token = response_data["access_token"]
    _token_expires_at = time.time() + int(response_data.get("expires_in", 0))
    return _cached_token
