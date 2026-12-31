CREATE OR REPLACE FUNCTION public.match_documents(
  query_embedding vector,
  match_threshold double precision,
  match_count integer
)
RETURNS TABLE (
  id uuid,
  document_id uuid,
  content text,
  metadata jsonb,
  similarity double precision,
  title text
)
LANGUAGE sql
STABLE
AS $function$
  SELECT
    document_chunks.id,
    document_chunks.document_id,
    document_chunks.content,
    document_chunks.metadata,
    1 - (document_chunks.embedding <=> query_embedding) AS similarity,
    documents.title
  FROM public.document_chunks
  JOIN public.documents
    ON documents.id = document_chunks.document_id
  WHERE (
      auth.role() = 'service_role'
      OR (
        auth.uid() IS NOT NULL
        AND documents.uploaded_by = auth.uid()
      )
    )
    AND 1 - (document_chunks.embedding <=> query_embedding) > match_threshold
  ORDER BY document_chunks.embedding <=> query_embedding
  LIMIT match_count;
$function$;

REVOKE ALL
  ON FUNCTION public.match_documents(vector, double precision, integer)
  FROM PUBLIC, anon;

GRANT EXECUTE
  ON FUNCTION public.match_documents(vector, double precision, integer)
  TO authenticated, service_role;
