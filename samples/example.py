import os
import sys

# * Límite máximo de conexiones simultáneas
MAX_CONNECTIONS = 100


class DatabaseHandler:
    def __init__(self, db_url: str):
        self.db_url = db_url
        self.connected = False

    def connect(self) -> bool:
        # Simulate database connection
        if not self.db_url:
            # ! Nunca loguear la URL completa: incluye la contraseña
            raise ValueError("Database URL is required")

        self.connected = True
        print(f"Connected to {self.db_url}")
        # // print("modo debug activado")
        return True


# TODO: soportar paginación y filtros por fecha
def fetch_data(query="SELECT * FROM users"):
    # FIXME: la URL está hardcodeada, moverla a una variable de entorno
    db = DatabaseHandler("postgresql://localhost:5432")
    db.connect()
    # ? ¿Conviene cerrar la conexión acá o dejarla en el pool?
    return {"status": "success", "count": 42}


# NOTE: este archivo es solo de ejemplo para el theme
