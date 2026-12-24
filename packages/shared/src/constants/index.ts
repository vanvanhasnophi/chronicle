/**
 * Chronicle Shared Constants
 *
 * Updated for Chronicle (v5): local-first, no server, no API prefixes.
 */

/** Default Astro dev server port */
export const ASTRO_DEV_PORT = 4321

/** Default Vite dev server port (manager) */
export const MANAGER_DEV_PORT = 5173

// ═══════════════════════════════════════════════════════════════
// Directory names
// ═══════════════════════════════════════════════════════════════

/** Data directory name (relative to repo root) */
export const DATA_DIR_NAME = 'data'

/** Subdirectories under data/ */
export const POSTS_DIR_NAME = 'posts'
export const ASSETS_DIR_NAME = 'assets'
export const COMMENTS_DIR_NAME = 'comments'
export const COMMENTS_PENDING_DIR_NAME = 'comments-pending'

/** Branding assets directory (avatars, favicons, backgrounds) */
export const BRANDING_DIR_NAME = 'branding'

/** Editor workspace directory (relative to repo root) */
export const CHRONICLE_DIR_NAME = '.chronicle'

// ═══════════════════════════════════════════════════════════════
// File names
// ═══════════════════════════════════════════════════════════════

/** Site rendering config */
export const SITE_CONFIG_FILE = 'site.yml'

/** Profile config */
export const PROFILE_FILE = 'profile.yml'

/** Friends config */
export const FRIENDS_FILE = 'plugins/friends/content.yml'

/** Post metadata index (auto-generated, JSON) */
export const POST_INDEX_FILE = 'index.json'

/** Post content file (in slug directory) */
export const POST_CONTENT_FILE = 'index.md'

/** Workspace config (program-written, JSON) */
export const WORKSPACE_FILE = 'workspace.json'

export const THUMB_SERVE_PATH = '/thumb'

// ═══════════════════════════════════════════════════════════════
// Values
// ═══════════════════════════════════════════════════════════════

/** Valid build granularities */
export const BUILD_GRANULARITIES = ['full', 'posts', 'index'] as const

/** Valid post statuses */
