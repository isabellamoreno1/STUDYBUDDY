from typing import Optional
from werkzeug.security import generate_password_hash, check_password_hash
from ..constants import ZODIAC, MBTI

class User:
    def __init__(self, firstName: str, lastName: str, email: str, password: str,
                 major: str, zodiac: Optional[str] = None, mbti: Optional[str] = None):
        if not firstName or not lastName: raise ValueError("firstName and lastName are required")
        if not email: raise ValueError("email is required")
        if not major: raise ValueError("major is required")
        if not password or len(password) < 8: raise ValueError("password must be at least 8 characters")

        self.firstName = firstName.strip()
        self.lastName  = lastName.strip()
        self.email     = (email or "").strip().lower()
        self.major     = major.strip()
        self.zodiac = z if (z := (zodiac or "").strip()) in ZODIAC else None
        self.mbti   = m if (m := (mbti   or "").strip()) in MBTI   else None
        self.password_hash = generate_password_hash(password, method="pbkdf2:sha256", salt_length=16)

    @staticmethod
    def verify_password(plain: str, hashed: str) -> bool:
        return check_password_hash(hashed, plain)

    def to_doc(self) -> dict:
        base = {
            "firstName": self.firstName,
            "lastName":  self.lastName,
            "email":     self.email,
            "major":     self.major,
            "zodiac":    self.zodiac,
            "mbti":      self.mbti,
            "password_hash": self.password_hash,
        }
        return {k: v for k, v in base.items() if v is not None}

    @classmethod
    def createUser(cls, user_collection, *, firstName: str, lastName: str, email: str,
                   password: str, major: str, zodiac: Optional[str] = None,
                   mbti: Optional[str] = None) -> dict:
        user = cls(firstName, lastName, email, password, major, zodiac, mbti)
        doc = user.to_doc()
        result = user_collection.insert_one(doc)
        doc["_id"] = result.inserted_id
        # return a safe view (omit hash); include _id if you need it
        return {k: v for k, v in doc.items() if k != "password_hash"}


"""
# ----- quick test -----
if __name__ == "__main__":
    class _R: 
        def __init__(self, _id): self.inserted_id = _id
    class FakeCollection:
        def __init__(self): self.docs = []; self.next_id = 1
        def insert_one(self, doc):
            self.docs.append(dict(doc)); i=self.next_id; self.next_id += 1; return _R(i)

    users = FakeCollection()
    doc = User.createUser(
        users,
        firstName="Ava",
        lastName="Nguyen",
        email="Ava@UCF.edu",
        password="supersecure123",
        major="Computer Science"
    )
    print("Inserted _id:", doc["_id"])
    print("Saved doc:", {k: v for k, v in doc.items() if k != "password_hash"})
    assert User.verify_password("supersecure123", doc["password_hash"])
    print("Password verify: OK")

"""