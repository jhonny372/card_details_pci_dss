from django.db import models

class Card(models.Model):
    cardholderName = models.CharField(max_length=100)
    maskedPan = models.CharField(max_length=19)
    expiry = models.CharField(max_length=5)

    def __str__(self):
        return f"{self.cardholderName} ({self.maskedPan})"
