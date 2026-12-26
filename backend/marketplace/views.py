from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from rest_framework import generics, status
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from .models import Artist, Artwork, Order, OrderItem, UserProfile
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

def serialize_user_response(user, token_key, request=None):
    profile, _ = UserProfile.objects.get_or_create(user=user)
    avatar_url = profile.avatar
    if profile.avatar_file:
        avatar_url = (
            request.build_absolute_uri(profile.avatar_file.url)
            if request
            else profile.avatar_file.url
        )
    return {
        'token': token_key,
        'user': {
            'id': user.id,
            'name': user.first_name or user.username,
            'email': user.email,
            'role': profile.role,
            'bio': profile.bio,
            'avatar': avatar_url,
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
        if 'avatar_file' in request.FILES:
            profile.avatar_file = request.FILES['avatar_file']
        profile.save()

    token, _ = Token.objects.get_or_create(user=user)
    return Response(serialize_user_response(user, token.key, request))


# --- Orders & Checkout API View ---

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def orders_view(request):
    if request.method == 'GET':
        orders = Order.objects.filter(user=request.user).order_by('-created_at')
        data = [
            {
                'id': order.id,
                'total_amount': float(order.total_amount),
                'status': order.status,
                'created_at': order.created_at.strftime('%Y-%m-%d %H:%M'),
                'items': [
                    {
                        'id': item.id,
                        'artwork_title': item.artwork_title,
                        'artwork_image': item.artwork_image,
                        'frame': item.frame,
                        'price': float(item.price),
                    }
                    for item in order.items.all()
                ],
            }
            for order in orders
        ]
        return Response(data)

    if request.method == 'POST':
        items = request.data.get('items', [])
        total_amount = request.data.get('total_amount', 0)

        if not items:
            return Response(
                {'error': 'Cart is empty.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        order = Order.objects.create(
            user=request.user,
            total_amount=total_amount,
            status='Pending',
        )

        for item in items:
            OrderItem.objects.create(
                order=order,
                artwork_title=item.get('title', 'Untitled Artwork'),
                artwork_image=item.get('image', ''),
                frame=item.get('frame', 'unframed'),
                price=item.get('price', 0),
            )

        return Response(
            {
                'message': 'Order placed successfully!',
                'order_id': order.id,
            },
            status=status.HTTP_201_CREATED,
        )
        
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def upload_artwork(request):
    profile, _ = UserProfile.objects.get_or_create(user=request.user)
    if profile.role != 'artist':
        return Response(
            {'error': 'Only artists can upload artworks.'},
            status=status.HTTP_403_FORBIDDEN,
        )

    title = request.data.get('title', '').strip()
    price = request.data.get('price', 0)
    category = request.data.get('category', 'Digital')
    description = request.data.get('description', '')
    image_file = request.FILES.get('image_file')

    if not title or not image_file:
        return Response(
            {'error': 'Title and image file are required.'},
            status=status.HTTP_400_BAD_REQUEST,
        )

    artwork = Artwork.objects.create(
        title=title,
        price=price,
        category=category,
        description=description,
        image_file=image_file,
        # oyage Artwork model eke artist ForeignKey thiyenawa nam eka methana set karanna
    )

    image_url = request.build_absolute_uri(artwork.image_file.url)
    return Response(
        {
            'message': 'Artwork uploaded successfully!',
            'id': artwork.id,
            'title': artwork.title,
            'image': image_url,
        },
        status=status.HTTP_201_CREATED,
    )
