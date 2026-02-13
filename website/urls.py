from django.urls import path
from . import views
from django.contrib.auth import views as auth_views

urlpatterns = [
    path('', views.index, name='index'),
    path('crearCuenta/', views.crearCuenta, name='crearCuenta'),
    path('login/', views.login_view, name='login'),
    path('logout/', auth_views.LogoutView.as_view(), name='logout'),
    path('resetPassword/', views.resetPassword, name='resetPassword'),
    path('soporte/', views.soporte, name='soporte'),
    path('arrienda/', views.arrienda, name='arrienda'),
]