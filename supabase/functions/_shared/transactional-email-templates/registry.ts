import { template as applicationStarted } from './application-started.tsx'
import { template as applicationComplete } from './application-complete.tsx'
import { template as applicationLts } from './application-lts.tsx'
import { template as agreementSigned, ownerTemplate as agreementSignedOwner } from './agreement-signed.tsx'
import type { ComponentType } from 'npm:react@18.3.1'

export interface TemplateEntry {
  component: ComponentType<any>
  subject: string | ((data: Record<string, any>) => string)
  displayName?: string
  previewData?: Record<string, any>
  /** Fixed recipient — overrides caller-provided recipientEmail when set. */
  to?: string
}

/**
 * Template registry — maps template names to their React Email components.
 * Import and register new templates here after creating them in this directory.
 *
 * Example:
 *   import { template as welcomeTemplate } from './welcome.tsx'
 *   // then add to TEMPLATES: 'welcome': welcomeTemplate
 */
export const TEMPLATES: Record<string, TemplateEntry> = {
  'application-started': applicationStarted,
  'application-complete': applicationComplete,
  'application-lts': applicationLts,
  'agreement-signed': agreementSigned,
  'agreement-signed-owner': agreementSignedOwner,
  // Add templates here as they are created, e.g.:
  // 'welcome': welcomeTemplate,
}
