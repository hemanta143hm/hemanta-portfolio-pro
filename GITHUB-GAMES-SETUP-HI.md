# GitHub Games in Hemanta Portfolio

## कैसे काम करता है
- GitHub repository URL केवल source link है; उसे iframe में चलाया नहीं जा सकता।
- Game को static browser app के रूप में GitHub Pages (या किसी HTTPS static host) पर publish करें।
- Admin > games में record बनाएं और Additional data में JSON रखें:

```json
{
  "repoUrl": "https://github.com/USERNAME/REPOSITORY",
  "playUrl": "https://USERNAME.github.io/REPOSITORY/",
  "displayMode": "embed",
  "category": "Arcade",
  "thumbnailUrl": "",
  "instructions": "Use keyboard arrows or on-screen controls."
}
```

- Title और summary अलग form fields में भरें। Published checkbox चालू करें और Save record दबाएं।
- Portfolio के /games page पर published records दिखेंगे। Game उसी page में sandboxed iframe के अंदर खुलेगा; Open in new tab fallback भी उपलब्ध है।

## जरूरी बातें
- `playUrl` HTTPS होना चाहिए और hosting provider को iframe embedding allow करनी चाहिए। `X-Frame-Options` या CSP `frame-ancestors` रोकता है तो embed नहीं होगा; Open in new tab इस्तेमाल करें या host settings ठीक करें।
- केवल अपने/विश्वसनीय games embed करें। Admin में कभी `javascript:` URL न डालें।
- GitHub Pages पर deploy करने के बाद actual `playUrl` डालें। Private repository का source URL public playable URL नहीं होता।
- यह update existing CMS `games` module इस्तेमाल करता है; कोई नया database migration या R2 setup जरूरी नहीं।
