from django.conf import settings
from django.db import models


class Loan(models.Model):
    owner = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    code = models.CharField(max_length=40, unique=True)
    returned = models.BooleanField(default=False)
    desk = models.CharField(max_length=20, default="Bay")
