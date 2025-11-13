# selfmarket_backend/config/urls.py

from django.contrib import admin
from django.urls import path, include 

# ESTA VARIÁVEL PRECISA EXISTIR E CONTER AS ROTAS
urlpatterns = [
    path('admin/', admin.site.urls),
    # CORRIGIDO para 'produto'
    path('api/produto/', include('product_assistant.urls')), 
]