# Solar MPPT Dashboard - Transfer & Setup Guide

## Prerequisites on Target System
- **Node.js** (v14 or higher) - Download from https://nodejs.org/
- **npm** (comes with Node.js)
- **Windows PowerShell** or **Command Prompt**
- **Disk Space**: ~500MB minimum

## Transfer Steps

### Step 1: Copy Project Files
Copy the entire `dashboard` folder to your target system. The folder should contain:
```
dashboard/
├── src/
├── public/
├── package.json
├── README.md
├── SETUP.bat
└── START.bat
```

### Step 2: Run Setup Script
On the target system:
1. Open the `dashboard` folder
2. Right-click and select "Open PowerShell window here" or "Open Command Prompt here"
3. Run: `SETUP.bat`
4. Wait for the installation to complete (3-5 minutes)

**OR** Double-click `SETUP.bat` directly

### Step 3: Run the Dashboard
After setup completes successfully:
- Double-click `START.bat` to launch the development server
- The application will automatically open in your default browser
- Access URL: `http://localhost:3000`

## What Gets Installed

### Dependencies
- **react** (18.2.0) - UI library
- **react-dom** (18.2.0) - DOM rendering
- **react-router-dom** (6.20.0) - Navigation
- **react-scripts** (5.0.1) - Build tools
- **recharts** (2.10.3) - Charts library
- **lucide-react** (0.294.0) - Icons

## Troubleshooting

### Issue: "Node.js not found"
- Install Node.js from https://nodejs.org/
- Restart your computer after installation
- Run `SETUP.bat` again

### Issue: "npm install fails"
- Delete the `node_modules` folder if it exists
- Run `SETUP.bat` again
- Check your internet connection

### Issue: Port 3000 already in use
- Close the application and wait 30 seconds
- Or change port: Open PowerShell in the folder and run:
  ```
  set PORT=3001 & npm start
  ```

## Additional Commands

After setup, you can run these commands in the dashboard folder:

```bash
npm start          # Start development server
npm run build      # Create production build
npm test           # Run tests
npm run dev        # Start dev server (same as start)
```

## Production Build

To create an optimized production build:
1. Open PowerShell/Command Prompt in the dashboard folder
2. Run: `npm run build`
3. The `build` folder will contain the optimized files
4. Deploy the `build` folder to a web server (Apache, Nginx, etc.)

## Support

For issues or questions about the project:
- Check if Node.js is properly installed
- Ensure you have write permissions in the folder
- Try clearing npm cache: `npm cache clean --force`
- Check internet connection before running npm install

---
**Project**: Solar MPPT Dashboard - IEEE Academic Project
**Version**: 1.0.0
