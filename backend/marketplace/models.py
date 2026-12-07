from django.db import models

class Artist(models.Model):
    name = models.CharField(max_length=120)
    specialty = models.CharField(max_length=150)
    avatar_url = models.URLField(max_length=500)
    bio = models.TextField(blank=True)

    def __str__(self):
        return self.name


class Artwork(models.Model):
    CATEGORY_CHOICES = [
        ('Landscapes', 'Landscapes'),
        ('Abstract', 'Abstract'),
        ('Portraits', 'Portraits'),
        ('Traditional', 'Traditional'),
        ('Digital', 'Digital'),
    ]

    title = models.CharField(max_length=200)
    artist = models.ForeignKey(Artist, on_delete=models.CASCADE, related_name='artworks')
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='Landscapes')
    price = models.DecimalField(max_digits=8, decimal_places=2)
    image_url = models.URLField(max_length=500)
    is_featured = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} by {self.artist.name}"
