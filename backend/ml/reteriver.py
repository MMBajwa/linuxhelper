from .vector_store import collection
from .embedder import get_embedding

def search_command(query: str, n_results: int = 3):
    """
    Search for relevant Linux commands based on user query
    
    Args:
        query: Natural language query from user
        n_results: Number of results to return (default: 3)
    
    Returns:
        List of command metadata dictionaries
    """
    try:
        # Get embedding for the query
        embedding = get_embedding(query)
        
        # Search in vector database
        results = collection.query(
            query_embeddings=[embedding],
            n_results=n_results
        )
        
        # Return metadata if results found
        if results and "metadatas" in results and len(results["metadatas"]) > 0:
            return results["metadatas"][0]
        
        return []
    
    except Exception as e:
        print(f"Error in search_command: {str(e)}")
        return []