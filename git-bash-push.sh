#!/bin/bash

echo "Git Bash Push Script for Smart Traffic Management System"
echo "=================================================="

# Clear any existing remote
echo "Step 1: Clearing existing remote..."
git remote remove origin 2>/dev/null

# Add your repository
echo "Step 2: Adding remote repository..."
git remote add origin https://github.com/saloniramteke0209/Traffic-System.git

# Configure user identity
echo "Step 3: Configuring Git user..."
git config user.email "saloniramteke0209@gmail.com"
git config user.name "saloniramteke0209"

# Add all files
echo "Step 4: Adding all files..."
git add .

# Commit changes
echo "Step 5: Committing changes..."
git commit -m "feat: Complete Smart Traffic Management System

🚀 Features:
- Real-time traffic monitoring dashboard
- Route planning with issue reporting integration
- Comprehensive notification system
- Issue reporting with real-time updates
- Responsive design for all devices
- Complete backend API integration
- Professional UI with glass morphism design"

# Push to GitHub
echo "Step 6: Pushing to GitHub..."
git push -u origin main

echo ""
echo "=================================================="
echo "Push Complete!"
echo "Repository: https://github.com/saloniramteke0209/Traffic-System"
echo "=================================================="
