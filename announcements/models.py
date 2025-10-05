from django.db import models

class Announcement(models.Model):
    title = models.CharField(max_length=200)
    short_description = models.TextField()
    full_description = models.TextField()

    def __str__(self):
        return self.title