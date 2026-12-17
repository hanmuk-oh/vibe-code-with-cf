# 4 · Tunnel to a private server at home

**Goal:** reach a service running in your house (NAS, Home Assistant, Jellyfin, a dev box, SSH…)
at `https://something.yourdomain.com`, **without opening router ports or exposing your home IP**,
and with a **login screen** in front of it.
**You learn:** Cloudflare Tunnel (`cloudflared`), quick tunnels, named tunnels, ingress rules,
Cloudflare Access (Zero Trust), SSH over a tunnel.

![You reach Cloudflare, log in with Access, and traffic goes through a tunnel that cloudflared opened from home. No open router ports](images/tunnel.svg)

`cloudflared` makes **outbound** connections to Cloudflare, so nothing listens on your public IP.

**You need:** a machine at home that stays on (Raspberry Pi, NAS, mini PC, Docker host…).
Part A needs nothing else. Parts B–D need **your own domain**: see below.

### Do I have to buy a domain?

**Not to try it.** Part A works with **no domain and no Cloudflare account**. You get a free
temporary address like `https://some-random-words.trycloudflare.com`.

| You want… | Domain needed? |
|-----------|----------------|
| Websites, apps, MCP servers (tutorials 1–3b) | **No.** They live at `<name>.<you>.workers.dev` for free |
| Show a home service to someone for an afternoon (Part A) | **No.** Free `trycloudflare.com` address that changes every time |
| A **permanent** address for a home service, with a login (Parts B–D) | **Yes.** Cloudflare doesn't give out free domains |

**Cheapest sensible way to buy one:** in the Cloudflare dashboard → **Domain Registration →
Register Domains**. Cloudflare sells at cost (no markup, same price every year) and the domain is
ready to use immediately. Prices change, so check the search page.

| Pick | About (per year, Dec 2026) | Good for |
|------|----------------------------|----------|
| `.com` | $11 | Something you'll keep. Everyone recognises it |
| `.uk`, `.us`, `.fyi` | $5–7 | Cheapest that stay cheap every year |
| `.xyz` | $13.50 on Cloudflare | Not actually cheaper on Cloudflare. Elsewhere it's ~$2 the first year but $14–26 after |

> ⚠️ Watch out for "first year $1–5" deals (`.online`, `.site`, `.store`, `.xyz` elsewhere): they often
> renew at $15–40. Domains renew automatically and payments aren't refundable. A domain bought at
> another shop works too, but you must point its *nameservers* to Cloudflare (minutes, up to 24 h).

> **Which computer?** A tunnel works only while the computer running `cloudflared` is on. Practise on
> your own PC (Part A). For the permanent setup (Part B), install `cloudflared` on the always-on
> machine: that can be a Windows PC that never sleeps, a Raspberry Pi, a NAS, or a Docker host.

---

## Part A: Quick tunnel (2 minutes, no account, no domain)

Start your tutorial-1 website locally: **Terminal → Run Task… → ▶ Run a project locally** →
`01-website`. Note the port it prints (usually `http://localhost:3000`).

Open a **second terminal** (click the **+** at the top-right of the terminal panel) and run:

```powershell
cloudflared tunnel --url http://localhost:3000
```

(or `cf tunnels quick-start http://localhost:3000`)

Open the `https://<random-words>.trycloudflare.com` URL it prints. That's your laptop, on the internet. 🤯
Ctrl+C kills it.

**Only let specific people in** (needs `cloudflared` ≥ 2026.9.2):

```powershell
cloudflared tunnel --url http://localhost:3000 --allowed-mail you@example.com
```

Visitors get an email PIN before they see anything. Without `--allowed-mail`, **anyone who has the
link can open it**, so only use the plain version for harmless things like your tutorial website.

Quick tunnels are for demos: the address **changes every time** you start it, it stops when you press
Ctrl+C or the computer sleeps, and there's no uptime guarantee. For something permanent, continue
to Part B (needs a domain, see above).

> Home Assistant via a quick tunnel: the website works, but the Home Assistant **phone app** can't do
> the email-PIN login. For the app, use the permanent setup.

> Sharing a `cf dev` server this way? Vite blocks unknown hostnames. Add the trycloudflare hostname to
> `server.allowedHosts` in `vite.config.ts`.

---

## Part B: Permanent tunnel with your domain (recommended: dashboard-managed)

Cloudflare recommends **remotely-managed** tunnels: config lives in Cloudflare, and the home box only
needs a token.

### B1. Create the tunnel

Dashboard → **Networking → Tunnels** (also reachable via **Zero Trust → Networks → Connectors**) →
**Create a tunnel** → type **Cloudflared** → name it `home`.

### B2. Install the connector on the home box

The dashboard shows a ready-made command containing your **token**. Pick the home machine's OS and copy it.

**Windows home machine:** open the Start menu, type **Terminal**, **right-click → Run as administrator**, then:

```powershell
cloudflared.exe service install <TUNNEL_TOKEN>
```

This installs a Windows service that starts automatically with the PC, even before anyone logs in.

**Linux / Raspberry Pi:**

```sh
sudo cloudflared service install <TUNNEL_TOKEN>
```

**Docker** (NAS etc.): see [`projects/04-tunnel/docker-compose.example.yml`](../projects/04-tunnel/docker-compose.example.yml), or:

```sh
docker run -d --restart unless-stopped --name cloudflared cloudflare/cloudflared:latest tunnel --no-autoupdate run --token <TUNNEL_TOKEN>
```

The tunnel shows **HEALTHY** in the dashboard within a few seconds.

> 🔑 The token *is* the tunnel. Anyone who has it can run your tunnel. Keep it out of git, chats, and screenshots.

### B3. Publish a service (route)

In the tunnel → **Published application routes** → **Add**:

| Field | Example |
|-------|---------|
| Subdomain / Domain | `ha` . `yourdomain.com` |
| Service type / URL | `HTTP` · `localhost:8123` (Home Assistant) |

Cloudflare creates the DNS record automatically. Open `https://ha.yourdomain.com`. ✅

Add one route per service. Common ports: Home Assistant `8123`, Jellyfin `8096`, Plex `32400`,
Portainer `9443` (HTTPS, set **No TLS Verify** under TLS settings for self-signed certs),
Synology DSM `5000`.

> Docker tip: if `cloudflared` runs in Docker, `localhost` means *the container*. Use the
> service's container name on a shared Docker network (e.g. `http://homeassistant:8123`) or the host's LAN IP.

---

## Part C: Put a login in front (Cloudflare Access) ⚠️ do this

Without this, anyone on the internet can reach your service's own login page (and its bugs).

1. **Zero Trust** dashboard → **Access → Applications → Add an application → Self-hosted**.
2. Application domain: `ha.yourdomain.com` (repeat for each, or use `*.yourdomain.com`).
3. Add a **policy**: Action **Allow**, Include → **Emails** → your email (and family's).
4. Login method: **One-time PIN** works out of the box. You can add Google/GitHub later.
5. Save, then open the URL in a private window. You should get Cloudflare's login page first.

The free Zero Trust plan covers up to 50 users. The first time you open **Zero Trust**, Cloudflare asks
you to pick a plan: choose **Free**. It asks for a payment card even then, but you **won't be charged**
on the Free plan. (No card? Use the capstone's Road A instead, which needs neither Zero Trust nor a domain.)

> Mobile apps (e.g. the Home Assistant app) can't do the browser login. Options: a separate
> hostname with a **Service Token** or **Bypass** policy scoped narrowly, or use the WARP client.
> Ask your agent: *"Using cloudflare-docs MCP, how do I let the Home Assistant mobile app through
> Cloudflare Access safely?"*

---

## Part D: SSH to your home box from anywhere

Add a route in the tunnel: `ssh.yourdomain.com` → type **SSH** → `localhost:22`, and protect it with
an Access application (Part C).

On your laptop (with `cloudflared` installed), add this to your SSH config file:
`C:\Users\<you>\.ssh\config` on Windows (create it if missing; no file extension), `~/.ssh/config` on Mac/Linux.

```
Host home
  HostName ssh.yourdomain.com
  User <your-user>
  ProxyCommand cloudflared access ssh --hostname %h
```

> Windows: if SSH says it can't find `cloudflared`, replace it with the full path. Find it with
> `where.exe cloudflared`, and put the path in quotes if it contains spaces.

Then `ssh home`. A browser opens for the Access login, then you're in. No port 22 open on your router.

---

## Part E (optional): Do it all from the terminal

Prefer config files you can commit? Two ways:

**With `cf` (remotely-managed, scriptable):**

```sh
cf tunnels config update <TUNNEL_ID> --tunnel-config-ingress '[{"hostname":"ha.yourdomain.com","service":"http://localhost:8123"},{"service":"http_status:404"}]'
cf dns records create --zone yourdomain.com --body '{"type":"CNAME","name":"ha","content":"<TUNNEL_ID>.cfargotunnel.com","proxied":true}'
cf tunnels run --token <TUNNEL_TOKEN>
```

> JSON inside commands is fiddly on Windows (quotes get mangled). Easiest: ask your AI to run these
> for you, using `--dry-run` first.

**Locally-managed with `cloudflared` + a YAML file** (see
[`projects/04-tunnel/config.example.yml`](../projects/04-tunnel/config.example.yml)):

```sh
cloudflared tunnel login                         # downloads cert.pem for your zone
cloudflared tunnel create home                   # writes ~/.cloudflared/<UUID>.json
cloudflared tunnel route dns home ha.yourdomain.com
cloudflared tunnel --config ~/.cloudflared/config.yml run home
```

On Windows, `~/.cloudflared` is `C:\Users\<you>\.cloudflared`. To start it on boot, see
[Run as a service](https://developers.cloudflare.com/tunnel/features/locally-managed-tunnels/as-a-service/).
This part is for the curious. Part B is simpler and recommended.

Use the agent for this, e.g.:

> 💬 Using projects/04-tunnel/config.example.yml as a template, write my ~/.cloudflared/config.yml for
> these services: [list them here]. Include a catch-all 404. Explain each ingress rule. Don't run anything.

---

## ✅ Checkpoint

- [ ] Quick tunnel worked (Part A)
- [ ] `https://<service>.yourdomain.com` reaches a home service (Part B)
- [ ] It asks for login first (Part C)
- [ ] *(optional)* `ssh home` works (Part D)

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| Error **1033** | Tunnel isn't running. Windows: **Services** app → *Cloudflared agent* → Start. Linux: `systemctl status cloudflared`. Docker: container logs |
| Error **1016** | DNS points at a tunnel that is gone. Delete/fix the CNAME |
| **502 Bad Gateway** | `cloudflared` is up but can't reach the service. Wrong port, wrong host (Docker!), or HTTPS vs HTTP |
| Redirect loops / "too many redirects" | Service forces HTTPS itself. Point the route at its HTTPS port + **No TLS Verify**, or turn off its redirect |
| Home Assistant `400 Bad Request` | Add `use_x_forwarded_for: true` + `trusted_proxies` (the cloudflared IP) to HA's `http:` config |

Next → [5 · Where to go next](05-next-steps.md) · or jump to the finale: [7 · Capstone: ChatGPT talks to your home server](07-capstone-home-ai.md)
