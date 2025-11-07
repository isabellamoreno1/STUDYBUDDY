
from __future__ import annotations
from typing import Dict, List, Optional
from .constants import ZODIAC, MBTI



PREF_METHODS = [
    "Active Recall", "Spaced Repetition", "Flashcards", "Review/Summarize Notes",
    "Practice Problems", "Group Study", "Teaching Others"
]

PREF_COLLAB = [
    "Independent Study", "Group Study", "Discussion-Based", "One-on-One"
]

PREF_ENVIRONMENT = [
    "Quiet Spaces", "Background Music", "Cafes", "Libraries", "Outdoors"
]

PREF_KEYS: List[str] = PREF_METHODS + PREF_COLLAB + PREF_ENVIRONMENT

CLASS_CATALOG = [
    {"code": "COP3503", "name": "Computer Science II"},
    {"code": "COP3402", "name": "Systems Software"},
    {"code": "MAC2311", "name": "Calculus I"},
    {"code": "MAC2312", "name": "Calculus II"},
    {"code": "PHY2048", "name": "Physics I"},
]

def search_classes_local(q: str, limit: int = 20) -> List[dict]:
    """Simple local search over CLASS_CATALOG (case-insensitive)."""
    q = (q or "").strip().lower()
    if not q: return CLASS_CATALOG[:limit]
    res = [c for c in CLASS_CATALOG
           if q in c["code"].lower() or q in c["name"].lower()]
    return res[:limit]
