from django.urls import path
from . import views

urlpatterns = [
    path('predict/', views.predict_disease, name='predict_disease'),
    path('health/', views.health_check, name='health_check'),
    path('crops/', views.get_supported_crops, name='get_crops'),
]
