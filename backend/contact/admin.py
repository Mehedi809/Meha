from django.contrib import admin
from .models import ContactMessage


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'company', 'service', 'created_at', 'is_read')
    list_filter = ('is_read', 'service')
    search_fields = ('name', 'email', 'company', 'message')
