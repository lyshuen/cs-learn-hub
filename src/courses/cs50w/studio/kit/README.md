# Harbour desk · local practice

Use Python 3.12, Git 2.28+ and a new directory. Run python git_lab.py to inspect a real two-copy conflict and revert. Predict the final card before running. Change the pier, repair the resolution and update the checks.

Create a virtual environment with python -m venv env and activate it (source env/bin/activate on macOS or Linux, env\Scripts\activate on Windows). Run these from the extracted folder.

    python -m pip install -r requirements.txt
    python manage.py test
    python manage.py migrate
    python manage.py createsuperuser
    python manage.py shell -c "from harbour.models import Loan; from django.contrib.auth.models import User; Loan.objects.get_or_create(owner=User.objects.first(), code='Lamp')"
    python manage.py runserver 127.0.0.1:8000

Open http://127.0.0.1:8000/ and a private window. Save the same pier twice. Compare the two lists. Sign in to return the lamp, refresh and count open loans. Try offline mode for the count and recover. Compare a narrow window with desktop. This local exercise generates a new secret on startup. Sign in again after restarting. The SQLite data survives. Never host this setup publicly or include your database in a handoff.

Trace urls.py → harbour/views.py → harbour/templates. Compare both migrations with the historical row test in harbour/tests.py. Change the owner filter in your disposable copy and run the tests before restoring it. For an independent test, try a missing loan. Add a cancellation flow, write a failing check first and confirm persistence after reopening.

Extend the desk with linked pier notes, partial search, random selection and duplicate detection. Render a safe subset of Markdown with raw HTML disabled and test escaping. Add categories, saved equipment, staff notes and overlapping reservation rules. Use two accounts to check closure and handover. Add report replies, archiving and an operator-only correction endpoint. Test subscriptions and paging with overlapping results.

Your own application belongs in a separate folder. Include its dependencies, setup, file guide, responsive demo and test evidence. This starter and the browser portfolio demonstrate different parts of the course.
