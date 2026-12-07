from django.urls import path
from .views import ArtistListView, ArtworkListView

urlpatterns = [
    path('artists/', ArtistListView.as_view(), name='artist-list'),
    path('artworks/', ArtworkListView.as_view(), name='artwork-list'),
]