from django.urls import re_path
from . import consumers

websocket_urlpatterns = [
    re_path(r'ws/sign/', consumers.SignConsumer.as_asgi()),
]