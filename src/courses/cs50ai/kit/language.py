"""92, 95 and 96. Run a small demonstration without downloading any weights.
Optionally pass a local masked BERT directory and one quoted sentence.
"""
import sys
import os
os.environ["USE_TF"] = "0"
import torch
from transformers import BertConfig, BertForMaskedLM, BertTokenizerFast

torch.set_num_threads(1)
torch.manual_seed(19)
corpus = ["the boat crossed the bay", "the ship crossed the bay",
          "the car crossed the bridge", "the bus crossed the bridge"]
words = ["[PAD]", "[UNK]", "[CLS]", "[SEP]", "[MASK]"] + sorted(set(" ".join(corpus).split()))
index = {word: i for i, word in enumerate(words)}


def skip_gram():
    pairs = []
    for line in corpus:
        row = [index[word] for word in line.split()]
        for i, center in enumerate(row):
            pairs.extend((center, row[j]) for j in (i-1, i+1) if 0 <= j < len(row))
    x, y = torch.tensor(pairs).T
    embeddings = torch.nn.Embedding(len(words), 8)
    net = torch.nn.Sequential(embeddings, torch.nn.Linear(8, len(words)))
    opt = torch.optim.Adam(net.parameters(), lr=0.04)
    for step in range(81):
        loss = torch.nn.functional.cross_entropy(net(x), y)
        if step in (0, 80):
            vectors = embeddings.weight.detach()
            cosine = torch.nn.functional.cosine_similarity(vectors[index["boat"]], vectors[index["ship"]], dim=0)
            print("Step", step, "loss", loss.item(), "boat/ship cosine", cosine.item())
        opt.zero_grad()
        loss.backward()
        opt.step()


def train_small():
    config = BertConfig(vocab_size=len(words), hidden_size=24, num_hidden_layers=2,
                        num_attention_heads=3, intermediate_size=32, max_position_embeddings=32)
    config._attn_implementation = "eager"
    model = BertForMaskedLM(config)
    opt = torch.optim.AdamW(model.parameters(), lr=0.006)
    x = torch.tensor([[2] + [index[t] for t in line.split()] + [3] for line in corpus])
    labels = torch.full_like(x, -100)
    labels[:, -2] = x[:, -2]
    x[:, -2] = 4
    for _ in range(60):
        opt.zero_grad()
        loss = model(input_ids=x, labels=labels).loss
        loss.backward()
        opt.step()
    print("Synthetic training only. Four examples cannot establish language ability.")
    return model.eval()


def inspect(model, tokens, ids, mask_id, decode):
    if ids.count(mask_id) != 1:
        raise ValueError("Use exactly one [MASK].")
    if len(ids) > min(32, model.config.max_position_embeddings):
        raise ValueError("Use a shorter sentence.")
    pos = ids.index(mask_id)
    with torch.no_grad():
        result = model(input_ids=torch.tensor([ids]), output_attentions=True)
    print("Tokens", tokens)
    print("Top predictions", [decode(i) for i in result.logits[0, pos].topk(3).indices.tolist()])
    # Printable grids, each row is a query and each column is a key.
    for layer, matrix in enumerate(result.attentions):
        for head, weights in enumerate(matrix[0]):
            assert torch.allclose(weights.sum(-1), torch.ones(len(ids)), atol=1e-5)
            print("Layer", layer, "head", head, "· columns", tokens)
            for token, row in zip(tokens, weights):
                print(token, " ".join(f"{round(float(value)*255):3}" for value in row))


if __name__ == "__main__":
    skip_gram()
    if len(sys.argv) == 3:
        path, text = sys.argv[1:]
        tokenizer = BertTokenizerFast.from_pretrained(path, local_files_only=True)
        model = BertForMaskedLM.from_pretrained(path, local_files_only=True, use_safetensors=True,
                                              attn_implementation="eager").eval()
        ids = tokenizer.encode(text)
        inspect(model, tokenizer.convert_ids_to_tokens(ids), ids, tokenizer.mask_token_id,
                tokenizer.convert_ids_to_tokens)
    else:
        model = train_small()
        for subject in ("ship", "car"):
            tokens = ["[CLS]", "the", subject, "crossed", "the", "[MASK]", "[SEP]"]
            inspect(model, tokens, [index[t] for t in tokens], 4, words.__getitem__)
