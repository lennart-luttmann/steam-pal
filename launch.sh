#!/usr/bin/env sh

set -x

cd "$(dirname -- "$0")" || exit 1

if [ ! -d ".venv" ]; then
    python3 -m venv .venv
fi

.venv/bin/python -m pip install -e .

exec .venv/bin/python -m uvicorn main:app --reload "$@"
