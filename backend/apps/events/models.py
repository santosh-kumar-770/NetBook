from django.db import models


class Event(models.Model):
    EVENT_TYPES = [
        ("hackathon", "Hackathon"),
        ("expo", "Expo"),
        ("meetup", "Meetup"),
        ("conference", "Conference"),
        ("workshop", "Workshop"),
        ("college", "College Event"),
        ("other", "Other"),
    ]

    title = models.CharField(max_length=200)

    event_type = models.CharField(
        max_length=20,
        choices=EVENT_TYPES,
    )

    city = models.CharField(
        max_length=100,
        blank=True,
    )

    description = models.TextField(
        blank=True,
    )

    event_date = models.DateField(
        null=True,
        blank=True,
    )

    event_time = models.TimeField(
        null=True,
        blank=True,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        auto_now=True,
    )

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title