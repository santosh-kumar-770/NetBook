from django.db import models
from apps.events.models import Event


class Person(models.Model):

    CATEGORY_CHOICES = [
        ("founder", "Founder"),
        ("creator", "Creator"),
        ("student", "Student"),
        ("recruiter", "Recruiter"),
        ("builder", "Builder"),
        ("other", "Other"),
    ]

    event = models.ForeignKey(
        Event,
        on_delete=models.CASCADE,
        related_name="people",
    )

    name = models.CharField(max_length=150)

    company = models.CharField(
        max_length=150,
        blank=True,
    )

    role = models.CharField(
        max_length=150,
        blank=True,
    )

    category = models.CharField(
        max_length=20,
        choices=CATEGORY_CHOICES,
        default="other",
    )

    topics_discussed = models.TextField(
        blank=True,
    )

    projects = models.TextField(
        blank=True,
    )

    how_they_help_me = models.TextField(
        blank=True,
    )

    how_i_can_help = models.TextField(
        blank=True,
    )

    rating = models.PositiveSmallIntegerField(
        default=3,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.name