from django.urls import path
from . import views

urlpatterns = [
    # Marketplace Endpoints
    path('artworks/', views.ArtworkListView.as_view(), name='artwork-list'),
    path('artists/', views.ArtistListView.as_view(), name='artist-list'),

    # Authentication & User Profile Endpoints
    path('auth/register/', views.register_user, name='register-user'),
    path('auth/login/', views.login_user, name='login-user'),
    path('auth/profile/', views.user_profile, name='user-profile'),
    
    path('orders/', views.orders_view, name='orders'),
    
    path('artworks/upload/', views.upload_artwork, name='upload-artwork'),

]
