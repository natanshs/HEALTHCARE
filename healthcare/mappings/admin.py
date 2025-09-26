from django.contrib import admin
from .models import Mapping


@admin.register(Mapping)
class MappingAdmin(admin.ModelAdmin):
    list_display = ('patient', 'doctor', 'relationship_type', 'priority', 'is_active', 'created_at')
    search_fields = ('patient__user__first_name', 'patient__user__last_name', 'doctor__user__first_name', 'doctor__user__last_name')
    list_filter = ('relationship_type', 'priority', 'is_active', 'created_at')
    readonly_fields = ('created_at', 'updated_at')
