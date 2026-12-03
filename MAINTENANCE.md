# Maintenance mode

Enabled on both customer frontends. Original application code remains in src/bootstrap.tsx; customer data and authentication are preserved.

Reopen deliberately: set MAINTENANCE_ENABLED=false, remove maintenance-critical inline styles and the static maintenance content from index.html, restore a neutral loading shell, then rebuild and publish both frontends. Restore the public offline page and normal service worker activation behavior for the club app.

This is a visual maintenance gate, not encryption or a replacement for backend authorization. Existing older open clients may require one reload to receive the deployment.
