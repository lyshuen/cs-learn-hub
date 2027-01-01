from django.contrib.auth.models import User
from django.db import connection
from django.db.migrations.executor import MigrationExecutor
from django.test import Client, TestCase, TransactionTestCase
from .models import Loan


class Desk(TestCase):
    def test_visitors(self):
        self.assertEqual(Client(enforce_csrf_checks=True).post("/", {"name": "Bay"}).status_code, 403)
        invalid = self.client.post("/", {"name": "Reef"})
        self.assertContains(invalid, "valid pier")
        self.assertContains(invalid, 'value="Reef"')
        for _ in range(2):
            self.assertRedirects(self.client.post("/", {"name": "Bay"}), "/")
        self.assertEqual(self.client.session["piers"], ["Bay"])
        self.assertNotIn("piers", Client().session)

    def test_return(self):
        owner = User.objects.create(username="Ada")
        loan = Loan.objects.create(owner=owner, code="Lamp")
        url = f"/close/{loan.pk}/"
        self.assertEqual(self.client.get(url).status_code, 405)
        self.client.force_login(User.objects.create(username="Bo"))
        self.assertEqual(self.client.post(url).status_code, 403)
        self.assertEqual(self.client.get("/stock/").json()["open"], 1)
        self.client.force_login(owner)
        self.assertRedirects(self.client.post(url), "/")
        self.assertEqual(self.client.post(url).status_code, 403)
        loan.refresh_from_db()
        self.assertTrue(loan.returned)


class Upgrade(TransactionTestCase):
    def test_old_row(self):
        executor = MigrationExecutor(connection)
        target = [("harbour", "0001_initial")]
        executor.migrate(target)
        old = executor.loader.project_state(target).apps.get_model("harbour", "Loan")
        old.objects.create(code="Rope", owner_id=User.objects.create(username="Cy").pk)
        MigrationExecutor(connection).migrate([("harbour", "0002_desk")])
        self.assertEqual(Loan.objects.get(code="Rope").desk, "Bay")
