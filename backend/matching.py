
from __future__ import annotations
from typing import Dict, List, Optional
from .constants import ZODIAC, MBTI



STUDY_METHODS = [
    "Active Recall", "Spaced Repetition", "Flashcards", "Review/Summarize Notes",
    "Practice Problems", "Group Study", "Teaching Others"
]

COLLAB = [
    "Independent Study", "Group Study", "Discussion-Based", "One-on-One"
]

ENVIRONMENT = [
    "Quiet Spaces", "Background Music", "Cafes", "Libraries", "Outdoors"
]

PREF_KEYS: List[str] = STUDY_METHODS + COLLAB + ENVIRONMENT

ALL_CLASSES = [
    {"code": "COP3503", "name": "Computer Science II"},
    {"code": "COP3402", "name": "Systems Software"},
    {"code": "MAC2311", "name": "Calculus I"},
    {"code": "MAC2312", "name": "Calculus II"},
    {"code": "PHY2048", "name": "Physics I"},
]

def search_classes_local(q: str, limit: int = 20) -> List[dict]:
    """Simple local search over CLASS_CATALOG (case-insensitive)."""
    q = (q or "").strip().lower()
    if not q: return ALL_CLASSES[:limit]
    res = [c for c in ALL_CLASSES
           if q in c["code"].lower() or q in c["name"].lower()]
    return res[:limit]

def combined_tags(profile: dict) -> set:
    """Combine preferences and classes from a user profile into a set."""
    return (
        set(profile.get("classes", []))
        | set(profile.get("study_methods", []))
        | set(profile.get("collab", []))
        | set(profile.get("environment", []))
    )

def shared_count(a: dict, b: dict) -> int:
    """How many tags overlap between two users."""
    return len(combined_prefs_classes(a), combined_prefs_classes(b))

def similarity_score(me, candidate):

    me_set = combined_tags(me)
    candidate_set = combined_tags(candidate)
    overlap_set = me_set & candidate_set
    return {
        "user_id": candidate.get("id"),
        "shared": shared_count(me, candidate)
    }

def rank_candidates(me, candidates, limit = 50):
    