from django.contrib import admin
from .models import Patient


@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):
    list_display = ('user', 'blood_type', 'emergency_contact_name', 'created_at')
    search_fields = ('user__first_name', 'user__last_name', 'user__email', 'blood_type')
    list_filter = ('blood_type', 'created_at')
    readonly_fields = ('created_at', 'updated_at')
