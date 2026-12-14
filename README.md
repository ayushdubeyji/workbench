# Smart Workbench Hub

![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-WAL_Mode-003B57?logo=sqlite&logoColor=white)
![ESP32](https://img.shields.io/badge/ESP32--S3%20%2F%20P4-Edge_Nodes-E7352C?logo=espressif&logoColor=white)
![MCP](https://img.shields.io/badge/MCP-JSON--RPC_2.0-111827)

An AI-powered electronics workbench hub built on FastAPI, SQLite (WAL), and WebSockets that bridges ESP32-S3/ESP32-P4 voice nodes, a Raspberry Pi 4B+ kiosk, a 2.8" SPI soldering station display, and MCP-compatible desktop AI agents.

---

## Demo

<!-- TODO: Add demo.gif or hardware photo here -->

---

## System Architecture

```mermaid
flowchart LR
    subgraph Edge["Hardware Edge Nodes"]
        S3["ESP32-S3 (INMP441, MAX98357A, GC9A01, Encoder)"]
        P4["ESP32-P4 (ES8311/ES7210, MIPI-DSI)"]
        PI["Raspberry Pi 4B+ Kiosk & 2.8in SPI TFT"]
    end

    subgraph Ingress["Network Ingress"]
        CF["Cloudflare Tunnel (cloudflared)"]
        NG["Nginx Reverse Proxy (:80)"]
    end

    subgraph Hub["Smart Workbench Hub (:8000)"]
        API["FastAPI + WebSockets (/ws/xiaozhi, /ws/kiosk)"]
        MCP["MCP JSON-RPC 2.0 Server (/mcp, /api/mcp)"]
        LLM["Dual-Tier LLM Router (Groq Primary + Gemini Fallback)"]
        DB["SQLite (workbench.db, WAL Mode)"]
        AIO["Adafruit IO Telemetry & Relay Bridge"]
    end

    subgraph Agents["External & Backup"]
        CD["Claude Desktop / OpenClaw (:18789)"]
        GD["gdrive_sync.py (sqlite3 .backup + rclone)"]
    end

    S3 <-->|"Opus 16kHz/60ms + JSON"| API
    P4 <-->|"Opus 16kHz/60ms + JSON"| API
    PI <-->|"JSON Broadcast"| API
    CF --> NG --> API
    CD <-->|"JSON-RPC 2.0"| MCP
    API --> LLM
    API <--> DB
    API <--> AIO
    DB --> GD
```

### Key Engineering Decisions
- **Dual-Display Response Splitting**: `parse_dual_display_sections()` splits every LLM response into a compact `320x240` soldering-iron view (`### [SOLDERING STATION - 2.8" SPI]`) and a full-detail kiosk view (`### [FULL KIOSK - RICHARD FEYNMAN]`), broadcasting both over `/ws/kiosk` and `/api/soldering/state`.
- **Latency-First LLM Routing with Fallback**: `route_llm_intent()` prioritizes Groq (`qwen/qwen3.8-27b`, `openai/gpt-oss-20b`, Whisper for STT) for sub-second bench responsiveness and falls back to Google Gemini (`gemini-3.6-flash`, `gemini-flash-latest`) on failure.
- **Concurrent-Safe Local Persistence**: `workbench.db` runs in SQLite `WAL` mode (`timeout=10.0`) so multi-worker Uvicorn (`--workers 2`), MCP tool calls, and `gdrive_sync.py` snapshots (`sqlite3 .backup`) do not lock each other.
- **Native MCP JSON-RPC 2.0 Endpoint**: Exposes 9 bench tools (`display_on_desk`, `get_kiosk_state`, `log_note`, `get_logs`, `manage_inventory`, `manage_projects`, `route_llm_prompt`, `get_system_status`, `xiaozhi_send_command`) directly over HTTP `POST /mcp` and `/api/mcp`.

---

## Hardware & Tech Stack

### Hardware Components

| Component | Role | Interface / Notes |
|:---|:---|:---|
| **ESP32-S3 (Waveshare Zero / MaTouch 3.16)** | Handheld voice node (`s3_handheld`) | Wi-Fi WebSocket (`/ws/xiaozhi`), Opus 16kHz/60ms |
| **ESP32-P4 (EV-Board / Wi-Fi 6 Pico)** | Secondary kiosk & audio node (`p4_pico`) | ES8311/ES7210 I2C+I2S, MIPI-DSI (`esp_lcd_mipi_dsi`), GT911 |
| **INMP441 Microphone** | Voice capture on ESP32-S3 | I2S (3.3V only, 0.1uF decoupling cap) |
| **MAX98357A / PCM5102A DAC** | Speaker TTS playback on ESP32-S3 | I2S (5V/3.3V) |
| **GC9A01 Round LCD** | Status & avatar display on ESP32-S3 | SPI (RST/BLK tied to 3.3V, CS tied to GND) |
| **Rotary Encoder** | UI navigation dial on ESP32-S3 | GPIO quadrature + active-LOW pushbutton |
| **Raspberry Pi 4B+** | Main benchtop kiosk (`pi4_kiosk`) | Chromium kiosk (`/kiosk`) + SPI host |
| **2.8" SPI TFT (ILI9341 / ST7789)** | Dedicated soldering station view (`320x240`) | SPI0 on Pi 4B+ (`luma.lcd`) or ESP32-S3/P4 SPI |
| **Bench Sensors & Dual Relays** | Environmental safety & tool power | Adafruit IO feeds (`radar-presence`, `dht-temperature`, `dht-humidity`, `gas-level`, `fire-alert`, `noise-alert`, `bmp-pressure`, `relay-1-state`, `relay-2-state`) |

### Software Stack
- **Backend**: Python, FastAPI, Uvicorn (`127.0.0.1:8000`, 2 workers), `httpx`, Pydantic, `python-dotenv`
- **Database & Storage**: SQLite (`workbench.db`, WAL mode), Markdown lab notebook (`notes/workbench_log.md`)
- **AI & Voice**: Groq API (`qwen/qwen3.8-27b`, `openai/gpt-oss-20b`, `groq/compound-mini`, Whisper STT), Google Gemini (`gemini-3.6-flash`, `gemini-flash-latest`), chunked RAG (`knowledge_base` table)
- **Frontend**: Vanilla HTML/CSS/JS (`static/`), `marked.min.js`, `msgpack.min.js`, `anime.min.js`, `aos`, `lucide`
- **Infrastructure & Backups**: Nginx reverse proxy (`:80`), `systemd` (`workbench-hub.service`), Cloudflare Tunnel (`cloudflared`), `gdrive_sync.py` (`sqlite3 .backup` + `tar` + `rclone`, 7-day retention)

---

## Key Features

- **Bidirectional Xiaozhi Audio & Persona Engine**: `/ws/xiaozhi` negotiates Opus (`16000 Hz`, 1 channel, `60 ms` frames), loads per-device Feynman personas from `personas.json` (`pi4_kiosk`, `p4_pico`, `s3_handheld`, `default`), supports English/Hindi switching, and dispatches TTS events.
- **Dual-Screen Bench Synchronization**: `/ws/kiosk` maintains persistent WebSocket connections with 20s heartbeat pings, replaying the latest `kiosk_history` payload on connect and updating both the main kiosk HUD (`/kiosk`) and the 2.8" soldering display (`/soldering-view`).
- **Context Compaction & RAG**: `compact_conversation_if_needed()` summarizes older turns once history exceeds 12 messages into `conversation_summaries`, while `/api/training/upload` chunks uploaded documents into `knowledge_base` for `/api/chat` and `/api/bio-chat`.
- **Inventory, Lab Logs & Project BOMs**: Full CRUD for bench components (`/api/inventory`), timestamped lab notes exported to `notes/workbench_log.md` (`/api/logs`), and hardware build BOM tracking (`/api/projects`).
- **Workstation Telemetry & Relay Control**: Polls Adafruit IO feeds with a 3-second TTL cache (`/api/workstation/telemetry`) and toggles Relay 1 (Soldering Iron) and Relay 2 (Glue Gun) via `/api/workstation/relay/{relay_id}/toggle`.

---

## Project Structure

```text
workbench_remote_cache/
├── main.py                      # FastAPI app, WebSockets, MCP server, LLM router, REST APIs
├── gdrive_sync.py               # SQLite safe snapshot (.backup), tar archive, rclone Google Drive sync
├── init_db.sql                  # Core SQLite schema (inventory, logs, kiosk_history, WAL mode)
├── personas.json                # Per-device Richard Feynman personas & TTS voices
├── workbench-hub.service        # systemd unit (uvicorn main:app --host 127.0.0.1 --port 8000 --workers 2)
├── workbench.nginx              # Nginx reverse proxy (:80 -> 127.0.0.1:8000) with WebSocket upgrade
├── SYSTEM_GUIDE.md              # Xiaozhi protocol, ESP32 pinouts, MCP, Cloudflare Tunnel, OpenClaw docs
├── SOLDERING_DISPLAY_WIRING.md  # 2.8" SPI TFT (ILI9341/ST7789) wiring for Pi 4B+ and ESP32-S3/P4
├── notes/
│   └── workbench_log.md         # Append-only Markdown export of lab readings & notes
├── backups/                     # Local SQLite snapshots & tar.gz archives (7-day retention)
└── static/                      # Web dashboard, /kiosk, /soldering-view, /bio, /playground, /brainstorm, /resume
```

---

## Getting Started

### Prerequisites
- Python 3.10+
- `sqlite3`, `nginx`, `cloudflared`, and `rclone` (for production deployment and Google Drive backups)

### Clone & Install
```bash
git clone https://github.com/ayushdubeyji/workbench.git
cd workbench
python -m venv venv
source venv/bin/activate
pip install fastapi uvicorn httpx pydantic python-dotenv groq google-generativeai python-multipart
```

> **Note:** `requirements.txt` and `.env.example` are not yet committed in this repository; install the packages above directly and create `.env` manually.

### Environment Variables (`.env`)
Create a `.env` file in the project root (excluded by `.gitignore`):
```ini
GROQ_API_KEY=your_groq_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
CLOUDFLARE_TUNNEL_ID=your_tunnel_id_here
CLOUDFLARE_DOMAIN=workbench.ayushdubey.tech
AIO_USERNAME=your_adafruit_io_username
AIO_KEY=your_adafruit_io_key
```

### Run Locally
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### Production Deployment (Ubuntu Host)
```bash
sudo cp workbench-hub.service /etc/systemd/system/
sudo systemctl enable --now workbench-hub.service
sudo cp workbench.nginx /etc/nginx/sites-available/workbench
sudo ln -sf /etc/nginx/sites-available/workbench /etc/nginx/sites-enabled/workbench
sudo nginx -t && sudo systemctl reload nginx
```

---

## Pinout / API / Configuration Reference

### ESP32-S3 Edge Node Pinout (`SYSTEM_GUIDE.md`)

| Peripheral | Signal | ESP32-S3 GPIO | Notes |
|:---|:---|:---|:---|
| **INMP441 Mic** | `SD` / `SCK` / `WS` | `GPIO 10` / `GPIO 4` / `GPIO 5` | `VDD` 3.3V only, `L/R` to GND |
| **MAX98357A DAC** | `DIN` / `BCK` / `WS` | `GPIO 7` / `GPIO 1` / `GPIO 2` | `SD` to VCC, `MC` to GND |
| **GC9A01 LCD (SPI)** | `SCL` / `SDA` / `DC` | `GPIO 11` / `GPIO 12` / `GPIO 43` | `RST`/`BLK` to 3.3V, `CS` to GND |
| **Rotary Encoder** | `CLK` / `DT` / `SW` | `GPIO 8` / `GPIO 9` / `GPIO 3` | `SW` active LOW |

### ESP32-P4 Audio Pinout (`SYSTEM_GUIDE.md`)

| Signal | ESP32-P4 GPIO | ESP-IDF Function |
|:---|:---|:---|
| `I2C SDA` / `SCL` | `GPIO 7` / `GPIO 8` | ES8311 / ES7210 control bus |
| `I2S MCLK` / `BCLK` / `WS` | `GPIO 13` / `GPIO 12` / `GPIO 10` | Audio clocks |
| `I2S DOUT` / `DIN` | `GPIO 9` / `GPIO 11` | Speaker out / Mic in |

### 2.8" SPI TFT Soldering Display Wiring (`SOLDERING_DISPLAY_WIRING.md`)

| TFT Pin | Raspberry Pi 4B+ (Physical / GPIO) | ESP32-S3 GPIO | ESP32-P4 GPIO |
|:---|:---|:---|:---|
| `CS` | Pin 24 (`GPIO 8`, SPI0 CE0) | `GPIO 10` | `GPIO 20` |
| `RESET` | Pin 18 (`GPIO 24`) | `GPIO 14` | `GPIO 22` |
| `DC / RS` | Pin 22 (`GPIO 25`) | `GPIO 9` | `GPIO 21` |
| `MOSI` | Pin 19 (`GPIO 10`, SPI0 MOSI) | `GPIO 11` | `GPIO 23` |
| `SCLK` | Pin 23 (`GPIO 11`, SPI0 SCLK) | `GPIO 12` | `GPIO 24` |
| `MISO` | Pin 21 (`GPIO 9`, SPI0 MISO) | — | — |
| `BL` | Pin 17 (`3.3V`) or Pin 12 (`GPIO 18`) | `GPIO 13` | `GPIO 25` |

### Core API, WebSocket & MCP Endpoints (`main.py`)

| Endpoint | Protocol / Method | Purpose |
|:---|:---|:---|
| `/ws/xiaozhi` | WebSocket | Edge device Opus/JSON voice ingress, persona handshake, TTS output |
| `/ws/kiosk` | WebSocket | Live broadcast to Pi kiosk & 2.8" soldering display (20s ping) |
| `/mcp`, `/api/mcp` | HTTP `POST` / `GET` | MCP JSON-RPC 2.0 (`initialize`, `tools/list`, `tools/call`, `ping`) |
| `/api/status` | HTTP `GET` | Connected client counts, LLM config state, tunnel metadata |
| `/api/inventory` | HTTP `GET` / `POST` / `DELETE` | Component stock CRUD + `/adjust` |
| `/api/logs` | HTTP `GET` / `POST` | Lab notebook entries + `/export` to Markdown |
| `/api/projects` | HTTP `GET` / `POST` / `PUT` / `DELETE` | Project & BOM management (`/bom`) |
| `/api/llm/prompt`, `/api/copilot` | HTTP `POST` | Dual-display LLM routing + kiosk broadcast |
| `/api/chat`, `/api/bio-chat` | HTTP `POST` | Low-latency Groq chat + `/voice` Whisper transcription + RAG |
| `/api/workstation/telemetry` | HTTP `GET` | Cached Adafruit IO sensor & relay state (`/relay/{id}/toggle`) |
| `/kiosk`, `/soldering-view` | HTTP `GET` | Kiosk HUD and 320x240 SPI mirror views |

---

## Challenges Solved & Lessons Learned

- **Avoiding SQLite Locks During Live Backups**: Running Uvicorn with `--workers 2` alongside scheduled backups caused lock contention when copying `workbench.db` directly. Switching to `WAL` mode and using `sqlite3 <db> ".backup '<snap>'"` in `gdrive_sync.py` yields consistent snapshots without blocking live writes.
- **Preventing Context Bloat on Embedded Voice Loops**: Multi-turn bench troubleshooting quickly inflates prompt tokens. `compact_conversation_if_needed()` triggers at 12 messages, summarizes older turns via Groq (`qwen/qwen3.8-27b`) or Gemini, and stores the summary in `conversation_summaries`.
- **Rate-Limiting Cloud Telemetry Calls**: Fetching Adafruit IO feeds on every dashboard poll added latency and risked API throttling; adding a 3-second in-memory cache (`_aio_cache`) in `fetch_adafruit_telemetry()` keeps UI updates snappy while protecting upstream limits.

---

## Current Status & Roadmap

- **Current Status**: Active production hub deployed on Ubuntu behind Nginx and Cloudflare Tunnel; local cache contains uncommitted edits in `main.py` and `static/` plus helper patch scripts (`patch_*.py`).
- **Roadmap**:
  - Add `requirements.txt` and `.env.example` to the repository.
  - Remove hardcoded fallback keys in `main.py` and enforce strict `.env` configuration.
  - Clean up temporary `patch_*.py` and `main.py.bak*` files.

---

## Author

- **Ayush Dubey** — [ayushdubey.tech](https://ayushdubey.tech) | [github.com/ayushdubeyji](https://github.com/ayushdubeyji)
