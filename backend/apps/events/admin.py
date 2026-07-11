from django.contrib import admin

from .models import Event


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):

    list_display = (
        "title",
        "event_type",
        "city",
        "event_date",
        "created_at",
    )

    search_fields = (
        "title",
        "city",
    )

    list_filter = (
        "event_type",
        "city",
    )