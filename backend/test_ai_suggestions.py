"""
Test the AI suggestions feature
"""

import requests
import json

API_URL = "http://localhost:8000"

def test_youtube_query():
    """Test YouTube-specific query"""
    print("=" * 60)
    print("Testing: 'HOW TO SEARCH FOR YOUTUBE'")
    print("=" * 60)
    
    response = requests.post(
        f"{API_URL}/ask",
        json={"query": "HOW TO SEARCH FOR YOUTUBE"}
    )
    
    if response.status_code == 200:
        data = response.json()
        
        print(f"\nQuery: {data['query']}")
        print(f"Found {data.get('count', 0)} results\n")
        
        # Show tips
        if data.get('tips'):
            print("💡 AI TIPS:")
            for tip in data['tips']:
                print(f"\n{tip['icon']} {tip['title']}")
                print(f"   {tip['message']}")
        
        # Show results with suggestions
        print("\n📋 COMMANDS:")
        for i, result in enumerate(data.get('results', []), 1):
            print(f"\n{i}. {result['command']}")
            print(f"   Category: {result['category']}")
            print(f"   Description: {result['description']}")
            
            # Show AI suggestion if present
            if result.get('ai_suggestion'):
                suggestion = result['ai_suggestion']
                print(f"\n   🤖 AI SUGGESTION:")
                print(f"   Suggested: {suggestion['suggested']}")
                print(f"   Reason: {suggestion['reason']}")
    else:
        print(f"Error: {response.text}")

if __name__ == "__main__":
    try:
        test_youtube_query()
        print("\n" + "=" * 60)
        print("Test completed!")
        print("=" * 60)
    except requests.exceptions.ConnectionError:
        print("❌ Error: Could not connect to API")
        print("Make sure the backend is running!")
    except Exception as e:
        print(f"❌ Error: {str(e)}")
