# Kubernetes & Docker Apps Documentation

This document describes the three new professional apps added to showcase your Kubernetes and Docker expertise.

---

## 🐳 Docker Desktop App

**File:** `components/apps/docker.js`  
**Icon:** `public/themes/kumarsgoyal/apps/docker.png`  
**Desktop Shortcut:** Yes  
**Favorite:** Yes

### Features

#### 1. Containers Tab
- Lists all running and stopped containers
- Shows real-time stats (CPU, Memory, Uptime)
- Displays port mappings
- Color-coded status indicators
- Contains mock data for:
  - `ramen-hub-operator`
  - `volsync-controller`
  - `ceph-rbd-mirror`
  - `prometheus`
  - `grafana`

#### 2. Images Tab
- Lists Docker images with tags
- Shows image sizes and creation dates
- Displays repository information
- Includes images for:
  - Ramen Operator
  - VolSync
  - Ceph
  - Prometheus
  - Grafana

#### 3. Stats Tab
- Container resource usage overview
- Visual progress bars for CPU and Memory
- Summary cards showing totals
- Per-container detailed stats

### Mock Data Highlights
```javascript
Containers: 5 total (4 running, 1 stopped)
Total Images: 5
Disk Usage: ~1.8 GB
```

---

## 🛡️ Ramen DR Dashboard

**File:** `components/apps/ramen.js`  
**Icon:** `public/themes/kumarsgoyal/apps/ramen.png`  
**Desktop Shortcut:** Yes  
**Favorite:** Yes

### Features

#### 1. Overview Tab
- **Statistics Cards:**
  - Protected Applications count
  - DR Policies count
  - Cluster status
  - Active operations

- **Cluster Topology:**
  - Visual representation of Hub and Managed clusters
  - Real-time cluster status
  - Region information

- **Recent DR Operations:**
  - Failover history
  - Relocation operations
  - Operation status and duration

#### 2. Protected Apps Tab
- Lists all applications with DR protection
- Shows:
  - Application name and namespace
  - Preferred and failover clusters
  - Last sync time
  - Protection status
  - Current action (Failover/Relocate/None)

#### 3. Replication Tab
- VolumeReplicationGroup (VRG) status
- Shows:
  - VRG name and namespace
  - Associated PVCs
  - Primary/Secondary state
  - Data readiness
  - Last sync time and duration

#### 4. Policies Tab
- DR Policy configurations
- Displays:
  - Policy name
  - Scheduling interval
  - Replication type (async/sync)
  - Associated clusters
  - Validation status

### Mock Data

**Protected Apps:**
- `busybox-sample` - Protected
- `postgresql-app` - Protected
- `webapp-frontend` - FailingOver

**DR Policies:**
- `dr-policy-prod` (5m interval, async)
- `dr-policy-staging` (10m interval, async)

**Clusters:**
- `cluster-east` (Hub, us-east-1)
- `cluster-west` (Managed, us-west-2)
- `cluster-north` (Managed, eu-north-1)

---

## ☸️ Kubectl Terminal

**File:** `components/apps/kubectl.js`  
**Icon:** `public/themes/kumarsgoyal/apps/kubernetes.png`  
**Desktop Shortcut:** No  
**Favorite:** Yes

### Features

#### Interactive Terminal
- Real kubectl command simulation
- Context switching between clusters
- Kubernetes-style output formatting
- Command history (↑/↓ arrows)

#### Available Commands

##### Quick Commands:
- `help` - Show all available commands
- `pods` - List all pods across namespaces
- `drpc` - List DRPlacementControl resources
- `drpolicy` - List DR Policies
- `vrg` - List VolumeReplicationGroups
- `drclusters` - List DR Clusters
- `ramen-logs` - Show Ramen operator logs
- `context` - Show current context
- `switch <cluster>` - Switch between clusters
- `clear` - Clear terminal

##### Full kubectl Commands:
- `kubectl get pods -A`
- `kubectl get drpc -A`
- `kubectl get drpolicy`
- `kubectl get vrg -A`
- `kubectl get drclusters`
- `kubectl describe drpc <name>`

### Simulated Resources

**Pods:**
```
ramen-hub-operator
ramen-dr-cluster-operator
volsync-addon-controller
busybox-deployment
postgresql-0
```

**DRPlacementControls:**
```
busybox-drpc (Protected)
postgresql-drpc (Protected)
webapp-drpc (FailingOver)
```

**Contexts:**
- `cluster-east` (default)
- `cluster-west`
- `cluster-north`

---

## 🎯 How to Use

### Starting the Apps

1. **From Desktop:**
   - Click the Docker or Ramen icon on the desktop

2. **From Application Dock:**
   - Click any app icon in the sidebar

3. **From Terminal:**
   - Open the regular terminal
   - Type commands to open apps

### Keyboard Shortcuts

All standard Ubuntu shortcuts work:
- `Super` - Open applications menu
- `Alt+Tab` - Switch between windows
- `Alt+F4` - Close current window
- `Ctrl+Alt+T` - Open terminal

---

## 💡 Customization

### Adding More Containers to Docker App

Edit `components/apps/docker.js`:

```javascript
this.containers = [
  {
    id: 'unique-id',
    name: 'container-name',
    image: 'image:tag',
    status: 'running', // or 'stopped'
    uptime: '2 hours',
    ports: '8080->8080',
    cpu: '2.5%',
    memory: '256 MB',
  },
  // Add more...
];
```

### Adding Protected Apps to Ramen Dashboard

Edit `components/apps/ramen.js`:

```javascript
this.protectedApps = [
  {
    name: 'app-name',
    namespace: 'namespace',
    preferredCluster: 'cluster-east',
    failoverCluster: 'cluster-west',
    lastSync: '2 min ago',
    status: 'Protected', // or 'FailingOver'
    action: 'None', // or 'Failover', 'Relocate'
  },
  // Add more...
];
```

### Adding kubectl Commands

Edit `components/apps/kubectl.js`:

```javascript
// In handleCommands method, add new cases:
else if (command === "your-command") {
  result = `
    <div class="font-mono text-xs">
      Your command output here
    </div>
  `;
}
```

---

## 🎨 Color Scheme

All apps follow the Ubuntu dark theme:

- **Background:** Gray-900 (#111827)
- **Cards:** Gray-800 (#1F2937)
- **Borders:** Gray-700 (#374151)
- **Text:** White/Gray-300
- **Success:** Green-400
- **Warning:** Yellow-400
- **Error:** Red-400
- **Primary:** Blue-400

### Status Colors:

- **Running/Protected:** Green (bg-green-900, text-green-300)
- **Stopped/Error:** Red (bg-red-900, text-red-300)
- **In Progress:** Yellow (bg-yellow-900, text-yellow-300)
- **Primary:** Blue (bg-blue-900, text-blue-300)
- **Secondary:** Purple (bg-purple-900, text-purple-300)

---

## 🚀 Performance

All apps are:
- ✅ Lazy loaded via Next.js dynamic imports
- ✅ Client-side only (SSR disabled)
- ✅ Optimized for fast rendering
- ✅ Lightweight (mock data only)

---

## 📊 Technical Details

### Technologies Used:
- React Class Components
- jQuery (for terminal cursor animation)
- Tailwind CSS for styling
- Next.js dynamic imports

### File Structure:
```
components/apps/
├── docker.js      (Docker Desktop)
├── ramen.js       (Ramen Dashboard)
└── kubectl.js     (Kubectl Terminal)

public/themes/kumarsgoyal/apps/
├── docker.png
├── ramen.png
└── kubernetes.png
```

---

## 🎓 Learning Value

These apps demonstrate:

1. **Professional UI Design**
   - Tabbed interfaces
   - Data tables
   - Status indicators
   - Responsive layouts

2. **Domain Knowledge**
   - Kubernetes concepts (Pods, VRGs, DRPCs)
   - Docker container management
   - Disaster Recovery workflows
   - Multi-cluster architecture

3. **Real-World Scenarios**
   - Failover operations
   - Volume replication
   - Cluster management
   - Resource monitoring

---

## 🔧 Troubleshooting

### Apps not appearing?
- Make sure icons exist in `/public/themes/kumarsgoyal/apps/`
- Check `apps.config.js` for correct configuration
- Restart development server: `npm run dev`

### Terminal not working?
- Ensure jQuery is installed: `npm install jquery`
- Check browser console for errors
- Verify component imports

### Icons showing broken image?
- Run: `cd public/themes/kumarsgoyal/apps/ && cp bash.png docker.png`
- Or see `ICONS_NEEDED.md` for proper icons

---

## 📈 Future Enhancements

Potential additions:

1. **Docker App:**
   - Volume management
   - Network inspection
   - Docker Compose support
   - Build logs viewer

2. **Ramen Dashboard:**
   - Real-time metrics charts
   - Failover workflow wizard
   - Alert notifications
   - Detailed event timeline

3. **Kubectl Terminal:**
   - YAML editor
   - Resource describe viewer
   - Log streaming
   - Port forwarding UI

---

## 📝 Notes

- All data is mock/demo data for portfolio purposes
- Apps are fully functional and interactive
- No actual Docker or Kubernetes connection required
- Perfect for showcasing expertise to recruiters

---

**Created with ❤️ to showcase Kubernetes & DR expertise**
