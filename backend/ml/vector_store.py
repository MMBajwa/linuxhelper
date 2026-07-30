import chromadb
import json
import os

# Use persistent storage
db_path = os.path.join(os.path.dirname(__file__), "chroma_db")
client = chromadb.PersistentClient(path=db_path)

# Get or create collection for Linux commands
collection = client.get_or_create_collection(
    name="linux_commands",
    metadata={"description": "Linux command embeddings for semantic search"}
)

def get_collection_stats():
    """
    Get statistics about the vector database
    """
    try:
        count = collection.count()
        return {
            "total_commands": count,
            "collection_name": collection.name
        }
    except Exception as e:
        return {"error": str(e)}
