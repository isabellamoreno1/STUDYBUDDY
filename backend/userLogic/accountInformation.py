import uuid

class User():
    id: int
    firstName: str
    lastName: str
    email: str
    password_hash: str = field(repr = False, default = "")
    # ASK: want to add link the the quiz they took


    # To prevent duplicates or logic errors, make all lowercase
    def normalize_emal(email: str) -> str:
        return (email or "").strip().lower()
    
    # Create the actual user in the DB
    @classmethod
    def createUser(*,
                   firstName: str, 
                   lastName: str,  
                   email:str, 
                   password_hash: str) -> "User":
        # Want to return cls(the attributes) because it's a class method
    