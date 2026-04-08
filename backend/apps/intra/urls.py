from django.urls import path

from .views import health_view, user_detail_view


urlpatterns = [
    path("health/", health_view, name="health"),
    path("users/<str:login>/", user_detail_view, name="user-detail"),
]
