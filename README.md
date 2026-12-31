# X Posts Deleter v2

The script automates the manual process of deleting posts on X. It simulates clicks done by the user on the X web interface in the browser. It's meant to be run directly in the browser's developer console. It works by interacting with the DOM (webpage elements) rather than using X's API.

## Details

The script should work in most modern browsers. It will:
- Click the menu button for each post
- Select "Delete" from the menu
- Confirm the deletion
- Scroll to load more posts
- Show progress in the console
- Show a summary at the end

The script works but it has some limitations. It relies on X's current website structure, which might change in the future. If you have a lot of posts to delete, it will take a long time to delete them all. You also have to be careful not to get rate limited by X. If the script finishes, refresh the page to make sure it got everything. If not, run it again.

## Installation

Clone the repository:
```
git clone https://github.com/ModernSamuraiInfo/x-posts-deleter-v2.git
```

Go in the newly-created `x-posts-deleter-v2` folder. Find the JavaScript file inside.

## Usage

To use it:
1. Log into X in your browser
2. Go to your post page (https://x.com/<yourhandle>) or your replies page (https://x.com/<yourhandle>/with_replies)
3. Open the browser console (F12)
4. Paste the code from the JavaScript file
5. Click **Run**

## Safety And Good Practices

Be aware and adhere to the following:
- Use on your own account only: Do not share the script with anyone who might use it on accounts that aren’t theirs. That would violate X’s policies.
- Back‑up first: Use the X “Download an archive of your data” feature (Settings > Your account > Download an archive) so you can restore anything later.
- Run slowly:  Start with the `DELAY` settings as they are. If everything works, you can try to decrease the delays.
- Watch the console: If you see messages like “You’re doing that too fast” or a red “action blocked” banner on X, stop the script, wait a minute or two, then resume.
