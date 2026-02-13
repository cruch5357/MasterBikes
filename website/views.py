# views.py
from django.shortcuts import render, redirect
from django.contrib.auth.forms import UserCreationForm
from django.contrib import messages
from django.contrib.auth import authenticate, login
from .forms import CustomUserCreationForm

def index(request):
    return render(request, 'website/index.html')

def crearCuenta(request):
    if request.method == 'POST':
        form = CustomUserCreationForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, 'Tu cuenta ha sido creada exitosamente!')
            return redirect('login')  # Redirige a la vista de login después de crear la cuenta
    else:
        form = CustomUserCreationForm()
    return render(request, 'website/crearCuenta.html', {'form': form})

def login_view(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            return redirect('index')  # Redirige a la página de inicio después de iniciar sesión
        else:
            messages.error(request, 'Nombre de usuario o contraseña incorrectos')
    return render(request, 'website/login.html')

def resetPassword(request):
    # Implementar la lógica de resetPassword
    return render(request, 'website/resetPassword.html')

def soporte(request):
    # Implementar la lógica de soporte
    return render(request, 'website/soporte.html')

def arrienda(request):
    # Implementar la lógica de arrienda
    return render(request, 'website/arrienda.html')
