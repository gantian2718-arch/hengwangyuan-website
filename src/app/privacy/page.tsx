import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Inquiry Privacy Notice | Hengwangyuan',
  description:
    'How Hengwangyuan Stretch Products Factory handles business inquiry details, Formspree submissions, and browser session UTM campaign labels.',
  path: '/privacy',
});

export default function Privacy() {
  return (
    <article className="max-w-3xl mx-auto px-6 py-16 space-y-6 text-gray-700 leading-7">
      <h1 className="text-4xl font-bold text-gray-900">Inquiry privacy notice</h1>
      <p>
        Hengwangyuan Stretch Products Factory in Xingfu Town, Boxing County, Binzhou, Shandong, China uses the business
        contact details, destination, product requirements and messages you submit to respond, prepare quotations and
        follow up on orders.
      </p>
      <p>
        Our site is hosted on Vercel. Formspree processes website inquiries. Contacting us through WhatsApp or
        Instagram also involves Meta. These providers may process information outside your country. We do not ask for
        passwords or payment details through this form.
      </p>
      <p>
        We store campaign labels in your browser for the current tab session. These labels may accompany your inquiry
        or a prefilled WhatsApp message so we can evaluate our marketing. You can remove the reference before sending a
        WhatsApp message.
      </p>
      <p>
        We keep business correspondence as needed for follow-up, order fulfilment and legal obligations. To request
        access, correction, deletion or an end to marketing contact, write to{' '}
        <a className="underline" href="mailto:gantian2718@gmail.com">
          gantian2718@gmail.com
        </a>
        .
      </p>
    </article>
  );
}
