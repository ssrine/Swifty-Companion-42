from django.http import JsonResponse
from django.views.decorators.http import require_GET

from .exceptions import ExternalAPIError, LoginNotFoundError
from .serializers import serialize_user
from .services.users import fetch_user_by_login


@require_GET
def health_view(request):
    return JsonResponse({"status": "ok"})


@require_GET
def user_detail_view(request, login: str):
    cleaned_login = login.strip()

    if not cleaned_login:
        return JsonResponse({"message": "Login is required."}, status=400)

    try:
        raw_user = fetch_user_by_login(cleaned_login)
    except LoginNotFoundError:
        return JsonResponse({"message": "Login not found."}, status=404)
    except ExternalAPIError as exc:
        return JsonResponse({"message": str(exc)}, status=502)

    return JsonResponse(serialize_user(raw_user))
