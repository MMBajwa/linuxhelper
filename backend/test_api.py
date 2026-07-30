"""
Quick test script for the API
"""

import requests
import json

API_URL = "http://localhost:8000"

def test_health():
    """Test the health endpoint"""
    print("Testing health endpoint...")
    response = requests.get(f"{API_URL}/")
    print(f"Status: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")

def test_ask(query):
    """Test the ask endpoint"""
    print(f"Testing query: '{query}'")
    response = requests.post(
        f"{API_URL}/ask",
        json={"query": query}
    )
    print(f"Status: {response.status_code}")
    
    if response.status_code == 200:
        data = response.json()
        print(f"Found {data.get('count', 0)} results:")
        for i, result in enumerate(data.get('results', []), 1):
            print(f"\n{i}. {result.get('command')}")
            print(f"   Category: {result.get('category')}")
            print(f"   Description: {result.get('description')}")
    else:
        print(f"Error: {response.text}")
    print()

if __name__ == "__main__":
    print("=" * 60)
    print("LinuxLab AI - API Test")
    print("=" * 60 + "\n")
    
    try:
        test_health()
        
        test_queries = [
            "How do I check disk space?",
            "List all files",
            "Show running processes"
        ]
        
        for query in test_queries:
            test_ask(query)
        
        print("=" * 60)
        print("All tests completed!")
        print("=" * 60)
        
    except requests.exceptions.ConnectionError:
        print("❌ Error: Could not connect to API at http://localhost:8000")
        print("Make sure the backend server is running!")
    except Exception as e:
        print(f"❌ Error: {str(e)}")
