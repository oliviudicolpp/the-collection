import math
from typing import Optional

from fastapi import APIRouter, HTTPException, Query
from services.met_api import fetch_objects_batch, search_objects

router = APIRouter(tags=["Search"])


def _build_params(
    q: Optional[str],
    department_id: Optional[int],
    is_highlight: Optional[bool],
    is_on_view: Optional[bool],
    has_images: Optional[bool],
    medium: Optional[str],
    geo_location: Optional[str],
    date_begin: Optional[int],
    date_end: Optional[int],
) -> dict:
    # Met API requires q and rejects wildcards; "a" appears in virtually all records
    params: dict = {"q": q.strip() if q and q.strip() else "a"}
    if department_id is not None:
        params["departmentId"] = department_id
    if is_highlight is not None:
        params["isHighlight"] = str(is_highlight).lower()
    if is_on_view is not None:
        params["isOnView"] = str(is_on_view).lower()
    if has_images is not None:
        params["hasImages"] = str(has_images).lower()
    if medium:
        params["medium"] = medium
    if geo_location:
        params["geoLocation"] = geo_location
    if date_begin is not None and date_end is not None:
        params["dateBegin"] = date_begin
        params["dateEnd"] = date_end
    return params


@router.get("/search")
async def search(
    q: Optional[str] = Query(None),
    departmentId: Optional[int] = Query(None),
    isHighlight: Optional[bool] = Query(None),
    isOnView: Optional[bool] = Query(None),
    hasImages: Optional[bool] = Query(None),
    medium: Optional[str] = Query(None),
    geoLocation: Optional[str] = Query(None),
    dateBegin: Optional[int] = Query(None),
    dateEnd: Optional[int] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
):
    params = _build_params(
        q, departmentId, isHighlight, isOnView, hasImages,
        medium, geoLocation, dateBegin, dateEnd,
    )
    try:
        result = await search_objects(params)
    except Exception as exc:
        raise HTTPException(status_code=502, detail=f"Met API error: {exc}")

    total = result.get("total", 0)
    all_ids: list[int] = result.get("objectIDs") or []

    start = (page - 1) * limit
    page_ids = all_ids[start : start + limit]
    artworks = await fetch_objects_batch(page_ids)

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "totalPages": math.ceil(total / limit) if total else 0,
        "artworks": artworks,
    }


@router.get("/highlights")
async def highlights(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    departmentId: Optional[int] = Query(None),
):
    params: dict = {"q": "a", "isHighlight": "true", "hasImages": "true"}
    if departmentId is not None:
        params["departmentId"] = departmentId

    try:
        result = await search_objects(params)
    except Exception as exc:
        raise HTTPException(status_code=502, detail=f"Met API error: {exc}")

    total = result.get("total", 0)
    all_ids: list[int] = result.get("objectIDs") or []

    start = (page - 1) * limit
    page_ids = all_ids[start : start + limit]
    artworks = await fetch_objects_batch(page_ids)

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "totalPages": math.ceil(total / limit) if total else 0,
        "artworks": artworks,
    }
