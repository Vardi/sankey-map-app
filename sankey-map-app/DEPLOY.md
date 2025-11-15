# Deploying to GitHub Pages

## Prerequisites
- Your code must be pushed to a GitHub repository
- GitHub Pages must be enabled in repository settings

## Deployment Steps

### 1. Push your code to GitHub (if not already done)
```bash
# If you haven't initialized git yet
git init
git add .
git commit -m "Initial commit"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2. Deploy to GitHub Pages
```bash
npm run deploy
```

This will:
- Build your app (`npm run build`)
- Create/update the `gh-pages` branch
- Push the built files to GitHub

### 3. Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select **gh-pages** branch
4. Click **Save**

### 4. Access your site
Your app will be available at:
```
https://YOUR_USERNAME.github.io/sankey-map-app/
```

## Updating Your Site
Whenever you make changes:
```bash
git add .
git commit -m "Your changes"
git push
npm run deploy
```

## Configuration
The deployment is configured in:
- `package.json` - deploy scripts
- `vite.config.ts` - base path set to `/sankey-map-app/`

## Troubleshooting
- **404 Error**: Make sure GitHub Pages is enabled and using the `gh-pages` branch
- **Blank page**: Check that `base` in `vite.config.ts` matches your repository name
- **Build fails**: Run `npm run build` locally to check for errors
