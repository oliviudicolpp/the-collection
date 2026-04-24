from fastapi import APIRouter, HTTPException
from services.met_api import get_object, get_wikidata_description

router = APIRouter(tags=["Objects"])


@router.get("/objects/{object_id}")
async def object_detail(object_id: int):
    obj = await get_object(object_id)
    if obj is None:
        raise HTTPException(status_code=404, detail="Object not found")

    wikidata_url = obj.get("objectWikidata_URL")
    if wikidata_url:
        description = await get_wikidata_description(wikidata_url)
        if description:
            obj["description"] = description

    return obj
