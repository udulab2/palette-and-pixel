from django.contrib import admin
from .models import Artist, Artwork

@admin.register(Artist)
class ArtistAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'specialty')
    search_fields = ('name', 'specialty')

@admin.register(Artwork)
class ArtworkAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'artist', 'category', 'price', 'is_featured')
    list_filter = ('category', 'is_featured')
    search_fields = ('title', 'artist__name')
