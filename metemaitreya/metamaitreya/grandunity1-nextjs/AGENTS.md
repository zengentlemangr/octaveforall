# AGENTS.md

This file provides guidance to agents when working with code in this repository.

## Project-Specific Rules (Non-Obvious)

### File Organization & Chunking
- **Chunking Principle**: Files must be as small as possible with minimal lines. Extend functionality through importable small files in correct folders/subfolders. The webapp itself should have no overflow/scroll needed - all content chunked based on viewport size.
- **Navigation**: Include buttons all around for next/previous/up/down/menu/back/list of content/home/etc

### Commands
- **Host-Spawn Prefix**: Always use `host-spawn` in front of commands (per .roorules)

### Contact Form Behavior
- **Auto-Generated Subject**: Subject field removed from UI but server auto-generates from: `{name} ({email}): {first_50_chars_of_message}...`
- **Email Notifications**: Sends both business notification and visitor confirmation emails

### Database Architecture
- **External Schema**: Drizzle schema located at `../drizzle/schema.ts` (outside app directory)
- **Connection**: Uses environment variables for PostgreSQL: DB_HOST, DB_USER, DB_PASSWORD, DB_NAME

### TypeScript Configuration
- **Custom Paths**: `@/*` maps to `./app/*` (non-standard for Next.js App Router)
- **Module Resolution**: Uses `bundler` resolution strategy

### Dual Server Architecture
- **Server Code Locations**: Logic exists in both `server/` (root) and `app/lib/server/` (app directory)
- **TRPC Setup**: Complex context and middleware setup with auth requirements