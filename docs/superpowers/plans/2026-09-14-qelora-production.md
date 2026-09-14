# Qelora production deployment

Goal: Deploy qeloratrading.com without changing the existing kavirotrading.com site.
Approved: Company details and isolated deployment; Cloudflare routing to verified Gmail; Brevo SMTP; open crawler access. User confirms existing products can be sold. Payment integration follows later; preserve normal checkout steps without simulated success.

Architecture: Next.js with a dedicated runtime, directory and loopback port, routed by a separate Nginx virtual host. No changes to the old site's files, services or DNS. Credentials stay outside the repository. Personal identity data and EIN are excluded from public content.

- [x] Inventory server and capture old site configuration hash and HTTP status.
- [x] Inspect application and identify mock authentication, checkout, newsletter and contact form.
- [x] Configure Cloudflare email DNS and Brevo authentication; verify Gmail destination.
- [x] Update company identity, metadata, contact and about pages; remove fake telephone.
- [x] Preserve validated checkout form state across steps; disable final payment until provider exists; remove fake authentication and submissions.
- [x] Build and test locally, deploy a dedicated release and service with limited resources.
- [x] Add only qelora Nginx configuration and certificate, test then gracefully reload.
- [x] Verify public pages, crawler access, DNS, routing, and unchanged old site.
- [x] Deliver configuration list and Gmail SMTP instructions with remaining payment integration work.

Old Nginx config SHA256: 2402845944e67fe93a0074f92a4962d9b3a2d45c60a88dc99ea137d7c5acbc76.
Old service: 127.0.0.1:8091. Old HTTPS baseline: HTTP 200, ETag 6aa3f37f-d81e.
