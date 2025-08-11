# SuperChar AI Interpreter

A single-char esolang interpreter for the browser, with JS extension for AI image generation.

## How to use

1. Enter code like:

    ```
    "generateImage" "a cat astronaut" J
    ```

2. Click **Run**.  
   The prompt is sent to a JS helper, which generates or simulates an AI image.

## How it works

- All instructions are single characters.
- `"..."` pushes string as char array.
- `J` pops function name and argument, then calls JS: `window.SC_JS[funcName](arg)`.
- You can extend `ai_image_helper.js` to call a real AI image API.

## How to deploy

1. Push these files to your GitHub repo.
2. Go to Settings → Pages, and set the branch (usually `main`) as your site source.
3. Visit `https://YOURUSERNAME.github.io/YOURREPO/`.