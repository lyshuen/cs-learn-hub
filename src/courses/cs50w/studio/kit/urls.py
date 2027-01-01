from django.urls import path
from django.contrib.auth.views import LoginView
from harbour import views

urlpatterns = [
    path("", views.home, name="home"),
    path("sign-in/", LoginView.as_view(template_name="login.html", next_page="/")),
    path("close/<int:pk>/", views.close, name="close"),
    path("stock/", views.stock),
]
