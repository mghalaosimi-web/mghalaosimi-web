import { permanentRedirect } from 'next/navigation';

/**
 * The public credentials archive has one canonical URL: /credentials.
 * Keep /certificates as a permanent legacy entry point while certificate
 * detail pages remain addressable under /certificates/[slug].
 */
export default function CertificatesArchiveRedirect(): never {
  permanentRedirect('/credentials');
}
