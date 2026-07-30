"""
Initialize the vector database with Linux commands
Run this script once to load commands into ChromaDB
"""

import json
import os
import sys

# Add parent directory to path for imports
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from ml.embedder import get_embedding
from ml.vector_store import collection

def load_commands_from_jsonl(file_path: str):
    """
    Load Linux commands from JSONL file and add to vector database
    """
    if not os.path.exists(file_path):
        print(f"Error: File not found at {file_path}")
        return
    
    commands_loaded = 0
    
    try:
        with open(file_path, "r", encoding="utf-8") as f:
            for line_num, line in enumerate(f, 1):
                try:
                    cmd = json.loads(line.strip())
                    
                    # Create searchable text combining multiple fields
                    text = f"{cmd.get('command', '')} {cmd.get('description', '')} {cmd.get('category', '')}"
                    
                    # Generate embedding
                    embedding = get_embedding(text)
                    
                    # Add to vector database
                    collection.add(
                        ids=[str(cmd.get("id", f"cmd-{line_num}"))],
                        embeddings=[embedding],
                        documents=[text],
                        metadatas=[{
                            "command": cmd.get("command", ""),
                            "description": cmd.get("description", ""),
                            "category": cmd.get("category", ""),
                            "example_output": cmd.get("example_output", ""),
                            "man_reference": cmd.get("man_reference", "")
                        }]
                    )
                    
                    commands_loaded += 1
                    
                    if commands_loaded % 50 == 0:
                        print(f"Loaded {commands_loaded} commands...")
                
                except json.JSONDecodeError as e:
                    print(f"Error parsing line {line_num}: {e}")
                    continue
        
        print(f"\n✓ Successfully loaded {commands_loaded} commands into vector database")
        
    except Exception as e:
        print(f"Error loading commands: {str(e)}")

if __name__ == "__main__":
    data_file = "data/LINUX_TERMINAL_COMMANDS.jsonl"
    print("Initializing vector database...")
    print(f"Loading commands from: {data_file}\n")
    load_commands_from_jsonl(data_file)
