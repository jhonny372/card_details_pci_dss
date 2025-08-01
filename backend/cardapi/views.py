from rest_framework import viewsets, status
from rest_framework.response import Response
from django.http import FileResponse
from .models import Card
from .serializers import CardSerializer
import os

class CardViewSet(viewsets.ViewSet):
    def list(self, request):
        queryset = Card.objects.all()
        serializer = CardSerializer(queryset, many=True)
        return Response(serializer.data)

    def create(self, request):
        data = request.data
        cardholderName = data.get('cardholderName')
        pan = data.get('pan')
        expiry = data.get('expiry')
        cvv = data.get('cvv')
        if not all([cardholderName, pan, expiry, cvv]):
            return Response({'message': 'Missing required fields'}, status=status.HTTP_400_BAD_REQUEST)
        maskedPan = f"**** **** **** {pan[-4:]}"
        card = Card(cardholderName=cardholderName, maskedPan=maskedPan, expiry=expiry)
        card.save()
        print("Received card:", {"cardholderName": cardholderName, "maskedPan": maskedPan, "expiry": expiry})
        return Response({'message': 'Card saved successfully'}, status=status.HTTP_200_OK)

    def cardlib(self, request):
        js_path = os.path.join(os.path.dirname(__file__), 'static/cardapi/cardlib.js')
        return FileResponse(open(js_path, 'rb'), content_type='application/javascript')
