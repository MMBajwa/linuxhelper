"""
Response enhancer that adds intelligent suggestions to command results
"""

def enhance_command_response(query: str, command: dict) -> dict:
    """
    Enhance command response with intelligent suggestions based on user query
    
    Args:
        query: User's original query
        command: Command dictionary from database
    
    Returns:
        Enhanced command dictionary with suggestions
    """
    enhanced = command.copy()
    query_lower = query.lower()
    cmd = command.get('command', '').lower()
    
    # Extract key terms from query
    search_terms = ['youtube', 'facebook', 'twitter', 'github', 'stackoverflow', 
                    'reddit', 'amazon', 'netflix', 'instagram']
    
    # Check if query contains specific search terms
    found_term = None
    for term in search_terms:
        if term in query_lower:
            found_term = term
            break
    
    # If command is about searching and user mentioned a specific site
    if found_term and ('search' in cmd or 'google' in cmd or 'dig' in cmd or 'curl' in cmd):
        # Add intelligent suggestion
        original_cmd = command.get('command', '')
        
        if 'google' in original_cmd:
            # Replace google with the specific site
            suggested_cmd = original_cmd.replace('google', found_term)
            enhanced['ai_suggestion'] = {
                'original': original_cmd,
                'suggested': suggested_cmd,
                'reason': f'You can replace "google" with "{found_term}" to search on {found_term.title()} instead'
            }
        elif 'dig' in original_cmd:
            # Suggest using dig with the specific domain
            suggested_cmd = original_cmd.replace('.com', f'.{found_term}.com')
            enhanced['ai_suggestion'] = {
                'original': original_cmd,
                'suggested': f'dig {found_term}.com',
                'reason': f'To look up {found_term.title()}, use: dig {found_term}.com'
            }
        elif 'curl' in original_cmd or 'wget' in original_cmd:
            enhanced['ai_suggestion'] = {
                'original': original_cmd,
                'suggested': f'curl https://www.{found_term}.com',
                'reason': f'To fetch content from {found_term.title()}, use: curl https://www.{found_term}.com'
            }
    
    # Handle file/directory specific queries
    if 'youtube' in query_lower and 'download' in query_lower:
        enhanced['ai_suggestion'] = {
            'suggested': 'youtube-dl [URL]',
            'reason': 'For downloading YouTube videos, you can install youtube-dl: sudo apt install youtube-dl'
        }
    
    return enhanced


def add_contextual_tips(query: str, results: list) -> dict:
    """
    Add contextual tips based on the query and results
    
    Args:
        query: User's query
        results: List of command results
    
    Returns:
        Dictionary with tips and enhanced results
    """
    query_lower = query.lower()
    tips = []
    
    # Provide tips based on query context
    if 'youtube' in query_lower:
        tips.append({
            'icon': '💡',
            'title': 'YouTube-specific tools',
            'message': 'For YouTube operations, consider installing: youtube-dl (download videos) or yt-dlp (modern alternative)'
        })
    
    if 'search' in query_lower and any('dig' in r.get('command', '') for r in results):
        tips.append({
            'icon': '🔍',
            'title': 'DNS vs Web Search',
            'message': 'The "dig" command is for DNS lookups. For web searches, use a browser or curl to access search APIs.'
        })
    
    if 'google' in query_lower:
        tips.append({
            'icon': '🌐',
            'title': 'Web Searches from Terminal',
            'message': 'Linux commands work with domains/IPs. For Google searches, use: curl "https://www.google.com/search?q=your+query"'
        })
    
    # Enhance each result
    enhanced_results = [enhance_command_response(query, cmd) for cmd in results]
    
    return {
        'results': enhanced_results,
        'tips': tips,
        'has_suggestions': any('ai_suggestion' in r for r in enhanced_results)
    }
