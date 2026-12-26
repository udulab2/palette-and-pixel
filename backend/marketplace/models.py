from django.db import models
from django.contrib.auth.models import User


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
    image_file = models.ImageField(upload_to='artworks/', blank=True, null=True)

    def __str__(self):
        return f"{self.title} by {self.artist.name}"
    
    from django.contrib.auth.models import User

class UserProfile(models.Model):
    ROLE_CHOICES = [
        ('buyer', 'Collector / Buyer'),
        ('artist', 'Independent Artist'),
    ]
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='buyer')
    bio = models.TextField(blank=True, default='')
    avatar = models.URLField(blank=True, default='')
    avatar_file = models.ImageField(upload_to='avatars/', blank=True, null=True)  # <-- Menna methana

    def __str__(self):
        return f"{self.user.username} ({self.role})"
    
class Order(models.Model):
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Processing', 'Processing'),
        ('Shipped', 'Shipped'),
        ('Delivered', 'Delivered'),
    ]
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='orders')
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order #{self.id} - {self.user.username} (${self.total_amount})"


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    artwork_title = models.CharField(max_length=200)
    artwork_image = models.URLField(blank=True, default='')
    frame = models.CharField(max_length=50, default='unframed')
    price = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.artwork_title} ({self.frame})"


