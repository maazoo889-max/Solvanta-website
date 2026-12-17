# SOLVANTA CONTRACTING L.L.C.

Use Node.js 22 or newer. Run `npm ci`, `npm run dev`, `npm run typecheck` and `npm run build` as needed. Run `npm run standalone` to rebuild the offline site in the parent folder.

## Content and release checks

- The English site uses the original logo on white and navy and light blue interface colours. Company details, division scopes, illustrative work packages and HSE priorities live in `src/app/data.ts`.
- Check the supplied scope and contact details against current company records before publication. The site makes no claims of certification or completed contracts. The AI-generated images and example scopes are illustrative. Replace them with approved photographs and references when available.
- The downloadable `public/company-profile.pdf` is a separate document. Update it when scopes or contact details change and rerun the offline export.
- The enquiry form prepares a draft on the visitor's device. Email opens the visitor's mail application. WhatsApp opens the recipient picker while `contact.whatsapp` is empty. For direct chat, set that field to the confirmed business WhatsApp number with country code and digits only.
