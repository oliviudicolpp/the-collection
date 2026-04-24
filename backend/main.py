from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import departments, search, objects

app = FastAPI(title="Museum Collection API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(departments.router, prefix="/api")
app.include_router(search.router, prefix="/api")
app.include_router(objects.router, prefix="/api")


@app.get("/api/health")
async def health():
    return {"status": "ok"}
