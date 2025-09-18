# 🚀 Moscow School n8n Nodes - Installation Guide

## 📋 Prerequisites

- Node.js 16+ installed
- n8n instance running
- Moscow School System credentials

## 🔧 Installation Methods

### Method 1: Docker-based n8n (Recommended)

#### Step 1: Clone the Starter Template
```bash
git clone https://github.com/n8n-io/n8n-nodes-starter.git moscow-school-nodes
cd moscow-school-nodes
```

#### Step 2: Replace Template with Our Nodes
```bash
# Copy our custom files
cp -r /path/to/our/nodes/* ./
```

#### Step 3: Install Dependencies
```bash
npm install
```

#### Step 4: Build the Nodes
```bash
npm run build
```

#### Step 5: Create Custom Docker Image
Create a `Dockerfile` in your project directory:

```dockerfile
FROM n8nio/n8n:latest

# Copy your custom nodes
COPY dist /home/node/.n8n/custom/

# Set permissions
USER root
RUN chown -R node:node /home/node/.n8n/custom/
USER node

# Expose n8n port
EXPOSE 5678
```

#### Step 6: Build and Run
```bash
# Build the custom image
docker build -t n8n-moscow-school .

# Run with your custom nodes
docker run -p 5678:5678 n8n-moscow-school
```

### Method 2: Globally Installed n8n

#### Step 1: Setup Project
```bash
git clone https://github.com/n8n-io/n8n-nodes-starter.git moscow-school-nodes
cd moscow-school-nodes
```

#### Step 2: Replace with Our Nodes
```bash
# Copy our custom files
cp -r /path/to/our/nodes/* ./
```

#### Step 3: Install Dependencies
```bash
npm install
```

#### Step 4: Build and Install Globally
```bash
npm run build
npm install -g
```

#### Step 5: Restart n8n
```bash
# Restart your n8n instance
n8n start
```

### Method 3: Local Development

#### Step 1: Setup Project
```bash
git clone https://github.com/n8n-io/n8n-nodes-starter.git moscow-school-nodes
cd moscow-school-nodes
```

#### Step 2: Replace with Our Nodes
```bash
# Copy our custom files
cp -r /path/to/our/nodes/* ./
```

#### Step 3: Install Dependencies
```bash
npm install
```

#### Step 4: Link for Local Testing
```bash
npm run build
npm link
```

#### Step 5: Link in n8n Project
```bash
# In your n8n project directory
npm link n8n-nodes-moscow-school
```

## 🔑 Configuration

### 1. Get Your Moscow School Token

1. Go to https://school.mos.ru
2. Log in with your credentials
3. Open Developer Tools (F12)
4. Go to Network tab
5. Look for API requests with `Authorization` headers
6. Copy the JWT token

### 2. Get Student ID

1. Use our test script to get student ID:
```bash
python3 extract_children_data.py
```

2. Look for the `id` field in the output

### 3. Configure n8n Credentials

1. Open your n8n instance
2. Go to Credentials
3. Add new credential: "Moscow School API"
4. Enter your token and student ID

## 🧪 Testing Your Nodes

### 1. Create a Test Workflow

1. Open n8n editor
2. Create new workflow
3. Add "Moscow School" node
4. Configure with your credentials
5. Test different operations

### 2. Test Operations

- **Student Info**: Get basic student information
- **Schedule**: Get daily/weekly schedule
- **Homework**: Get homework assignments
- **Marks**: Get student grades
- **Notifications**: Get school notifications

## 📊 Example Workflows

### Daily Schedule Check
```
Trigger (Schedule) → Moscow School (Get Schedule) → Email/SMS
```

### Homework Monitoring
```
Trigger (Every 6 hours) → Moscow School (Get Pending Homework) → Slack/Email
```

### Grade Alerts
```
Trigger (Daily) → Moscow School (Get Recent Marks) → Filter (New Grades) → Notification
```

## 🛠️ Troubleshooting

### Common Issues

1. **Node not appearing**: Restart n8n after installation
2. **Authentication errors**: Check your token is valid
3. **Student ID errors**: Ensure student ID is correct
4. **API errors**: Check Moscow School system status

### Debug Steps

1. Check n8n logs for errors
2. Verify credentials are correct
3. Test API endpoints manually
4. Check network connectivity

## 📞 Support

For issues:
1. Check n8n logs
2. Verify Moscow School API access
3. Test with our Python scripts first
4. Contact repository maintainer

## 🔄 Updates

To update your nodes:
1. Pull latest changes
2. Run `npm run build`
3. Restart n8n
4. Test workflows