# Msee wa Boda website

A plain static website (HTML and CSS, a few lines of JavaScript). No build step, no frameworks, no analytics, no cookies, and no requests to other websites: the font is stored in `assets/fonts`, so visitors' data goes nowhere else.

The design source is the Figma file "Msee wa Boda — Website" (`PXxvlCivjcyaY9n18H93Uw`, page "Website").

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `sellers.html` | For sellers |
| `riders.html` | Ride with us |
| `privacy.html` | Privacy notice |

## Open it on your computer

Double-click `index.html`, or run a small local server from this folder:

```powershell
py -m http.server 8090 --directory C:\Users\Admin\msee-wa-boda-website
```

Then open http://localhost:8090.

## Before launch

1. **WhatsApp number.** Put the business number in `js/site.js` (`WHATSAPP_NUMBER`, for example `2547XXXXXXXX`). Until then, every "Book now" and "Join" button jumps to the footer.
2. **ODPC registration.** Register with the Office of the Data Protection Commissioner as both a data controller and a data processor (transport must register whatever its size). Then fill the yellow placeholders on `privacy.html`: company legal name, registration number, retention periods, data protection officer email, WhatsApp number, reply time and date. Have a lawyer review the notice.
3. **Claims to confirm or remove** (`sellers.html`): "Goods-in-transit cover" and "Regular sellers get better rates as their volume grows".
4. **Rider pay frequency** (`riders.html`): say how often riders are paid once it's decided (daily is a strong selling point).
5. **Deeptrack speed** (`riders.html`): "about 5 minutes" and "most riders verified within a day" must match real turnaround.
6. **Promises the service must keep**: "riders see the minimum" and "lose access when the job is done" need customer-number masking or similar in the WhatsApp setup.
7. **Photo.** `assets/rider-nairobi.*` is a Pexels stock photo (photo 30661400 by MC G'Zay, Pexels License, credit not required). Number plates and a phone number on the helmet are blurred, but the TIGER boxes are a real brand. Replace it with a photo of your own rider.
8. **Terms page.** The footer "Terms" link goes nowhere yet.
9. **Search engines.** Remove `<meta name="robots" content="noindex">` from all four pages when the site goes live.
10. **Hosting.** Temporarily on Vercel at https://msee-wa-boda-website.vercel.app (project msee-wa-boda-website, Deeptrack team; redeploy with `vercel deploy --prod` from this folder). Move to AWS (for example S3 + CloudFront with HTTPS) for the real launch.
