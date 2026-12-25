import site from '../config/site.config.json'
import content from '../config/content.config.json'

export { site, content }

export type SiteConfig = typeof site
export type ContentConfig = typeof content
