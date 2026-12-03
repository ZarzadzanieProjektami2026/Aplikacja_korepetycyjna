from fastapi import FastAPI

app = FastAPI(title="Aplikacja korepetycyjna API")


@app.get("/")
def read_root() -> dict[str, str]:
    return {"message": "Backend działa"}


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}