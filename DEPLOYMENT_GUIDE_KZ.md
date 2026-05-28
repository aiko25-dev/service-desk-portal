# Service Desk — толық қосу және деплой (Vercel + VPS)

Сіздің таңдауыңыз бойынша:
- **Frontend**: Vercel (HTTPS автомат)
- **Backend + Postgres + Redis + MinIO**: VPS-та **Docker Compose**
- Backend HTTPS жоқ (тек IP) — **аралас контент** мәселесін болдырмау үшін frontend-та **Next.js API proxy** қолданылды (`/api/*`).

## 0) Репозиторий құрылымы

```text
service-desk-portal/
  frontend/                 # Next.js + AntD + Tailwind
  backend/                  # NestJS + Prisma + Postgres
  infra/
    docker-compose.vps.yml  # VPS үшін
    backend.env.example     # backend env үлгісі
    .env.example            # compose env үлгісі (BACKEND_IMAGE, MinIO creds)
```

---

## 1) VPS дайындау (Ubuntu)

### 1.1 Docker орнату
Ubuntu серверде:
1) Docker және Compose plugin орнатыңыз (ресми нұсқаулық бойынша).
2) Тексеру:
```bash
docker --version
docker compose version
```

### 1.2 Репозиторийді серверге қою
Ұсыныс: серверде бір тұрақты папка:
```bash
sudo mkdir -p /opt/service-desk-portal
sudo chown -R $USER:$USER /opt/service-desk-portal
cd /opt/service-desk-portal
git clone <YOUR_GITHUB_REPO_URL> .
```

### 1.3 Backend env файлдарын жасау
1) `infra/backend.env` жасаңыз:
```bash
cp infra/backend.env.example infra/backend.env
```
Ішіндегі міндетті мәндер:
- `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` — міндетті түрде ауыстырыңыз

2) `infra/.env` жасаңыз (compose үшін):
```bash
cp infra/.env.example infra/.env
```
Ішінде:
- `BACKEND_IMAGE=ghcr.io/<YOUR_GITHUB_OWNER>/service-desk-backend:latest`
- MinIO credentials (қаласаңыз ауыстырыңыз)

### 1.4 Бірінші іске қосу
```bash
docker compose -f infra/docker-compose.vps.yml --env-file infra/.env up -d
docker compose -f infra/docker-compose.vps.yml ps
```

Backend бірінші стартта:
- `prisma db push` арқылы кестелерді жасайды
- `npm run seed` арқылы рөлдер мен админді жасайды

**Демо админ:**
- email: `admin@corp.local`
- пароль: `admin123`

### 1.5 Порттар
Уақытша (HTTPS жоқ) сізге керек порт:
- Backend: `3001`

MinIO консоль:
- `9001` (қаласаңыз firewall арқылы жабыңыз)

---

## 2) Vercel-та Frontend деплой

1) Vercel → **New Project** → GitHub репоны таңдаңыз  
2) **Root Directory** ретінде `frontend/` таңдаңыз  
3) Environment Variables қосыңыз:
- `BACKEND_URL = http://<VPS_IP>:3001`

> UI браузерден тікелей `http://VPS_IP:3001` шақырмайды. Барлығы `/api/*` арқылы Vercel server-side proxy арқылы өтеді, сондықтан HTTPS frontend-та бәрі дұрыс жұмыс істейді.

4) Deploy басыңыз.

---

## 3) GitHub Actions CI/CD (backend)

Репода workflow бар: `.github/workflows/backend-deploy.yml`

### 3.1 GitHub Secrets қосу
GitHub → Repo → Settings → Secrets and variables → Actions → **New repository secret**

Қосу керек:
- `VPS_HOST` = VPS IP
- `VPS_USER` = ssh user (мысалы, `ubuntu`)
- `VPS_PORT` = `22`
- `VPS_SSH_KEY` = private key (PEM) — VPS-қа кіретін

GHCR үшін (VPS-та docker pull жасауға):
- `GHCR_USER` = GitHub username
- `GHCR_PAT` = Personal Access Token (кемінде `read:packages`)  
  *Ұсыныс*: `read:packages` (+ егер қажет болса `write:packages` емес, ол build-та GITHUB_TOKEN арқылы болады).

### 3.2 Deploy қалай жүреді
`main` тармаққа push → GitHub Actions:
1) backend Docker image build жасайды
2) GHCR-ге push жасайды
3) VPS-қа SSH кіріп, жаңа image pull жасап, compose арқылы қайта көтереді

---

## 4) “Қатесіз ашылуы” үшін практикалық чек-лист

1) Vercel-та `BACKEND_URL` дұрыс па (IP:3001)  
2) VPS-та `docker compose ps` ішінде backend “healthy/running” ма  
3) `JWT_*_SECRET` міндетті түрде ауысқан ба  
4) Қажет болса `CORS_ORIGIN=*` қалдыра беруге болады (frontend proxy болғандықтан аса критик емес)

---

## 5) Әрі қарай кеңейту (министрлікке арналған)

Қазір admin беті — “placeholder”. Келесі қадам ретінде мен мыналарды толық қосып берем:
- Users CRUD (қосу/өшіру/активация)
- Рөлдерді басқару (permissions JSONB/матрица)
- Справочниктер: бөлімдер (departments), категориялар (IT/HR/Бухгалтерия) — admin арқылы қосу/алып тастау
- Audit log (кім не өзгертті)

