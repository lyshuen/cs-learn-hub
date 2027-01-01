"""75, 78–80. Create independent synthetic designs, compare CNNs and evaluate once."""
import os
from pathlib import Path
from tempfile import TemporaryDirectory

os.environ["CUDA_VISIBLE_DEVICES"] = "-1"
os.environ["TF_NUM_INTRAOP_THREADS"] = "1"
os.environ["TF_NUM_INTEROP_THREADS"] = "1"
import numpy as np
from PIL import Image, ImageDraw
from tensorflow import keras

keras.utils.set_random_seed(17)


def make(root):
    rng = np.random.default_rng(17)
    for label in range(3):
        folder = root / str(label)
        folder.mkdir()
        for i in range(30):
            image = Image.new("L", (20, 20), color=int(rng.integers(0, 45)))
            pen = ImageDraw.Draw(image)
            x, y = map(int, rng.integers(1, 6, size=2))
            ink = int(rng.integers(155, 256))
            if label == 0:
                pen.rectangle((x, y, x+3, y+13), fill=ink)
            elif label == 1:
                pen.rectangle((x, y, x+13, y+3), fill=ink)
            else:
                pen.ellipse((x, y, x+12, y+12), outline=ink, width=3)
            image.save(folder / f"{i}.png")


def load(root, first, end):
    pixels, labels = [], []
    for folder in sorted(root.iterdir()):
        for i in range(first, end):
            with Image.open(folder / f"{i}.png") as img:
                pixels.append(np.asarray(img.convert("L").resize((16, 16)), dtype=np.float32)/255)
            labels.append(int(folder.name))
    return np.array(pixels)[..., None], np.array(labels)


def network(filters):
    model = keras.Sequential([
        keras.Input(shape=(16, 16, 1)),
        keras.layers.Conv2D(filters, 3, activation="relu"),
        keras.layers.MaxPooling2D(),
        keras.layers.Flatten(),
        keras.layers.Dense(3, activation="softmax"),
    ])
    model.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
    return model


with TemporaryDirectory() as directory:
    root = Path(directory)
    make(root)
    x, y = load(root, 0, 20)
    vx, vy = load(root, 20, 25)
    assert x.shape == (60, 16, 16, 1)
    best = -1
    for width in (4, 8):
        model = network(width)
        for _ in range(30):
            model.train_on_batch(x, y)
        accuracy = (model(vx).numpy().argmax(axis=1) == vy).mean()
        print("Filters", width, "validation accuracy", accuracy)
        if accuracy > best:
            winner, best = model, accuracy
    tx, ty = load(root, 25, 30)
    scores = winner(tx).numpy()
    assert scores.shape == (15, 3) and np.allclose(scores.sum(axis=1), 1)
    print("Held-out accuracy", (scores.argmax(axis=1) == ty).mean())
    print("Wrong predictions (row, expected, predicted, confidence)")
    for i, row in enumerate(scores):
        if row.argmax() != ty[i]:
            print(i, ty[i], row.argmax(), row.max())
