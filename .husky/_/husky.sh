#!/bin/sh
# Husky standard shell wrapper
# This file is a template for the Husky Git hooks manager
# Provides common utilities for hook scripts

# Exit on first error
set -e

# Get the directory where this script is located
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
HUSKY_DIR="$(dirname "$SCRIPT_DIR")"
REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || echo "")"

# ============================================================================
# Color and formatting utilities
# ============================================================================

# Define color codes for consistent output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
MAGENTA='\033[0;35m'
NC='\033[0m' # No Color
BOLD='\033[1m'

# Print colored output
echo_error() {
    printf "${RED}✗ $1${NC}\n" >&2
}

echo_success() {
    printf "${GREEN}✓ $1${NC}\n"
}

echo_warning() {
    printf "${YELLOW}⚠ $1${NC}\n"
}

echo_info() {
    printf "${BLUE}ℹ $1${NC}\n"
}

echo_section() {
    printf "\n${BOLD}${CYAN}→ $1${NC}\n"
}

# ============================================================================
# Git utilities
# ============================================================================

# Get all staged files
get_staged_files() {
    git diff --cached --name-only --diff-filter=ACM 2>/dev/null || echo ""
}

# Get unstaged changes
get_unstaged_files() {
    git diff --name-only --diff-filter=ACM 2>/dev/null || echo ""
}

# Check if a file matches a pattern
file_matches() {
    local file="$1"
    local pattern="$2"
    echo "$file" | grep -qE "$pattern"
}

# Filter files by pattern
filter_files_by_pattern() {
    local files="$1"
    local pattern="$2"
    echo "$files" | grep -E "$pattern" || echo ""
}

# ============================================================================
# Validation utilities
# ============================================================================

# Check if a file exists and is readable
require_file() {
    local file="$1"
    local description="$2"
    
    if [ ! -f "$file" ]; then
        echo_error "$description file not found: $file"
        return 1
    fi
    return 0
}

# Check if a command exists
require_command() {
    local cmd="$1"
    local description="$2"
    
    if ! command -v "$cmd" &> /dev/null; then
        echo_warning "$description ($cmd) not found - skipping check"
        return 1
    fi
    return 0
}

# ============================================================================
# Commit discipline utilities
# ============================================================================

# Extract commit message prefix
get_commit_prefix() {
    local msg="$1"
    if echo "$msg" | grep -qE '^\[(spec|test|impl|fix|refactor|explore|docs|chore)\]'; then
        echo "$msg" | grep -oE '^\[([a-z]+)\]' | tr -d '[]'
    else
        echo ""
    fi
}

# Validate prefix against allowed list
validate_commit_prefix() {
    local prefix="$1"
    local allowed="$2"
    
    echo "$allowed" | grep -qE "(^|,)$prefix(,|$)"
}

# ============================================================================
# File type checking
# ============================================================================

# Check if file is a test file
is_test_file() {
    local file="$1"
    echo "$file" | grep -qE '\.(test|spec)\.(ts|tsx|js|jsx|py)$'
}

# Check if file is a spec file
is_spec_file() {
    local file="$1"
    echo "$file" | grep -qE '(docs/specs/|\.md$)'
}

# Check if file is implementation
is_impl_file() {
    local file="$1"
    ! is_test_file "$file" && ! is_spec_file "$file" && [ -n "$file" ]
}

# ============================================================================
# Cleanup and exit
# ============================================================================

cleanup_on_exit() {
    # Remove any temporary files created during hook execution
    # Add cleanup commands here if needed
    :
}

# Register cleanup to run on exit
trap cleanup_on_exit EXIT

# ============================================================================
# Load environment variables if .env.local exists
# ============================================================================

if [ -f "$REPO_ROOT/.env.local" ]; then
    # shellcheck disable=SC2046
    export $(grep -v '^#' "$REPO_ROOT/.env.local" | xargs)
fi

# ============================================================================
# Make this script sourceable for other hooks
# ============================================================================

export SCRIPT_DIR HUSKY_DIR REPO_ROOT
export RED GREEN YELLOW BLUE CYAN MAGENTA NC BOLD
