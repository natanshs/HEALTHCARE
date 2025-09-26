from django.http import JsonResponse


def api_root(request):
    return JsonResponse({
        "message": "Welcome to Healthcare Management System API",
        "endpoints": {
            "admin": "/admin/",
            "auth": "/api/auth/",
            "patients": "/api/patients/",
            "doctors": "/api/doctors/",
            "mappings": "/api/mappings/"
        }
    })
