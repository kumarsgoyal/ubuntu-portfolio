# Icons Needed for New Apps

The following icons need to be added to complete the new Docker, Ramen, and Kubectl apps:

## Required Icons

### 1. Docker Icon
**Path:** `/public/themes/kumarsgoyal/apps/docker.png`  
**Size:** ~64x64 or 128x128 pixels  
**Download from:**
- Official Docker: https://www.docker.com/company/newsroom/media-resources
- Or use this URL: https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg

### 2. Kubernetes Icon
**Path:** `/public/themes/kumarsgoyal/apps/kubernetes.png`  
**Size:** ~64x64 or 128x128 pixels  
**Download from:**
- Official Kubernetes: https://github.com/kubernetes/kubernetes/tree/master/logo
- Or use this URL: https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg

### 3. Ramen DR Icon
**Path:** `/public/themes/kumarsgoyal/apps/ramen.png`  
**Size:** ~64x64 or 128x128 pixels  
**Options:**
- Use a shield icon (🛡️) as PNG
- Use the RamenDR project logo if available
- Create custom icon with "DR" text on a purple/blue background
- Temporary: Use a generic shield or cluster icon

## Quick Setup (Temporary Solution)

Until you add proper icons, you can:

1. Copy an existing icon as placeholder:
```bash
cd /home/sahkumar/code/ubuntu-portfolio/public/themes/kumarsgoyal/apps/
cp bash.png docker.png
cp bash.png kubernetes.png
cp bash.png ramen.png
```

2. Or download icons directly:

```bash
# Docker icon
curl -o docker.png "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"

# Kubernetes icon
curl -o kubernetes.png "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg"

# For Ramen, you might need to create a custom one
```

## Recommended Icon Sources

1. **DevIcon** - https://devicon.dev/ (Free developer icons)
2. **Font Awesome** - https://fontawesome.com/ (Icon library)
3. **Flaticon** - https://www.flaticon.com/ (Free icons with attribution)
4. **Icons8** - https://icons8.com/ (Large icon library)

## Note

The apps are fully functional and will work fine. The icons are just visual elements. If icons are missing, the browser will show a broken image icon, but the apps will still open and work correctly.
