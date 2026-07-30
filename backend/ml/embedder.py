from sentence_transformers import SentenceTransformer

# Load model once when program starts
model = SentenceTransformer("all-MiniLM-L6-v2")


def get_embedding(text: str):
    """
    Convert a single text string into an embedding vector
    """

    embedding = model.encode(
        text,
        normalize_embeddings=True
    )

    return embedding.tolist()


def get_embeddings(text_list):
    """
    Convert multiple texts into embeddings (faster for datasets)
    """

    embeddings = model.encode(
        text_list,
        normalize_embeddings=True
    )

    return embeddings.tolist()