# 🎨 Customization Guide

## Quick Customization Checklist

### 1. Team Information (5 minutes)

**File**: `adpq-scheduler/app/about/page.tsx`

**Line 12-33**: Update team members
```typescript
const teamMembers: TeamMember[] = [
  {
    name: 'Ali Ahmed',              // Your name
    registration: '2021-CS-101',    // Your registration
    role: 'Team Lead & Algorithm Designer',
    photo: '/team/member1.jpg'      // Optional
  },
  {
    name: 'Fatima Khan',
    registration: '2021-CS-102',
    role: 'Frontend Developer',
    photo: '/team/member2.jpg'
  },
  // Add more members...
];
```

**Line 108-115**: Update supervisor
```typescript
<h3 className="text-2xl font-bold text-white mb-2">Dr. Your Supervisor Name</h3>
<p className="text-cyan-400 mb-2">Associate Professor</p>
<p className="text-gray-400">Department of Computer Science</p>
```

**Line 127**: Update university name
```typescript
<h2 className="text-3xl font-bold text-white mb-4">
  Sir Syed University of Engineering & Technology
</h2>
```

---

### 2. Project Title & Description

**File**: `adpq-scheduler/app/layout.tsx`

**Line 8-9**: Update metadata
```typescript
export const metadata: Metadata = {
  title: "ADPQ Scheduler - Your Custom Title",
  description: "Your custom description here",
};
```

**File**: `adpq-scheduler/app/page.tsx`

**Line 123**: Update footer text
```typescript
<p className="text-gray-400 mb-2">
  Developed at <span className="text-cyan-400 font-semibold">Your University Name</span>
</p>
```

---

### 3. Color Theme

**File**: `adpq-scheduler/app/globals.css`

**Primary Colors (Cyan/Blue)**
```css
/* Line 50 - Gradient Text */
.gradient-text {
  background: linear-gradient(135deg, #00d4ff 0%, #b700ff 50%, #00fff7 100%);
  /* Change #00d4ff (cyan), #b700ff (purple), #00fff7 (cyan) */
}

/* Line 60 - Primary Button */
.btn-primary {
  background: linear-gradient(135deg, #00d4ff 0%, #0099ff 100%);
  /* Change these colors for different button appearance */
}
```

**Background**
```css
/* Line 6 - Main Background */
body {
  background: linear-gradient(135deg, #0a0e27 0%, #1a1a2e 50%, #0f3460 100%);
  /* Adjust these for different dark theme */
}
```

---

### 4. Landing Page Statistics

**File**: `adpq-scheduler/app/page.tsx`

**Line 46-51**: Update demo statistics
```typescript
const stats = [
  { label: 'Avg Waiting Time', value: 12.5, unit: 'ms', improvement: '-35%' },
  { label: 'Avg Turnaround Time', value: 24.8, unit: 'ms', improvement: '-28%' },
  { label: 'CPU Utilization', value: 94.2, unit: '%', improvement: '+12%' },
  { label: 'Throughput', value: 3.2, unit: 'proc/s', improvement: '+18%' }
];
```

---

### 5. Algorithm Parameters

**File**: `backend/main.py`

**Line 62-65**: Modify ADPQ priority calculation
```python
def adpq_priority(p: Process):
    wait = current_time - p.arrivalTime - (p.burstTime - remaining_burst[p.id])
    # Adjust these weights (must sum to 1.0)
    return (p.priority * 0.4) + (wait * 0.3) - (remaining_burst[p.id] * 0.3)
    #       ^^^^^^^^^^^^0.4    ^^^^0.3         ^^^^^^^^^^^^^^^^^^0.3
    # Weight: Priority       Waiting Time      Burst Time
```

**Example variations:**
```python
# More weight on waiting time (prevent starvation)
return (p.priority * 0.3) + (wait * 0.5) - (remaining_burst[p.id] * 0.2)

# More weight on priority
return (p.priority * 0.6) + (wait * 0.2) - (remaining_burst[p.id] * 0.2)

# Balanced approach
return (p.priority * 0.33) + (wait * 0.34) - (remaining_burst[p.id] * 0.33)
```

---

### 6. Adding Team Photos

**Step 1**: Add photos to `adpq-scheduler/public/team/`

Create folder structure:
```
adpq-scheduler/
└── public/
    └── team/
        ├── member1.jpg
        ├── member2.jpg
        ├── member3.jpg
        └── member4.jpg
```

**Step 2**: Photos should be:
- Square aspect ratio (e.g., 500x500px)
- JPG or PNG format
- Under 200KB each

**Step 3**: Reference in code (already done):
```typescript
photo: '/team/member1.jpg'
```

---

### 7. University Logo

**File location**: `adpq-scheduler/public/logo/`

Add your university logo:
```
adpq-scheduler/
└── public/
    └── logo/
        ├── university.png
        └── department.png
```

**Display in About page**:
```typescript
// Add this before the university name section
<div className="flex justify-center space-x-8 mb-6">
  <img src="/logo/university.png" alt="University" className="h-24" />
  <img src="/logo/department.png" alt="Department" className="h-24" />
</div>
```

---

### 8. Process Colors in Gantt Chart

**File**: `adpq-scheduler/app/components/GanttChart.tsx`

**Line 16-23**: Customize process colors
```typescript
const colors = [
  'from-cyan-500 to-blue-600',      // Process 0
  'from-purple-500 to-pink-600',    // Process 1
  'from-green-500 to-teal-600',     // Process 2
  'from-orange-500 to-red-600',     // Process 3
  'from-blue-500 to-cyan-600',      // Process 4
  'from-pink-500 to-purple-600'     // Process 5
  // Add more colors for more processes
];
```

---

### 9. Navigation Menu

**File**: `adpq-scheduler/app/components/Navigation.tsx`

**Line 13-17**: Add/remove pages
```typescript
const navItems = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'About', path: '/about', icon: Info },
  { name: 'Simulator', path: '/simulator', icon: Play },
  // Add more: { name: 'Contact', path: '/contact', icon: Mail },
];
```

---

### 10. Footer Information

**File**: `adpq-scheduler/app/page.tsx`

**Line 296-302**: Update footer
```typescript
<footer className="py-12 px-4 border-t border-white/10">
  <div className="max-w-7xl mx-auto text-center">
    <p className="text-gray-400 mb-2">
      Developed at <span className="text-cyan-400 font-semibold">Your University</span>
    </p>
    <p className="text-gray-500 text-sm">
      © 2026 Your Project Name. All rights reserved.
    </p>
  </div>
</footer>
```

---

## Advanced Customizations

### Adding New Features

**1. Add a Contact Page**
Create: `adpq-scheduler/app/contact/page.tsx`

**2. Add Documentation Page**
Create: `adpq-scheduler/app/docs/page.tsx`

**3. Add User Authentication**
Install: `npm install next-auth`

---

## Testing Your Changes

After making changes:

**1. Frontend changes** (Hot reload automatic)
- Save the file
- Browser refreshes automatically

**2. Backend changes**
```bash
# Stop backend (Ctrl+C)
# Restart:
python main.py
```

**3. Style changes**
- Changes apply immediately
- Hard refresh: Ctrl+Shift+R

---

## Common Customizations by Role

### Team Lead
- [ ] Update team member information
- [ ] Add team photos
- [ ] Update project description
- [ ] Configure algorithm parameters

### Designer
- [ ] Customize color scheme
- [ ] Adjust animations
- [ ] Add university branding
- [ ] Modify layouts

### Developer
- [ ] Add new features
- [ ] Optimize algorithm
- [ ] Add API endpoints
- [ ] Implement additional charts

---

## Before Submission

- [ ] All team names and registrations updated
- [ ] Supervisor information added
- [ ] University name and branding correct
- [ ] Test all features working
- [ ] Export functions tested (PDF, CSV, PNG)
- [ ] All pages load correctly
- [ ] Mobile responsive checked
- [ ] Screenshots taken for documentation

---

## Need Help?

Refer to these files:
- `README.md` - Project overview
- `INSTALLATION.md` - Setup guide
- Code comments in each file

---

**Happy Customizing!** 🎨
