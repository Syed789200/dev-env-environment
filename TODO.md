# localhost:3000 Fix - Docker Edit Plan (Approved)

## Plan Status: Editing docker-compose.yml for auto-start ✅

**Information Gathered:** Container runs `sleep infinity` (no app). Edit → `npm start`.

**Updated docker-compose.yml Changes:**
- `command: sleep infinity` → `command: npm start`
- `network_mode: host` → `ports: - "3000:3000"` (explicit mapping)

**Steps:**
1. [x] Edit docker-compose.yml ✅
2. [ ] `docker compose down && docker compose up --build -d` (run these!)
3. [ ] Check `docker compose logs app` → \"listening at http://localhost:3000\"
4. [ ] Test http://localhost:3000
5. [ ] Complete TODO.

**Dependent Files:** docker-compose.yml

**Followup:** Restart commands + test.

