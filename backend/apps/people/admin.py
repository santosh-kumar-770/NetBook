from django.contrib import admin

from .models import Person


@admin.register(Person)
class PersonAdmin(admin.ModelAdmin):

    list_display = (
        "name",
        "company",
        "role",
        "category",
        "event",
        "rating",
    )

    list_filter = (
        "category",
        "event",
    )

    search_fields = (
        "name",
        "company",
    )