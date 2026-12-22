# tanetsd-site

A ready static portfolio site. There is no build step.

## Hosting

- Serve the repository root as is.
- The site must live at the root of the domain, not in a subfolder.
- Address: https://tanetsd.shintio.space
- HTTPS is required.
- Do not block AI crawlers or search bots in the hosting or CDN settings.

## Docker

Run `docker compose up --build -d` to start Nginx. Point the HTTPS reverse proxy at `portfolio:80` on the Compose network.

For a local preview, run `docker compose run --rm -p 127.0.0.1:8080:80 portfolio` after building the image with `docker compose build`, then open `http://localhost:8080`.
