# selfmarket_backend/product_assistant/urls.py

from django.urls import path
from . import views

urlpatterns = [
    # Esta rota completa a URL: /api/product/describe/
    path('describe/', views.ProductAssistantView.as_view(), name='describe_product'),
]