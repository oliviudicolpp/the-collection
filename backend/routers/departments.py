from fastapi import APIRouter
from services.met_api import get_departments

router = APIRouter(tags=["Departments"])
_cache: dict | None = None


@router.get("/departments")
async def list_departments():
    global _cache
    if _cache is None:
        _cache = await get_departments()
    return _cache
