# Dev Env Project

## Standardized Development Environment with Docker & Dev Containers

### 🎯 Purpose
This project demonstrates a portable, reproducible development environment using:
- **Docker** for containerization
- **Dev Containers** for VS Code integration
- **Node.js** sample application

### 🚀 Quick Start

1. **Open in VS Code with Dev Containers**
   ```bash
   code .
   ```
   - Press `Ctrl+Shift+P` → "Dev Containers: Reopen in Container"

2. **Or manually:**
   ```bash
   docker-compose up -d
   ```

### 📁 Structure
```
dev-env-project/
├── app/app.js              # Sample Node.js app
├── .devcontainer/          # VS Code Dev Container config
│   └── devcontainer.json
├── Dockerfile              # Container definition
├── docker-compose.yml      # Multi-service orchestration
├── package.json            # Node.js dependencies
└── README.md              # This file
```

### ✅ Features
- ✅ Consistent environment across all machines
- ✅ No local Node.js installation required
- ✅ Pre-configured VS Code extensions
- ✅ GitHub CLI & other dev tools included
- ✅ Hot reload during development

### 🛠️ Inside the Container
- Node.js 20
- npm/yarn
- Git
- GitHub CLI
- VS Code recommended extensions

### 📖 Usage
After opening in container:
```bash
npm start        # Run the sample app
npm run dev      # Development mode with nodemon
```

**Visit: http://localhost:3000**

### 🎉 Benefits
- ✅ Eliminates "works on my machine"
- ✅ Zero setup time
- ✅ Perfect for team collaboration
- ✅ Production-like environment

