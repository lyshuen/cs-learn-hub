# AI Lab · independent experiments

Extract this folder, inspect the files and run only the sections you want. Use Python 3.12 in a virtual environment. All examples use invented data. Your browser code, scores and notes stay separate. Nothing is submitted. A GPU, account and paid service are unnecessary.

## Setup

From this folder run `python3.12 -m venv env` and `source env/bin/activate`. On Windows use `py -3.12 -m venv env` and `env\Scripts\activate`. Then use the commands below. Each section can use its own environment. A network connection is needed for pip. The exact wheels depend on your system. Allow several GB of disk space for all three environments. Before installing you can preview packages with `python -m pip install --dry-run -r science.txt`. If no compatible wheel exists, verify your Python version and platform or return to the free browser experiments.

## Schedules, classification and parsing · roughly 70 MB on Apple Silicon

    python -m pip install -r science.txt
    python decisions.py
    python parser_lab.py

46. Maximize delivery value subject to a shared capacity of four and a fast-route limit of three. Check the solver against feasible corners. Change the shared capacity to two and update the assertion. Try an impossible negative limit and inspect success before using results.

60–62. Compare mean absolute errors across penalties. Replace the synthetic CSV with your own fictional rows of the same shape. Preserve the split, document missing data and introduce an unknown pier. Compare nearest-neighbour predictions with always predicting kept. Report both class recalls. Try a holdout with no positives.

84–87. Inspect two attachments for the same instruction. Add a new command and test missing vocabulary, nested phrases and a word order your grammar should reject. Use the built-in tokenizer. No NLTK data packages are required.

## Images · roughly 300 MB on Apple Silicon

    python -m pip install -r images.txt
    python signs.py

75 and 78–80. Trace the dimensions from 16 × 16 × 1 to three scores. Change one design choice, train again on the same split and compare validation results. Add an independently drawn group with lower contrast. Record filters, seed, errors and confidence on a fresh holdout. The script makes temporary synthetic images and removes them when it exits. Actual scores depend on hardware and library versions.

## Words and attention · roughly 180 MB on Apple Silicon, potentially much larger on Linux

    python -m pip install -r language.txt
    python language.py

92, 95 and 96. Inspect the change in cosine similarity and compare masked predictions. The default run trains a tiny BERT architecture on four sentences for demonstration. It cannot answer general questions. Rows are query tokens, columns are keys and brightness values run from 0 to 255. Inspect each head separately.

For independent work supply a compatible local BERT masked-language checkpoint and tokenizer that you have permission to use. Use a directory with config.json, tokenizer files and safetensors weights. Check the model card, licence and download size before obtaining a model. No external weights are included or automatically fetched.

    python language.py "/path/to/local/bert" "The boat crossed the [MASK]."

Use one mask and at most 32 tokens including special tokens. Compare two heads on two new sentence pairs per head. Change just one word per pair and record a counterexample. A high weight is an observation about this run. A causal claim needs further tests.

## Handoff

Use the accompanying project briefs and browser journal. Write down your prediction, seed, code changes, evidence and limits. Ask someone else to reproduce one result. Stop with Ctrl+C if necessary. Run the supplied examples again in a fresh folder if changes break the experiment.

These original scripts use separately installed packages under their own licences. See the installed package metadata for NumPy, SciPy, scikit-learn, NLTK, Pillow, TensorFlow, Keras, PyTorch and Transformers. Keep local dependencies and downloaded models out of your own handoff.
