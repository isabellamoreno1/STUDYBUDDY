
from __future__ import annotations
from typing import Dict, List, Optional
from constants import ZODIAC, MBTI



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
    {"code": "CAP4053", "name": "AI for Game Programming"},
    {"code": "CAP4102", "name": "IT Design and User Experience"},
    {"code": "CAP4145", "name": "Introduction to Malware Analysis"},
    {"code": "CAP4314", "name": "Social Network Analysis"},
    {"code": "CAP4453", "name": "Robot Vision"},
    {"code": "CAP4543", "name": "Introduction to Bioinformatics Algorithms"},
    {"code": "CAP4611", "name": "Algorithms for Machine Learning"},
    {"code": "CAP4630", "name": "Artificial Intelligence"},
    {"code": "CAP4641", "name": "Natural Language Processing"},
    {"code": "CAP4720", "name": "Computer Graphics"},
    {"code": "CAP5115", "name": "Virtual Reality Engineering"},
    {"code": "CAP5150", "name": "Foundations of Computer Security and Privacy"},
    {"code": "CAP5415", "name": "Computer Vision"},
    {"code": "CAP5510", "name": "Bioinformatics"},
    {"code": "CAP5512", "name": "Evolutionary Computation"},
    {"code": "CAP5610", "name": "Machine Learning"},
    {"code": "CAP5636", "name": "Advanced Artificial Intelligence"},
    {"code": "CAP5725", "name": "Computer Graphics I"},
    {"code": "CAP5738", "name": "Visualization Techniques for Data Analysis"},
    {"code": "CDA3103", "name": "Computer Logic and Organization"},
    {"code": "CDA5106", "name": "Advanced Computer Architecture"},
    {"code": "CDA5110", "name": "Parallel Architecture and Algorithms"},
    {"code": "CEN4360", "name": "Mobile Device Software Development"},
    {"code": "CEN5016", "name": "Software Engineering"},
    {"code": "CGS2545", "name": "Database Concepts"},
    {"code": "CGS3269", "name": "Computer Architecture Concepts"},
    {"code": "CGS3763", "name": "Operating System Concepts"},
    {"code": "CIS3003", "name": "Fundamentals of Information Technology"},
    {"code": "CIS3360", "name": "Security in Computing"},
    {"code": "CIS3362", "name": "Cryptography and Information Security"},
    {"code": "CIS3921", "name": "Careers in IT"},
    {"code": "CIS3990", "name": "IT Career and Academic Advising I"},
    {"code": "CIS4004", "name": "Web-Based Information Technology"},
    {"code": "CIS4203", "name": "Digital Forensics"},
    {"code": "CIS4361", "name": "Secure Operating Systems and Administration"},
    {"code": "CIS4364", "name": "Cyber Defense Analysis"},
    {"code": "CIS4524", "name": "Managing IT Integration"},
    {"code": "CIS4615", "name": "Secure Software Development and Assurance"},
    {"code": "CIS4940", "name": "Topics in Cybersecurity"},
    {"code": "CIS4941", "name": "Approved IT Internship Experience"},
    {"code": "CIS4991", "name": "IT Career and Academic Advising II"},
    {"code": "CNT3004", "name": "Computer Network Concepts"},
    {"code": "CNT4403", "name": "Network Security and Privacy"},
    {"code": "CNT4603", "name": "System Administration and Maintenance"},
    {"code": "CNT4425", "name": "Cloud Computing Management"},
    {"code": "CNT4703", "name": "Design & Implementation of Comp Comm Network"},
    {"code": "CNT4704", "name": "Analysis of Computer Communication Networks"},
    {"code": "CNT4714", "name": "Enterprise Computing"},
    {"code": "CNT5008", "name": "Computer Communication Networks Architecture"},
    {"code": "CNT5805", "name": "Network Science"},
    {"code": "COP3223", "name": "Introduction to Programming with C"},
    {"code": "COP3330", "name": "Object Oriented Programming"},
    {"code": "COP3402", "name": "Systems Software"},
    {"code": "COP3502", "name": "Computer Science I"},
    {"code": "COP3503", "name": "Computer Science II"},
    {"code": "COP4020", "name": "Programming Languages I"},
    {"code": "COP4283", "name": "Data Science Programming"},
    {"code": "COP4331", "name": "Processes for Object-Oriented Software Development"},
    {"code": "COP4516", "name": "Problem Solving Techniques and Team Dynamics"},
    {"code": "COP4520", "name": "Concepts of Parallel and Distributed Processing"},
    {"code": "COP4600", "name": "Operating Systems"},
    {"code": "COP4710", "name": "Database Systems"},
    {"code": "COP4910", "name": "Frontiers in Information Technology"},
    {"code": "COP4934", "name": "Senior Design I"},
    {"code": "COP4935", "name": "Senior Design II"},
    {"code": "COP4941", "name": "Approved CS Internship Experience"},
    {"code": "COP5021", "name": "Program Analysis"},
    {"code": "COP5537", "name": "Network Optimization"},
    {"code": "COP5611", "name": "Operating Systems Design Principles"},
    {"code": "COP5621", "name": "Compiler Construction"},
    {"code": "COP5711", "name": "Parallel and Distributed Database Systems"},
    {"code": "COT3100", "name": "Introduction to Discrete Structures"},
    {"code": "COT3960", "name": "Passed CS Foundation Exam"},
    {"code": "COT4210", "name": "Discrete Structures II"},
    {"code": "COT4400", "name": "Tools for Algorithm Analysis"},
    {"code": "COT4500", "name": "Numerical Calculus"},
    {"code": "COT5405", "name": "Design and Analysis of Algorithms"},
    {"code": "COT5600", "name": "Quantum Computing"},
    {"code": "EEE4346", "name": "Hardware Security and Trusted Circuit Design"},
    {"code": "EEL4660", "name": "Robotic Systems"},
    {"code": "EEL4768", "name": "Computer Architecture"},
    {"code": "EEL4781", "name": "Computer Communication Networks"},
    {"code": "EEL5780", "name": "Wireless Networks"},
    {"code": "EEL5820", "name": "Image Processing"},
    {"code": "EGN4060", "name": "Introduction to Robotics"},
    {"code": "EGN4630", "name": "Entrepreneurship for Defense"},
    {"code": "EGN4641", "name": "Engineering Entrepreneurship"},
    {"code": "EGN5640", "name": "Entrepreneurship for Defense"},
    {"code": "MAP4384", "name": "Numerical Methods for Computational Sciences"},
    {"code": "PHY3650", "name": "Quantum Information Processing"},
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

    # Get all tags for person A
    a_tags = combined_tags(a)
    # Get all tags for person B
    b_tags = combined_tags(b)
    # Find tags that both people have
    common_tags = a_tags & b_tags
    # Return how many tags they have in common
    return len(common_tags)

def similarity_score(me, candidate):
    """Calculate how similar a candidate is to me."""
    return {
        "user_id": candidate.get("id"),
        "shared": shared_count(me, candidate)
    }

"""Helper function to get the 'shared' value from a score dictionary."""
def get_shared_count(item):
    return item["shared"]

def _overlap(a: List[str], b: List[str]) -> int:
    return len(set(a or []) & set(b or []))

def rank_candidates(me: Dict, candidates: List[Dict], limit: int = 50) -> List[Dict]:
    me_major   = (me.get("major") or "").strip()
    me_classes = me.get("classes") or []
    me_methods = me.get("study_methods") or []
    me_env     = me.get("environment") or []

    scored = []
    for c in candidates:
        sim = 0
        if me_major and me_major == (c.get("major") or "").strip():
            sim += 1
        sim += _overlap(me_classes, c.get("classes") or [])
        sim += _overlap(me_methods, c.get("study_methods") or [])
        sim += _overlap(me_env,     c.get("environment") or [])
        scored.append({"user_id": c["id"], "similarities": sim})

    # MOST → LEAST (tie-break by user_id for stability)
    scored.sort(key=lambda x: (x["similarities"], x["user_id"]), reverse=True)
    return scored[:limit]