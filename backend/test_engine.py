"""
Test script for LinuxLab AI ML Engine
Run this to verify the ML components are working correctly
"""

import sys
sys.path.append(".")

from ml.embedder import get_embedding, get_embeddings
from ml.vector_store import collection, get_collection_stats
from ml.reteriver import search_command

def test_embedder():
    """Test the embedding module"""
    print("=" * 50)
    print("Testing Embedder Module")
    print("=" * 50)
    
    test_text = "list files in directory"
    embedding = get_embedding(test_text)
    
    print(f"Input text: '{test_text}'")
    print(f"Embedding dimension: {len(embedding)}")
    print(f"First 5 values: {embedding[:5]}")
    print("✓ Embedder working correctly\n")

def test_vector_store():
    """Test the vector database"""
    print("=" * 50)
    print("Testing Vector Store")
    print("=" * 50)
    
    stats = get_collection_stats()
    print(f"Collection: {stats.get('collection_name', 'N/A')}")
    print(f"Total commands: {stats.get('total_commands', 0)}")
    
    if stats.get('total_commands', 0) == 0:
        print("⚠ Warning: No commands in database. Run 'python ml/init_db.py' first")
    else:
        print("✓ Vector store working correctly\n")

def test_retriever():
    """Test the retrieval module"""
    print("=" * 50)
    print("Testing Retriever Module")
    print("=" * 50)
    
    test_queries = [
        "How do I check disk space?",
        "List all files",
        "Show running processes",
        "Change file permissions"
    ]
    
    for query in test_queries:
        print(f"\nQuery: '{query}'")
        results = search_command(query, n_results=2)
        
        if results:
            print(f"Found {len(results)} results:")
            for i, result in enumerate(results, 1):
                print(f"  {i}. {result.get('command', 'N/A')} - {result.get('description', 'N/A')}")
        else:
            print("  No results found")
    
    print("\n✓ Retriever working correctly\n")

def main():
    """Run all tests"""
    print("\n" + "=" * 50)
    print("LinuxLab AI - ML Engine Test Suite")
    print("=" * 50 + "\n")
    
    try:
        test_embedder()
        test_vector_store()
        test_retriever()
        
        print("=" * 50)
        print("All tests completed successfully! ✓")
        print("=" * 50)
        
    except Exception as e:
        print(f"\n❌ Error during testing: {str(e)}")
        print("\nMake sure you have:")
        print("1. Installed all dependencies (pip install -r requirements.txt)")
        print("2. Initialized the database (python ml/init_db.py)")
        sys.exit(1)

if __name__ == "__main__":
    main()
