"""46, 60–62. Change a budget, compare validation scores and inspect prediction errors."""
from csv import DictReader
from io import StringIO

import numpy as np
from scipy.optimize import linprog
from sklearn.linear_model import Ridge
from sklearn.metrics import confusion_matrix
from sklearn.model_selection import cross_val_score
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

# Maximize deliveries by minimizing negative benefit.
plan = linprog([-3, -1], A_ub=[[1, 1], [1, 0]], b_ub=[4, 3], bounds=(0, None))
assert plan.success and np.isclose(-plan.fun, 10)
print("Allocation", plan.x, "benefit", -plan.fun)

records = """date,pier,weekend,delay,cancelled
01,Bay,no,4,0
02,Reef,no,35,1
03,Bay,yes,10,0
04,Reef,yes,40,1
05,Bay,no,12,0
06,Bay,yes,46,1
07,Reef,no,2,0
08,Reef,yes,20,0
09,Bay,yes,3,0
10,Reef,no,32,1
11,Bay,no,20,1
12,Reef,yes,38,0
"""
rows = list(DictReader(StringIO(records)))
features = np.array([[int(r["date"]), int(r["pier"] == "Bay"),
                      int(r["weekend"] == "yes"), float(r["delay"])] for r in rows])
labels = np.array([int(r["cancelled"]) for r in rows])
train, test = slice(0, 8), slice(8, None)
for penalty in [0, 1, 10]:
    model = make_pipeline(StandardScaler(), Ridge(alpha=penalty))
    # Predict delay from the other columns, using only the training partition.
    score = cross_val_score(model, features[train, :3], features[train, 3],
                            scoring="neg_mean_absolute_error", cv=4)
    print("Penalty", penalty, "validation MAE", -score.mean())
clf = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=1))
clf.fit(features[train], labels[train])
predicted = clf.predict(features[test])
tn, fp, fn, tp = confusion_matrix(labels[test], predicted, labels=[0, 1]).ravel()
print("Expected", labels[test], "predicted", predicted)
print("Sensitivity", tp / (tp + fn) if tp + fn else None)
print("Specificity", tn / (tn + fp) if tn + fp else None)
assert tn + fp + fn + tp == len(predicted)
