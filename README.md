# Sooper Spark website

    npm install
    npm run dev        # local site
    npm run typecheck  # find type errors
    npm run build      # production check

| Folder | What is in it |
|---|---|
| src/app | Page, layout, error and not-found screens |
| src/components/sections | One file per section of the page |
| src/components/features | Fire, 3D cylinder, contact form |
| src/components/layout | Header and footer |
| src/components/shared | Reused pieces and the error boundary |
| src/components/ui | shadcn components |
| src/data | All website text |
| src/assets | Images (optimised by Next.js) |
| src/lib | Helpers and error logging |
| public | Fire video and its still image |

## Finding an error
Open the browser console. Messages start with the part that failed, such as `[Team]` or `[3D cylinder]`.
