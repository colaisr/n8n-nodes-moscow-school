# Moscow School System n8n Custom Nodes

This repository contains custom n8n nodes for integrating with the Moscow School System (МЭШ) API.

## 🎯 Features

- **Student Information**: Get student profile and basic info
- **Schedule Management**: Retrieve daily/weekly schedules
- **Homework Tracking**: Monitor homework assignments
- **Grades/Marks**: Access student grades and marks
- **Notifications**: Get school notifications and updates

## 🚀 Quick Start

### 1. Clone and Setup

```bash
git clone https://github.com/n8n-io/n8n-nodes-starter.git moscow-school-nodes
cd moscow-school-nodes
npm install
```

### 2. Build the Nodes

```bash
npm run build
```

### 3. Install in n8n

#### For Docker-based n8n:
```bash
# Copy built nodes to n8n custom directory
cp -r dist/* ~/.n8n/custom/
```

#### For globally installed n8n:
```bash
npm install -g
```

### 4. Restart n8n

Restart your n8n instance to load the new nodes.

## 📦 Available Nodes

### 1. Moscow School - Get Student Info
- **Purpose**: Retrieve student profile information
- **Output**: Student name, class, school, ID, etc.

### 2. Moscow School - Get Schedule
- **Purpose**: Get daily or weekly schedule
- **Parameters**: Date, student ID
- **Output**: Classes, times, rooms, teachers

### 3. Moscow School - Get Homework
- **Purpose**: Retrieve homework assignments
- **Parameters**: Date range, student ID
- **Output**: Homework list with descriptions and status

### 4. Moscow School - Get Marks
- **Purpose**: Access student grades
- **Parameters**: Date range, student ID
- **Output**: Marks with subjects, values, weights

### 5. Moscow School - Get Notifications
- **Purpose**: Get school notifications
- **Parameters**: Student ID
- **Output**: Recent notifications and updates

## 🔧 Configuration

### Credentials Required

1. **Authentication Token**: JWT token from Moscow School System
2. **Student ID**: Your child's student ID (optional, can be auto-detected)

### Getting Your Token

1. Go to https://school.mos.ru
2. Log in with your credentials
3. Open browser Developer Tools (F12)
4. Go to Network tab
5. Look for API requests with Authorization headers
6. Copy the JWT token

## 📝 Usage Examples

### Basic Workflow: Daily Schedule Check
1. Add "Moscow School - Get Schedule" node
2. Configure with today's date
3. Connect to notification node for alerts

### Homework Monitoring
1. Add "Moscow School - Get Homework" node
2. Set date range (e.g., today to next week)
3. Filter for pending assignments
4. Send email/SMS notifications

### Grade Tracking
1. Add "Moscow School - Get Marks" node
2. Set date range for recent period
3. Process grades for analysis
4. Generate reports

## 🛠️ Development

### Project Structure
```
moscow-school-nodes/
├── nodes/                 # Node implementations
│   ├── MoscowSchool.node.ts
│   └── ...
├── credentials/           # Credential types
│   └── MoscowSchoolApi.credentials.ts
├── package.json
└── README.md
```

### Adding New Nodes

1. Create new node file in `nodes/` directory
2. Implement node logic following n8n patterns
3. Add to `package.json` exports
4. Build and test

## 📄 License

Private use only. Not for public distribution.

## 🤝 Support

For issues and questions, contact the repository maintainer.