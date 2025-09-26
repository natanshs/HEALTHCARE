from django.contrib import admin
from .models import Doctor


@admin.register(Doctor)
class DoctorAdmin(admin.ModelAdmin):
    list_display = ('user', 'specialization', 'license_number', 'experience_years', 'consultation_fee', 'created_at')
    search_fields = ('user__first_name', 'user__last_name', 'user__email', 'specialization', 'license_number')
    list_filter = ('specialization', 'experience_years', 'created_at')
    readonly_fields = ('created_at', 'updated_at')
