from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional
from app.database import get_db
from app.models.db_models import CandidateResume
from app.services.vector_store import vector_store
from app.core.deps import get_device_id, scope_query_by_device

router = APIRouter(prefix="/search", tags=["Search"])

@router.get("/")
def search_candidates(
    q: str = Query(..., description="Natural language search query e.g. 'FastAPI developers with Docker'"),
    db: Session = Depends(get_db),
    device_id: Optional[str] = Depends(get_device_id),
):
    """Semantic vector search across candidate resumes."""
    query = scope_query_by_device(db.query(CandidateResume), CandidateResume, device_id)
    candidates = query.all()
    if not candidates:
        return {"query": q, "results": []}

    results = []
    for cand in candidates:
        sim = vector_store.compute_similarity(q, cand.sanitized_text or cand.raw_text)
        if sim >= 25.0:  # Threshold for search relevance
            results.append({
                "candidate_id": cand.id,
                "candidate_name": cand.candidate_name,
                "file_name": cand.file_name,
                "relevance_score": sim,
                "summary": f"Matched capabilities for query '{q}' with {sim}% semantic relevance.",
                "capabilities": cand.parsed_profile.get("capabilities", []) if cand.parsed_profile else []
            })

    results.sort(key=lambda x: x["relevance_score"], reverse=True)
    return {"query": q, "total_matches": len(results), "results": results}
