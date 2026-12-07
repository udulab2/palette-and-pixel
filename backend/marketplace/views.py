from rest_framework import generics
from .models import Artist, Artwork
from .serializers import ArtistSerializer, ArtworkSerializer

class ArtistListView(generics.ListCreateAPIView):
    queryset = Artist.objects.all()
    serializer_class = ArtistSerializer


class ArtworkListView(generics.ListCreateAPIView):
    queryset = Artwork.objects.all().order_by('-created_at')
    serializer_class = ArtworkSerializer
