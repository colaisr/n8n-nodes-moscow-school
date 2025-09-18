# 🌟 Publishing Moscow School Nodes to n8n Community

## 📋 Publishing Options

### Option 1: n8n Community Nodes (Recommended) 🌟

#### Step 1: Prepare for Publishing
```bash
# 1. Update package.json for community
npm run build

# 2. Update package.json with proper metadata
cat > package.json << 'EOF'
{
  "name": "n8n-nodes-moscow-school",
  "version": "1.0.0",
  "description": "Custom n8n nodes for Moscow School System (МЭШ) API integration",
  "keywords": [
    "n8n-community-node-package",
    "moscow",
    "school",
    "education",
    "api",
    "russia",
    "dnevnik"
  ],
  "license": "MIT",
  "homepage": "https://github.com/your-username/n8n-nodes-moscow-school",
  "author": {
    "name": "Your Name",
    "email": "your.email@example.com"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/your-username/n8n-nodes-moscow-school.git"
  },
  "main": "index.js",
  "scripts": {
    "build": "tsc && npm run copy-icons",
    "copy-icons": "copyfiles -u 1 \"src/**/*.{png,svg}\" dist/",
    "dev": "tsc --watch",
    "format": "prettier nodes credentials --write",
    "lint": "eslint nodes credentials package.json",
    "lintfix": "eslint nodes credentials package.json --fix",
    "prepublishOnly": "npm run build && npm run lint -s"
  },
  "files": [
    "dist"
  ],
  "n8n": {
    "n8nNodesApiVersion": 1,
    "credentials": [
      "dist/credentials/MoscowSchoolApi.credentials.js"
    ],
    "nodes": [
      "dist/nodes/MoscowSchool/MoscowSchool.node.js"
    ]
  },
  "devDependencies": {
    "@types/node": "^18.0.0",
    "@typescript-eslint/parser": "^5.0.0",
    "copyfiles": "^2.4.1",
    "eslint": "^8.0.0",
    "eslint-plugin-n8n-nodes-base": "^1.0.0",
    "prettier": "^2.7.1",
    "typescript": "^4.0.0"
  },
  "peerDependencies": {
    "n8n-workflow": "*"
  }
}
EOF
```

#### Step 2: Create GitHub Repository
```bash
# 1. Initialize git repository
git init
git add .
git commit -m "Initial commit: Moscow School n8n nodes"

# 2. Create GitHub repository
# Go to https://github.com/new
# Repository name: n8n-nodes-moscow-school
# Description: Custom n8n nodes for Moscow School System (МЭШ) API integration
# Make it public

# 3. Push to GitHub
git remote add origin https://github.com/your-username/n8n-nodes-moscow-school.git
git branch -M main
git push -u origin main
```

#### Step 3: Publish to npm
```bash
# 1. Create npm account (if you don't have one)
# Go to https://www.npmjs.com/signup

# 2. Login to npm
npm login

# 3. Publish to npm
npm publish
```

#### Step 4: Install in Your n8n Instance
```bash
# 1. In your n8n Docker container
docker exec -it n8n-container npm install n8n-nodes-moscow-school

# 2. Restart n8n
docker restart n8n-container
```

### Option 2: Private npm Package (Alternative)

#### Step 1: Create Private Package
```bash
# 1. Create private npm package
npm init private-package

# 2. Update package.json
cat > package.json << 'EOF'
{
  "name": "@your-org/n8n-nodes-moscow-school",
  "version": "1.0.0",
  "description": "Private n8n nodes for Moscow School System",
  "private": true,
  "n8n": {
    "n8nNodesApiVersion": 1,
    "credentials": [
      "dist/credentials/MoscowSchoolApi.credentials.js"
    ],
    "nodes": [
      "dist/nodes/MoscowSchool/MoscowSchool.node.js"
    ]
  }
}
EOF
```

#### Step 2: Install from Local Path
```bash
# 1. In your n8n Docker container
docker exec -it n8n-container npm install /path/to/your/nodes

# 2. Restart n8n
docker restart n8n-container
```

### Option 3: Direct File Copy (Quickest)

#### Step 1: Copy Files to Container
```bash
# 1. Build your nodes
npm run build

# 2. Copy to n8n container
docker cp dist/. n8n-container:/home/node/.n8n/custom/

# 3. Restart n8n
docker restart n8n-container
```

## 🚀 Quick Start (Recommended)

### **For Community Publishing:**
```bash
# 1. Build nodes
cd n8n-moscow-school-nodes
npm run build

# 2. Create GitHub repo
git init
git add .
git commit -m "Moscow School n8n nodes"
# Create repo on GitHub and push

# 3. Publish to npm
npm login
npm publish

# 4. Install in your n8n
docker exec -it n8n-container npm install n8n-nodes-moscow-school
docker restart n8n-container
```

### **For Quick Testing:**
```bash
# 1. Build nodes
npm run build

# 2. Copy to container
docker cp dist/. n8n-container:/home/node/.n8n/custom/

# 3. Restart n8n
docker restart n8n-container
```

## 🔧 Configuration

### **1. Set up Credentials in n8n UI:**
1. **Open n8n** (http://localhost:5678)
2. **Go to Credentials** → **Add Credential**
3. **Select "Moscow School API"**
4. **Enter**:
   - **Token**: `eyJhbGciOiJSUzI1NiJ9...`
   - **Student ID**: `36412144`

### **2. Test the Nodes:**
1. **Create new workflow**
2. **Add "Moscow School" node**
3. **Configure and test**

## 📱 UI Installation (After Publishing)

Once published to npm, you can install via n8n UI:

1. **Go to Settings** → **Community Nodes**
2. **Click "Install"**
3. **Search for "moscow-school"**
4. **Click "Install"**
5. **Restart n8n**

## 🎯 Benefits of Community Publishing

✅ **Easy Installation**: Install via UI
✅ **Version Management**: npm handles updates
✅ **Sharing**: Others can use your nodes
✅ **Documentation**: GitHub provides docs
✅ **Community**: Get feedback and contributions

## 🚀 Ready to Publish?

**Which approach would you prefer?**
1. **Community Publishing** (recommended for sharing)
2. **Private Package** (for personal use)
3. **Direct Copy** (quickest for testing)

Let me know and I'll help you with the specific steps! 🎉
