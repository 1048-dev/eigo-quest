# Phase 2 - file storage for PDFs
Prefer Supabase Storage (S3 compatible): create a private bucket "eigo-quest-files" and S3 access keys via CLI or Management API.
If S3 access keys cannot be created without the dashboard, add a "vercel-blob" storage driver (STORAGE_DRIVER=vercel-blob, using @vercel/blob and BLOB_READ_WRITE_TOKEN),
create a Vercel Blob store with the Vercel CLI and connect it to the project, with tests. Then generate the monthly workbooks (pip install -r worksheets/requirements.txt; npm run worksheets)
and upload them (npm run worksheets:upload) to the chosen storage.
