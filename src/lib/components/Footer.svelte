<script lang="ts">
  import { browser } from '$app/environment'
  import { page } from '$app/state'
  import {CONTACT_EMAIL, COMPANY_NAME, COMPANY_UIC, SOCIAL_LINKS as SOCIAL_URLS} from '$lib/utilities/constants'
  import { buildAppUrl } from '$lib/utilities/app-url'
  import { ALTERNATIVES, alternativePath } from '$lib/competitors'
  import { icons } from '$lib/icons'

  interface Props {
    minimal?: boolean
  }

  let { minimal = false }: Props = $props()

  // Forward incoming UTM params through the marketing-site -> app hop (SSR-safe:
  // searchParams is only read in the browser; prerender gets the default).
  const appUrl = $derived(buildAppUrl(browser ? page.url.searchParams : undefined))

  interface FooterLink {
    label: string
    href: string
    external?: boolean
  }

  interface FooterColumn {
    title: string
    links: FooterLink[]
  }

  const COLUMNS: FooterColumn[] = $derived([
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '/#how-it-works' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Get Started', href: appUrl }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/#about' },
        { label: 'Mission', href: '/#why' },
        { label: 'Blog', href: '/blog' }
        // { label: 'Careers', href: '#' }
      ]
    },
    {
      title: 'Compare',
      links: [
        { label: 'All alternatives', href: '/alternatives' },
        ...ALTERNATIVES.map((entry) => ({
          label: `${entry.name} alternative`,
          href: alternativePath(entry)
        }))
      ]
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy', external: true },
        { label: 'Terms of Service', href: '/terms', external: true },
        { label: 'Cookie Policy', href: '/privacy#cookies', external: true },
        { label: 'Security', href: '/security', external: true },
        { label: 'Your California Privacy Rights', href: '/privacy#california', external: true }
      ]
    },
    {
      title: 'Support',
      links: [
        { label: 'Contact', href: `mailto:${CONTACT_EMAIL}` },
        { label: 'GDPR', href: '/privacy#your-rights', external: true }
        // { label: 'FAQ', href: '#' }
      ]
    }
  ])

  const SOCIAL_LINKS = [
    { label: 'X (Twitter)', href: SOCIAL_URLS.x, icon: icons.twitter },
    { label: 'LinkedIn', href: SOCIAL_URLS.linkedin, icon: icons.linkedin },
    { label: 'Facebook', href: SOCIAL_URLS.facebook, icon: icons.facebook },
    { label: 'Instagram', href: SOCIAL_URLS.instagram, icon: icons.instagram }
  ] as const
</script>

<footer class="bg-(--color-bg-secondary) border-t border-(--color-border)">
  <div class="px-4 sm:px-6 lg:px-8">
    {#if !minimal}
      <div class="mx-auto max-w-7xl pt-12 lg:pt-16">
        <!-- Footer columns -->
        <div class="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
          {#each COLUMNS as column (column.title)}
            <div>
              <h3 class="text-sm font-semibold text-(--color-text) uppercase tracking-wider">
                {column.title}
              </h3>
              <ul class="mt-4 space-y-3">
                {#each column.links as link (link.label)}
                  <li>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      class="text-sm text-(--color-text-secondary) hover:text-(--color-text) transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                {/each}
              </ul>
            </div>
          {/each}
        </div>
      </div>
    {/if}

    <!-- Brand + Social row -->
    <div class="mx-auto max-w-7xl" class:pt-12={!minimal} class:pt-6={minimal}>
      <div class="flex items-center justify-between flex-wrap gap-4">
        <div class="flex items-center gap-2">
          <span class="inline-block h-5 [&>svg]:h-full [&>svg]:w-auto" aria-hidden="true">{@html icons.logoMark}</span>
          <span class="text-sm font-semibold text-(--color-text)">Email Unsubscriber</span>
        </div>
        <div class="flex items-center gap-6">
          {#each SOCIAL_LINKS as social (social.label)}
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              class="text-(--color-text-secondary) hover:text-(--color-text) transition-colors"
            >
              <span class="inline-block w-5 h-5 [&>svg]:w-full [&>svg]:h-full">{@html social.icon}</span>
            </a>
          {/each}
        </div>
      </div>
    </div>
  </div>

  <!-- Full-width divider -->
  <div class="mt-4 border-t border-(--color-border)"></div>

  <!-- Copyright bar -->
  <div class="px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-7xl pt-3 pb-4 text-center">
    <p class="text-xs text-(--color-text-secondary)">
      Email Unsubscriber&trade; is a product of {COMPANY_NAME}
    </p>
    <p class="text-xs text-(--color-text-secondary)">
      Reg. No. {COMPANY_UIC} &middot; &copy; {new Date().getFullYear()} All rights reserved
    </p>
    </div>
  </div>
</footer>
