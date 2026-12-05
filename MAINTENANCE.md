# Maintenance mode

Disabled. Customer and admin applications run normally from src/bootstrap.tsx. Database, authentication and all customer content are preserved.

To enable, set MAINTENANCE_ENABLED=true and add the maintenance static shell/critical styles to index.html, then build and publish both frontends.

To reopen, set the flag false and restore the neutral loading shell. The club offline page and worker cache must also use the normal application version.
