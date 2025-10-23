from dataclasses import dataclass, field
from passlib.hash import bcrypt

class User():
    id: int
    firstName: str
    lastName: str
    email: str
    major:str
    horo_sign: str
    password_hash: str = field(repr = False, default = "")
    # ASK: want to add link the the quiz they took

    @staticmethod
    def hashPass(password:str) -> bool:
        if not password or len(password) < 8:
            raise ValueError("password must be at least 8 characters")
        return bcrypt.hash(password)
    
    # To prevent duplicates or logic errors, make all lowercase
    @staticmethod
    def normalize_email(email: str) -> str:
        return (email or "").strip().lower()


    # Create the actual user in the DB
    @classmethod
    def createUser(cls,
                   user_collection,
                    *,
                    firstName: str, 
                    lastName: str,  
                    email:str,
                    major: str,
                    horo_sign: str, 
                    password_hash: str) -> dict:
        

        if not firstName or not lastName:
            raise ValueError("firstName and lastName are required")
        if not email:
            raise ValueError("email is required")
        
        # Implementing it into a document for the DB
        doc = {
            "firstName": firstName.strip(),
            "lastName": lastName.strip(),
            "email": cls.normalize_email(email),
            "major": major.strip(),
            "horo_sign": horo_sign.strip(),
            "password_has": cls.hashPass(password_hash)
        }

        result = user_collection.insert_one(doc)
        doc["_id"] = result.inserted_id

        return doc