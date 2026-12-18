# VoiceFrame Studio

Voiceover se AI images wali video. Har jumlay par nayi image, captions ke saath. Images Agnes AI se banti hain.

## Cloudflare Pages par chalana (GitHub se)

1. Cloudflare: **Workers & Pages > Create application > Pages > Connect to Git**, phir ye repository chunein.
2. Settings:
   - Framework preset: **None**
   - Build command: **khali chhor dein**
   - Build output directory: **public**
3. **Save and Deploy**. Link `pages.dev` par khatam hoga.
4. Site par **API keys** page kholein aur apni Agnes key daalein. Key sirf aap ke browser mein save hoti hai.

API key kabhi is repository ki kisi file mein na likhein.

GitHub Pages par ye tool nahi chalega, kyun ke wahan server wala hissa (`_worker.js`) nahi chalta.

## Optional settings (Cloudflare > Settings)

| Naam | Kaam |
| --- | --- |
| `APP_PASSWORD` | Site kholne ke liye password |
| `AGNES_API_KEYS` | Agnes keys, comma se alag. Sirf `APP_PASSWORD` ke saath chalti hain. Isay Secret rakhein |
| `AI` | Workers AI binding: awaz pehchanne ka bara model |

## Folders

- `public/` tayyar website, yehi deploy hoti hai
- `src/` source code
- `engine/` whisper.cpp ko browser ke liye banane ki files (aam tabdeeli mein zaroorat nahi)

## Code badalna

`src/` mein tabdeeli karein, phir:

```
npm install
npm run build
```

Third-party licences: `public/licenses.txt`
