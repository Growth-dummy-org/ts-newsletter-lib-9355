// TypeScript newsletter utility library (build variant 4)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-newsletter-token-123'

export interface NewsletterOptions {
  name: string
  priority?: any // 'any' weakens typing (smell)
}

export function createNewsletter(opts: NewsletterOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
