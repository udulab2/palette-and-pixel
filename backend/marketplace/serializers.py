from rest_framework import serializers
from .models import Artist, Artwork

class ArtworkSerializer(serializers.ModelSerializer):
    artist_name = serializers.ReadOnlyField(source='artist.name')

    class Meta:
        model = Artwork
        fields = [
            'id',
            'title',
            'artist',
            'artist_name',
            'category',
            'price',
            'image_url',
            'is_featured',
        ]


class ArtistSerializer(serializers.ModelSerializer):
    artworks = ArtworkSerializer(many=True, read_only=True)

    class Meta:
        model = Artist
        fields = ['id', 'name', 'specialty', 'avatar_url', 'bio', 'artworks']