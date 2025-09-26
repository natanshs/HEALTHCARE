from django.db import models
from patients.models import Patient
from doctors.models import Doctor


class Mapping(models.Model):
    RELATIONSHIP_TYPES = [
        ('primary_care', 'Primary Care'),
        ('specialist', 'Specialist'),
        ('emergency', 'Emergency Contact'),
        ('family', 'Family Doctor'),
        ('other', 'Other'),
    ]

    PRIORITY_LEVELS = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
        ('urgent', 'Urgent'),
    ]

    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='mappings')
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='mappings')
    relationship_type = models.CharField(max_length=20, choices=RELATIONSHIP_TYPES, default='primary_care')
    priority = models.CharField(max_length=10, choices=PRIORITY_LEVELS, default='medium')
    notes = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.patient} - {self.doctor} ({self.get_relationship_type_display()})"

    class Meta:
        ordering = ['-created_at']
        unique_together = ('patient', 'doctor', 'relationship_type')
