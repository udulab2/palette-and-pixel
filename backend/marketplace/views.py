from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from rest_framework import generics, status
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from .models import Artist, Artwork, UserProfile
from .serializers import ArtistSerializer, ArtworkSerializer


# --- Marketplace API Views ---

class ArtworkListView(generics.ListAPIView):
    queryset = Artwork.objects.all()
    serializer_class = ArtworkSerializer
    permission_classes = [AllowAny]


class ArtistListView(generics.ListAPIView):
    queryset = Artist.objects.all()
    serializer_class = ArtistSerializer
    permission_classes = [AllowAny]


# --- Authentication & Profile API Views ---

def serialize_user_response(user, token_key):
    profile, _ = UserProfile.objects.get_or_create(user=user)
    return {
        'token': token_key,
        'user': {
            'id': user.id,
            'name': user.first_name or user.username,
            'email': user.email,
            'role': profile.role,
            'bio': profile.bio,
            'avatar': profile.avatar,
        },
    }


@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    name = request.data.get('name', '').strip()
    email = request.data.get('email', '').strip().lower()
    password = request.data.get('password', '')
    role = request.data.get('role', 'buyer')

    if not email or not password:
        return Response(
            {'error': 'Email and password are required.'},
            status=status.HTTP_400_BAD_REQUEST,
        )

    if User.objects.filter(username=email).exists():
        return Response(
            {'error': 'An account with this email already exists.'},
            status=status.HTTP_400_BAD_REQUEST,
        )

    user = User.objects.create_user(
        username=email,
        email=email,
        password=password,
        first_name=name,
    )
    default_bio = (
        'Independent artist sharing original works on Palette & Pixel.'
        if role == 'artist'
        else 'Art enthusiast & collector.'
    )
    UserProfile.objects.create(user=user, role=role, bio=default_bio)
    token, _ = Token.objects.get_or_create(user=user)

    return Response(
        serialize_user_response(user, token.key),
        status=status.HTTP_201_CREATED,
    )


@api_view(['POST'])
@permission_classes([AllowAny])
def login_user(request):
    email = request.data.get('email', '').strip().lower()
    password = request.data.get('password', '')

    user = authenticate(username=email, password=password)
    if user is None:
        return Response(
            {'error': 'Invalid email or password.'},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    token, _ = Token.objects.get_or_create(user=user)
    return Response(serialize_user_response(user, token.key))


@api_view(['GET', 'PATCH'])
@permission_classes([IsAuthenticated])
def user_profile(request):
    user = request.user
    profile, _ = UserProfile.objects.get_or_create(user=user)

    if request.method == 'PATCH':
        if 'name' in request.data:
            user.first_name = request.data['name'].strip()
            user.save()
        if 'bio' in request.data:
            profile.bio = request.data['bio']
        if 'avatar' in request.data:
            profile.avatar = request.data['avatar']
        profile.save()

    token, _ = Token.objects.get_or_create(user=user)
    return Response(serialize_user_response(user, token.key))
