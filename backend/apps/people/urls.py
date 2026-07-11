from django.urls import path

from .views import (
    PersonListCreateView,
    PersonDetailView,
)

urlpatterns = [

    path(
        "",
        PersonListCreateView.as_view(),
    ),

    path(
        "<int:pk>/",
        PersonDetailView.as_view(),
    ),

]