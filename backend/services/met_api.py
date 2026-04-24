import asyncio
import re
from typing import Optional
from urllib.parse import quote

from curl_cffi.requests import AsyncSession

MET_BASE = "https://collectionapi.metmuseum.org/public/collection/v1"


async def _get(path: str, params: dict | None = None) -> Optional[dict]:
    async with AsyncSession(impersonate="chrome") as session:
        r = await session.get(f"{MET_BASE}{path}", params=params, timeout=30)
    if r.status_code == 404:
        return None
    if not r.ok:
        r.raise_for_status()
    data = r.json()
    if isinstance(data, dict) and data.get("message") == "Not Found":
        return None
    return data


async def fetch_objects_batch(object_ids: list[int]) -> list[dict]:
    async with AsyncSession(impersonate="chrome") as session:
        async def fetch_one(oid: int) -> Optional[dict]:
            try:
                r = await session.get(f"{MET_BASE}/objects/{oid}", timeout=30)
                if r.status_code == 200:
                    data = r.json()
                    if isinstance(data, dict) and data.get("message") != "Not Found":
                        return data
            except Exception:
                pass
            return None

        results = await asyncio.gather(*[fetch_one(oid) for oid in object_ids])
    return [r for r in results if r is not None]


async def search_objects(params: dict) -> dict:
    result = await _get("/search", params)
    if result is None:
        raise RuntimeError("Met API search returned no data")
    return result


async def get_departments() -> dict:
    result = await _get("/departments")
    if result is None:
        raise RuntimeError("Met API departments returned no data")
    return result


async def get_object(object_id: int) -> Optional[dict]:
    return await _get(f"/objects/{object_id}")


_desc_cache: dict[str, str | None] = {}


async def get_wikidata_description(wikidata_url: str) -> Optional[str]:
    if wikidata_url in _desc_cache:
        return _desc_cache[wikidata_url]

    match = re.search(r'/(Q\d+)\s*$', wikidata_url.strip())
    if not match:
        _desc_cache[wikidata_url] = None
        return None

    q_id = match.group(1)

    try:
        async with AsyncSession(impersonate="chrome") as session:
            wd = await session.get(
                "https://www.wikidata.org/w/api.php",
                params={
                    "action": "wbgetentities",
                    "ids": q_id,
                    "props": "descriptions|sitelinks",
                    "sitefilter": "enwiki",
                    "languages": "en",
                    "format": "json",
                },
                timeout=10,
            )
            if not wd.ok:
                _desc_cache[wikidata_url] = None
                return None

            entity = wd.json().get("entities", {}).get(q_id, {})

            # Prefer Wikipedia extract (richer text)
            wiki_title = entity.get("sitelinks", {}).get("enwiki", {}).get("title")
            if wiki_title:
                wp = await session.get(
                    f"https://en.wikipedia.org/api/rest_v1/page/summary/{quote(wiki_title)}",
                    timeout=10,
                )
                if wp.ok:
                    extract = wp.json().get("extract")
                    if extract:
                        _desc_cache[wikidata_url] = extract
                        return extract

            # Fall back to Wikidata short description
            desc = entity.get("descriptions", {}).get("en", {}).get("value") or None
            _desc_cache[wikidata_url] = desc
            return desc

    except Exception:
        _desc_cache[wikidata_url] = None
        return None
