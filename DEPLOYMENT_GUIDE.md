# 🚀 Moscow School n8n Nodes - Deployment Guide

## 📋 Deployment Options

### Option 1: Docker-based n8n (Recommended) 🐳

#### Method A: Custom Docker Image
```bash
# 1. Create a custom Dockerfile
cat > Dockerfile << 'EOF'
FROM n8nio/n8n:latest

# Copy your custom nodes
COPY dist /home/node/.n8n/custom/

# Set permissions
USER root
RUN chown -R node:node /home/node/.n8n/custom/
USER node

# Expose n8n port
EXPOSE 5678
EOF

# 2. Build the custom image
docker build -t n8n-moscow-school .

# 3. Run with your custom nodes
docker run -p 5678:5678 n8n-moscow-school
```

#### Method B: Docker Volume Mount
```bash
# 1. Build your nodes
npm run build

# 2. Run n8n with volume mount
docker run -d \
  --name n8n \
  -p 5678:5678 \
  -v $(pwd)/dist:/home/node/.n8n/custom \
  n8nio/n8n:latest
```

### Option 2: Self-hosted n8n (Node.js) 🖥️

#### Method A: Global Installation
```bash
# 1. Build your nodes
npm run build

# 2. Install globally
npm install -g

# 3. Start n8n
n8n start
```

#### Method B: Local Development
```bash
# 1. Build your nodes
npm run build

# 2. Link for local development
npm link

# 3. In your n8n project directory
npm link n8n-nodes-moscow-school

# 4. Start n8n
n8n start
```

### Option 3: n8n Cloud (Community Nodes) ☁️

#### Method A: Community Package
```bash
# 1. Publish to npm (if you want to share)
npm publish

# 2. Install in n8n
npm install n8n-nodes-moscow-school
```

#### Method B: Private Package
```bash
# 1. Create a private npm package
npm init private-package

# 2. Install from private registry
npm install @your-org/n8n-nodes-moscow-school
```

## 🔧 Configuration Steps

### 1. Set up Credentials in n8n

1. **Open n8n UI** (http://localhost:5678)
2. **Go to Credentials** → **Add Credential**
3. **Select "Moscow School API"**
4. **Enter your credentials**:
   - **Authentication Token**: `eyJhbGciOiJSUzI1NiJ9...`
   - **Student ID**: `36412144` (Alice's ID)

### 2. Test the Nodes

1. **Create a new workflow**
2. **Add "Moscow School" node**
3. **Configure the node**:
   - **Resource**: Schedule
   - **Operation**: Get Daily
   - **Date**: Today
4. **Execute the workflow**

## 📱 UI Import (Limited)

**❌ Direct UI Import**: n8n doesn't support importing custom nodes via UI. You need to use one of the methods above.

**✅ Community Nodes**: You can install community nodes via UI if they're published to npm.

## 🛠️ Server CLI Commands

### For Docker-based n8n:
```bash
# Copy nodes to running container
docker cp dist/. n8n-container:/home/node/.n8n/custom/

# Restart n8n
docker restart n8n-container
```

### For Node.js-based n8n:
```bash
# Install nodes
npm install /path/to/your/nodes

# Restart n8n
n8n restart
```

## 🎯 Recommended Approach

### For Development:
```bash
# 1. Use Docker with volume mount
docker run -d \
  --name n8n-dev \
  -p 5678:5678 \
  -v $(pwd)/dist:/home/node/.n8n/custom \
  n8nio/n8n:latest
```

### For Production:
```bash
# 1. Create custom Docker image
docker build -t n8n-moscow-school .

# 2. Deploy with docker-compose
cat > docker-compose.yml << 'EOF'
version: '3.8'
services:
  n8n:
    image: n8n-moscow-school
    ports:
      - "5678:5678"
    environment:
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=admin
      - N8N_BASIC_AUTH_PASSWORD=your-password
    volumes:
      - n8n_data:/home/node/.n8n
volumes:
  n8n_data:
EOF

# 3. Start the stack
docker-compose up -d
```

## 🔍 Troubleshooting

### Nodes not appearing:
1. **Check file permissions**: `chmod -R 755 dist/`
2. **Restart n8n**: `docker restart n8n-container`
3. **Check logs**: `docker logs n8n-container`

### Authentication errors:
1. **Verify token**: Test with our test scripts first
2. **Check student ID**: Ensure it's correct
3. **Check credentials**: Verify in n8n UI

### API errors:
1. **Check network**: Ensure n8n can reach school.mos.ru
2. **Verify endpoints**: Test with curl/Postman
3. **Check logs**: Look for detailed error messages

## 📞 Support

If you encounter issues:
1. **Check n8n logs** for errors
2. **Test API endpoints** manually
3. **Verify credentials** are correct
4. **Contact repository maintainer**

## 🎉 Success!

Once deployed, you'll see:
- **Moscow School** node in the node palette
- **Moscow School API** credential type
- **All operations** working correctly

Your custom n8n nodes are ready for automation! 🚀
