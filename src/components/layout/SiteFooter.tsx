import { Logo } from '@/components/brand/Logo'
import { ContactSection } from '@/components/contact/ContactSection'
import { Container } from '@/components/ui/Container'
import { SITE_NAME } from '@/site'

const year = new Date().getFullYear()

export function SiteFooter() {
  return (
    <Container as="footer" className="pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <ContactSection />
      <p className="mt-6 flex items-center gap-2 text-caption text-ink-mute">
        <Logo className="size-5" />© {year} {SITE_NAME}
      </p>
    </Container>
  )
}
