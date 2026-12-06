# FileVault — Docker image (v2.1.0)
# Build:  docker build -t filevault .
# Run:    docker run -p 8000:8000 -e FILEVAULT_JWT_SECRET=<long-random-secret> filevault
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    FILEVAULT_STORAGE=/data \
    FILEVAULT_ENV=production

# Non-root user — the app never runs as root in the container.
RUN groupadd -r filevault && useradd -r -g filevault -d /data filevault \
    && mkdir -p /data /app && chown filevault:filevault /data /app

WORKDIR /app

COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY backend/ ./backend/
COPY frontend/ ./frontend/

USER filevault
EXPOSE 8000

# The app answers /api/health — Docker restarts it if this fails.
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/api/health', timeout=4)"

# $PORT is set by Render / Fly / most hosts; defaults to 8000.
CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000} --app-dir backend"]
