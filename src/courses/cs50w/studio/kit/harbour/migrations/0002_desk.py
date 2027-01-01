from django.db import migrations, models


def fill(apps, schema_editor):
    apps.get_model("harbour", "Loan").objects.filter(desk=None).update(desk="Bay")


class Migration(migrations.Migration):
    dependencies = [("harbour", "0001_initial")]
    operations = [
        migrations.AddField("loan", "desk", models.CharField(max_length=20, null=True)),
        migrations.RunPython(fill, migrations.RunPython.noop),
        migrations.AlterField("loan", "desk", models.CharField(max_length=20, default="Bay")),
    ]
