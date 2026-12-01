#!/usr/bin/env bash
set -uo pipefail

hook_dir="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd -P)" || exit 2
exec node "$hook_dir/agent-project-hook.mjs" "$1"
