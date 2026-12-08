"""Configuration loader merging public defaults with optional local overrides."""
from __future__ import annotations

import copy
import json
from pathlib import Path
from typing import Any

PACKAGE_DIR = Path(__file__).resolve().parent
DEFAULT_CONFIG_PATH = PACKAGE_DIR / "config.example.json"


def _deep_merge(base: dict[str, Any], override: dict[str, Any]) -> dict[str, Any]:
    """Recursively merge override into base, extending unique list entries."""
    merged = copy.deepcopy(base)
    for key, value in override.items():
        if isinstance(value, dict) and isinstance(merged.get(key), dict):
            merged[key] = _deep_merge(merged[key], value)
        elif isinstance(value, list) and isinstance(merged.get(key), list):
            seen = list(merged[key])
            for item in value:
                if item not in seen:
                    seen.append(item)
            merged[key] = seen
        else:
            merged[key] = copy.deepcopy(value)
    return merged


def load_config(
    root_dir: Path | None = None,
    local_config_path: Path | None = None,
) -> dict[str, Any]:
    """Load config.example.json and merge gitignored harness.local.json if present."""
    config = json.loads(DEFAULT_CONFIG_PATH.read_text(encoding="utf-8"))
    resolved_root = Path(root_dir) if root_dir else PACKAGE_DIR.parent
    local_path = Path(local_config_path) if local_config_path else (resolved_root / "harness.local.json")
    if local_path.exists():
        local_data = json.loads(local_path.read_text(encoding="utf-8"))
        if isinstance(local_data, dict):
            config = _deep_merge(config, local_data)
    return config
