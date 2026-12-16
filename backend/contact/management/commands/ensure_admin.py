import os

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = 'Create an admin user from DJANGO_SUPERUSER_* env vars if it does not exist.'

    def handle(self, *args, **options):
        username = os.environ.get('DJANGO_SUPERUSER_USERNAME')
        password = os.environ.get('DJANGO_SUPERUSER_PASSWORD')
        email = os.environ.get('DJANGO_SUPERUSER_EMAIL', '')
        if not username or not password:
            self.stdout.write('ensure_admin: env vars not set, skipping.')
            return
        User = get_user_model()
        if User.objects.filter(username=username).exists():
            self.stdout.write(f'ensure_admin: user "{username}" already exists.')
            return
        User.objects.create_superuser(username=username, email=email, password=password)
        self.stdout.write(f'ensure_admin: created superuser "{username}".')
