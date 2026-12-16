from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .serializers import ContactMessageSerializer


@api_view(['POST'])
def contact(request):
    serializer = ContactMessageSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response({'ok': True}, status=status.HTTP_201_CREATED)


@api_view(['GET'])
def health(request):
    return Response({'status': 'ok'})
