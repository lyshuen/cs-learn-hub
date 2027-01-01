from django import forms
from django.http import HttpResponse, JsonResponse
from django.shortcuts import redirect, render
from django.views.decorators.http import require_POST, require_GET
from .models import Loan


class Pier(forms.Form):
    name = forms.CharField(label="Pier (Bay or Hill)", max_length=40)

    def clean_name(self):
        value = self.cleaned_data["name"]
        if value not in {"Bay", "Hill"}:
            raise forms.ValidationError("Choose a valid pier, Bay or Hill.")
        return value


def home(request):
    form = Pier(request.POST if request.method == "POST" else None)
    saved = request.session.get("piers", [])
    if form.is_valid():
        name = form.cleaned_data["name"]
        if name not in saved:
            request.session["piers"] = saved + [name]
        return redirect("home")
    query = request.GET.get("q", "")[:40]
    loans = Loan.objects.filter(code__icontains=query).order_by("code")
    return render(request, "home.html", {"form": form, "saved": saved,
                  "loans": loans, "query": query, "visitor": request.user})


@require_POST
def close(request, pk):
    if not request.user.is_authenticated:
        return HttpResponse(status=403)
    changed = Loan.objects.filter(pk=pk, owner=request.user, returned=False).update(returned=True)
    return redirect("home") if changed else HttpResponse(status=403)


@require_GET
def stock(request):
    return JsonResponse({"open": Loan.objects.filter(returned=False).count()})
