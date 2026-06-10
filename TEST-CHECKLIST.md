# ✅ Testing Checklist

## Pre-Demo Testing (30 minutes before presentation)

### Backend Tests

**1. Start Backend Server**
```bash
cd backend
python main.py
```

- [ ] Server starts without errors
- [ ] Shows: "Uvicorn running on http://0.0.0.0:8000"
- [ ] No warning messages

**2. Test API Endpoints**

Open browser to `http://localhost:8000`
- [ ] Shows welcome message: `{"message": "ADPQ Scheduler API", "version": "1.0.0"}`

Test `/docs` endpoint: `http://localhost:8000/docs`
- [ ] Swagger UI loads
- [ ] Shows all API endpoints
- [ ] Can test endpoints interactively

---

### Frontend Tests

**1. Start Frontend Server**
```bash
cd adpq-scheduler
npm run dev
```

- [ ] Server starts successfully
- [ ] Shows: "Ready in X.Xs"
- [ ] No compilation errors

**2. Landing Page Tests**

Visit `http://localhost:3000`

**Visual Elements:**
- [ ] Particle background animating
- [ ] Navigation bar visible
- [ ] "ADPQ Scheduler" title appears with typewriter effect
- [ ] 3D CPU cube visible and rotating
- [ ] Can interact with 3D cube (rotate)
- [ ] Feature cards display (6 cards)
- [ ] Statistics counters animate
- [ ] Timeline section displays
- [ ] Footer shows university name

**Interactions:**
- [ ] "Start Simulation" button works → goes to /simulator
- [ ] "Learn More" button works → goes to /about
- [ ] Navigation menu works
- [ ] Mobile menu works (resize window)

**Performance:**
- [ ] Page loads in under 3 seconds
- [ ] Animations are smooth (60fps)
- [ ] No console errors (F12 → Console)

---

**3. About Page Tests**

Visit `http://localhost:3000/about`

**Content:**
- [ ] Page title displays
- [ ] Project overview section visible
- [ ] Architecture diagram shows
- [ ] Technology cards display (6 cards)
- [ ] Project objectives list visible
- [ ] Team member cards show (4 members)
- [ ] Supervisor section displays
- [ ] University information visible

**Interactions:**
- [ ] Hover effects work on cards
- [ ] Scroll animations trigger
- [ ] No broken images
- [ ] No console errors

---

**4. Simulator Page Tests** ⭐ **MOST IMPORTANT**

Visit `http://localhost:3000/simulator`

#### Test Scenario 1: Manual Process Addition

**Step 1: Add Processes**
- [ ] Input form visible
- [ ] Can type in all fields (ID, AT, BT, Priority)
- [ ] "Add Process" button clickable
- [ ] Toast notification shows "Process added successfully!"
- [ ] Process appears in table
- [ ] Table displays correctly

**Add these test processes:**
```
P1: AT=0, BT=6, Priority=3
P2: AT=2, BT=8, Priority=1
P3: AT=4, BT=4, Priority=2
P4: AT=6, BT=3, Priority=4
```

- [ ] All 4 processes in table
- [ ] Process count shows (4)
- [ ] Can scroll table if needed

**Step 2: Delete Process**
- [ ] Click delete button on P1
- [ ] Process removes from table
- [ ] Toast shows "Process removed"
- [ ] Count updates to (3)

**Re-add P1 for next tests**

**Step 3: Run Simulation**
- [ ] "Run Simulation" button enabled
- [ ] Click button
- [ ] Loading spinner appears
- [ ] Toast shows "Simulation completed successfully!"
- [ ] Results section appears

**Step 4: Check Results**

**Metrics Cards:**
- [ ] 5 metric cards display
- [ ] ADPQ values show
- [ ] SJF values show
- [ ] Improvement percentages show
- [ ] Green/red colors for improvements

**Process Results Tables:**
- [ ] ADPQ table shows all processes
- [ ] SJF table shows all processes
- [ ] All columns filled (CT, WT, TAT, RT)
- [ ] Values are numbers (not NaN or undefined)

**Gantt Charts:**
- [ ] ADPQ Gantt chart displays
- [ ] SJF Gantt chart displays
- [ ] Process bars colored
- [ ] Time scale visible
- [ ] Can hover over bars
- [ ] Download PNG button works

**Comparison Panel:**
- [ ] Performance improvements section visible
- [ ] All 5 improvement cards show
- [ ] Bar chart renders
- [ ] Radar chart renders
- [ ] Summary text appears

**Step 5: Export Features**
- [ ] Download PDF button works
- [ ] PDF file downloads
- [ ] PDF contains data
- [ ] Export CSV button works
- [ ] CSV file downloads
- [ ] CSV contains process data

#### Test Scenario 2: Random Generation

**Step 1: Clear All**
- [ ] Click "Clear All"
- [ ] All processes removed
- [ ] Results section disappears
- [ ] Toast shows "All data cleared"

**Step 2: Generate Random**
- [ ] Click "Generate Random Processes"
- [ ] 4-6 processes appear
- [ ] All have valid data
- [ ] Toast shows count generated

**Step 3: Run Simulation**
- [ ] Simulation runs successfully
- [ ] Results display correctly

#### Test Scenario 3: Error Handling

**Empty Simulation:**
- [ ] Clear all processes
- [ ] Try to run simulation
- [ ] Error toast appears: "Please add at least one process"
- [ ] No crash

**Backend Offline:**
- [ ] Stop backend server (Ctrl+C)
- [ ] Try to run simulation
- [ ] Error toast appears about backend
- [ ] Frontend doesn't crash

**Invalid Input:**
- [ ] Try negative burst time
- [ ] Input validation prevents it
- [ ] Try zero burst time
- [ ] Input validation prevents it

---

### Responsive Design Tests

**Desktop (1920x1080):**
- [ ] Layout looks good
- [ ] All elements visible
- [ ] No horizontal scroll

**Tablet (768px):**
- [ ] Resize browser to 768px width
- [ ] Layout adapts
- [ ] Navigation switches to mobile menu
- [ ] Cards stack properly
- [ ] Simulator panels stack

**Mobile (375px):**
- [ ] Resize browser to 375px width
- [ ] Everything readable
- [ ] Buttons accessible
- [ ] Tables scroll horizontally
- [ ] No elements cut off

---

### Browser Compatibility Tests

**Chrome:**
- [ ] Everything works
- [ ] 3D visualization renders
- [ ] Charts display

**Firefox:**
- [ ] Everything works
- [ ] 3D visualization renders
- [ ] Charts display

**Edge:**
- [ ] Everything works
- [ ] 3D visualization renders
- [ ] Charts display

---

### Performance Tests

**Page Load Speed:**
- [ ] Landing page < 3 seconds
- [ ] About page < 2 seconds
- [ ] Simulator page < 2 seconds

**Simulation Speed:**
- [ ] 4 processes: < 1 second
- [ ] 10 processes: < 2 seconds
- [ ] 20 processes: < 3 seconds

**Animation Performance:**
- [ ] Open Developer Tools (F12)
- [ ] Go to Performance tab
- [ ] Record for 10 seconds
- [ ] Check FPS (should be near 60)
- [ ] No major frame drops

---

### Console Checks

**No Errors:**
- [ ] Open Console (F12)
- [ ] Navigate all pages
- [ ] Run simulation
- [ ] No red errors
- [ ] Warnings are acceptable

**Network Tab:**
- [ ] Open Network tab
- [ ] Run simulation
- [ ] API calls succeed (status 200)
- [ ] Response times reasonable

---

## Common Issues & Fixes

### Issue: 3D Cube Not Showing
**Fix:** Your browser may not support WebGL. Update browser or graphics drivers.

### Issue: Charts Not Rendering
**Fix:** Check Recharts is installed: `npm list recharts`

### Issue: API Connection Failed
**Fix:** 
1. Check backend is running
2. Verify URL in .env.local
3. Check firewall settings

### Issue: Slow Performance
**Fix:**
1. Close other applications
2. Clear browser cache
3. Disable browser extensions

### Issue: Images Not Loading
**Fix:** Check file paths match exactly (case-sensitive)

---

## Final Pre-Demo Checklist (5 minutes before)

- [ ] Backend running on port 8000
- [ ] Frontend running on port 3000
- [ ] Browser window open to localhost:3000
- [ ] Zoom set to 100%
- [ ] Full screen browser (F11)
- [ ] Volume muted (prevent notification sounds)
- [ ] Close unnecessary tabs
- [ ] Disable notifications
- [ ] Have test processes written down
- [ ] Screenshots backup ready
- [ ] Projector/screen tested
- [ ] Mouse working smoothly
- [ ] Laptop charged (or plugged in)

---

## Quick Test Run (5 minutes)

**Speed Test:**
1. Open landing page → 10 seconds
2. Click to simulator → 10 seconds
3. Add 4 processes → 30 seconds
4. Run simulation → 10 seconds
5. Show results → 20 seconds
6. Download PDF → 10 seconds
7. Navigate to About → 10 seconds

**Total: ~2 minutes** (leaves time for explanations)

---

## Emergency Procedures

**If Backend Crashes:**
1. Restart: `python main.py`
2. Takes 3-5 seconds
3. Continue demo

**If Frontend Crashes:**
1. Refresh page (Ctrl+R)
2. State is lost, re-add processes
3. Or restart: `npm run dev`

**If Browser Hangs:**
1. Open new tab
2. Navigate to localhost:3000
3. Continue from there

**If Computer Crashes:**
1. Use backup laptop
2. Or use screenshots/video
3. Explain what would happen

---

## Post-Demo Checklist

After presentation:
- [ ] Save any custom test cases
- [ ] Take note of questions asked
- [ ] Document any bugs found
- [ ] Update code if needed
- [ ] Thank the evaluators

---

**Test everything at least once fully before your actual presentation!**

Print this checklist and mark items as you test them.
