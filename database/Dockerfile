FROM postgres:16-alpine

LABEL maintainer="CyberNews Team"
LABEL description="CyberNews PostgreSQL database"

# Copy initialization scripts
COPY init.sql /docker-entrypoint-initdb.d/01-init.sql

# Postgres config tuning for the app workload
ENV POSTGRES_DB=cybernews
ENV POSTGRES_USER=postgres
ENV POSTGRES_PASSWORD=postgres

EXPOSE 5432

HEALTHCHECK --interval=10s --timeout=5s --start-period=20s --retries=5 \
  CMD pg_isready -U postgres -d cybernews || exit 1
